// Makes a day's share pictures from the first screen of its page, without the buttons:
//   days/DATE/og.png (1200 x 630, links and X) and days/DATE/ig.jpg (1080 x 1350, Instagram and the poster wall).
// Usage: node scripts/make-cards.mjs 2026-12-21 [more dates]
// Anything on the first screen marked data-card-hide is left out of the pictures.
import { existsSync, writeFileSync } from 'node:fs';
import { openBrowser, sleep } from './cdp.mjs';

const root = new URL('../', import.meta.url);
const dates = process.argv.slice(2);
if (!dates.length || dates.some((d) => !/^\d{4}-\d{2}-\d{2}$/.test(d))) { console.error('usage: node scripts/make-cards.mjs YYYY-MM-DD [...]'); process.exit(1); }
for (const d of dates) if (!existsSync(new URL(`days/${d}/index.html`, root))) { console.error('no page for ' + d); process.exit(1); }

const HIDE = 'button, .btn, .skip, header nav, header p[aria-hidden="true"], #progress, #mini, [data-card-hide] { display: none !important; }';
const CARDS = [
  { file: 'og.png', width: 1280, height: 672, scale: 0.9375, format: 'png' },
  { file: 'ig.jpg', width: 600, height: 750, scale: 1.8, format: 'jpeg', quality: 88 },
];

const browser = await openBrowser();
let failed = false;
try {
  for (const date of dates) {
    await Promise.all(CARDS.map(async (c) => {
      const page = await browser.openPage(c);
      try {
        await page.go(new URL(`days/${date}/index.html`, root).href);
        await page.run(`document.head.insertAdjacentHTML('beforeend', '<style>' + ${JSON.stringify(HIDE)} + '</style>')`);
        await sleep(1500);
        writeFileSync(new URL(`days/${date}/${c.file}`, root), await page.shot(null, c));
        console.log(`wrote days/${date}/${c.file}`);
      } finally { page.close(); }
    }));
  }
} catch (e) { failed = true; console.error(e.message); } finally { await browser.close(); }
process.exit(failed ? 1 : 0);
