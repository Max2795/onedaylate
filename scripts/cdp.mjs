// A small driver for headless Chrome or Edge, used by make-cards.mjs. No packages needed (Node 22 or newer).
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const PATHS = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium',
];
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function openBrowser() {
  const bin = PATHS.find((p) => p && existsSync(p));
  if (!bin) throw new Error('no Chrome or Edge found; set CHROME_PATH');
  const dir = mkdtempSync(join(tmpdir(), 'odl-cards-'));
  const proc = spawn(bin, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + dir, '--hide-scrollbars', '--no-first-run', '--allow-file-access-from-files', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const wsUrl = await new Promise((ok, no) => {
    let log = '';
    const t = setTimeout(() => no(new Error('the browser did not start: ' + log.slice(-300))), 20000);
    proc.stderr.on('data', (b) => { log += b; const m = log.match(/DevTools listening on (ws:\S+)/); if (m) { clearTimeout(t); ok(m[1]); } });
  });
  const base = 'http://' + new URL(wsUrl).host;

  async function openPage({ width, height, scale = 1, reduce = true }) {
    const info = await (await fetch(base + '/json/new?about:blank', { method: 'PUT' })).json();
    const ws = new WebSocket(info.webSocketDebuggerUrl);
    await new Promise((r) => { ws.onopen = r; });
    let id = 0; const waiting = new Map(), events = new Map();
    ws.onmessage = (e) => {
      const m = JSON.parse(e.data);
      if (m.id) { const w = waiting.get(m.id); waiting.delete(m.id); if (m.error) w.no(new Error(m.error.message)); else w.ok(m.result); }
      else if (events.has(m.method)) { events.get(m.method)(m.params); events.delete(m.method); }
    };
    const send = (method, params = {}) => new Promise((ok, no) => { waiting.set(++id, { ok, no }); ws.send(JSON.stringify({ id, method, params })); });
    await send('Page.enable');
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: scale, mobile: width < 600 });
    if (reduce) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    const run = async (expression) => {
      const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      return r.result.value;
    };
    return {
      run,
      async go(url) {
        const loaded = new Promise((r) => events.set('Page.loadEventFired', r));
        await send('Page.navigate', { url });
        await Promise.race([loaded, sleep(15000)]);
        await run('document.fonts.ready.then(() => true)');
      },
      async shot(clip, { format = 'png', quality } = {}) {
        const r = await send('Page.captureScreenshot', { format, ...(quality ? { quality } : {}), ...(clip ? { clip: { scale: 1, ...clip } } : {}) });
        return Buffer.from(r.data, 'base64');
      },
      close: () => { ws.close(); },
    };
  }
  return { openPage, async close() { proc.kill(); await sleep(300); try { rmSync(dir, { recursive: true, force: true }); } catch {} } };
}
