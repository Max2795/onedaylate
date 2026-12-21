// Posts each new day to X and Instagram after it is live on the site.
// Runs in GitHub Actions after every deploy (.github/workflows/social.yml).
//
// A platform is switched on by its secrets; without them it is skipped:
//   X:         X_API_KEY, X_API_SECRET, X_ACCESS_TOKEN, X_ACCESS_SECRET
//   Instagram: IG_USER_ID, IG_ACCESS_TOKEN
//
// Which days were already posted is kept in .github/social-posted.json, so a day
// is never posted twice. Only days from the last POST_WITHIN_DAYS days are
// posted, so switching a platform on never floods it with the whole archive.
//
// Usage: node scripts/post-social.mjs            (post)
//        node scripts/post-social.mjs --dry-run  (print what would be posted, send nothing)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHmac, randomBytes } from 'node:crypto';
import vm from 'node:vm';

const SITE = 'https://onedaylate.com/';
const POST_WITHIN_DAYS = 3;
const IG_API = 'https://graph.instagram.com/v23.0';
const STATE_FILE = new URL('../.github/social-posted.json', import.meta.url);
const DRY = process.argv.includes('--dry-run');
const env = process.env;

const ctx = { window: {} };
vm.runInNewContext(readFileSync(new URL('../days.js', import.meta.url), 'utf8'), ctx);
const days = ctx.window.DAYS || [];
const state = existsSync(STATE_FILE) ? JSON.parse(readFileSync(STATE_FILE, 'utf8')) : {};

const nice = (date) => new Date(date + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const cutoff = new Date(Date.now() - POST_WITHIN_DAYS * 864e5).toISOString().slice(0, 10);

// ---------- captions ----------

// X counts every link as 23 characters. Keep the whole post under 280.
function xText(d) {
  const url = SITE + d.path;
  const head = `${nice(d.date)}: ${d.title}`;
  let teaser = d.teaser;
  const room = 280 - 23 - head.length - 4;
  if (teaser.length > room) teaser = teaser.slice(0, room - 1).replace(/\s+\S*$/, '') + '…';
  return `${head}\n\n${teaser}\n\n${url}`;
}

// Links in Instagram captions are not clickable: point to the link in the profile.
function igCaption(d) {
  return `${nice(d.date)}: ${d.title}\n\n${d.teaser}\n\nDesign of the day: ${d.theme}.\nThe full page is on onedaylate.com, link in our profile.`;
}

// ---------- X (OAuth 1.0a user context) ----------

const pct = (s) => encodeURIComponent(s).replace(/[!'()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase());

function oauthHeader(method, url) {
  const o = {
    oauth_consumer_key: env.X_API_KEY,
    oauth_nonce: randomBytes(16).toString('hex'),
    oauth_signature_method: 'HMAC-SHA1',
    oauth_timestamp: String(Math.floor(Date.now() / 1000)),
    oauth_token: env.X_ACCESS_TOKEN,
    oauth_version: '1.0'
  };
  // JSON and multipart bodies are not part of the signature, only the oauth fields.
  const params = Object.keys(o).sort().map((k) => `${pct(k)}=${pct(o[k])}`).join('&');
  const base = [method, pct(url), pct(params)].join('&');
  const key = `${pct(env.X_API_SECRET)}&${pct(env.X_ACCESS_SECRET)}`;
  o.oauth_signature = createHmac('sha1', key).update(base).digest('base64');
  return 'OAuth ' + Object.keys(o).sort().map((k) => `${pct(k)}="${pct(o[k])}"`).join(', ');
}

async function xUploadImage(imageUrl) {
  const img = await fetch(imageUrl);
  if (!img.ok) throw new Error(`image ${imageUrl}: HTTP ${img.status}`);
  const url = 'https://api.x.com/2/media/upload';
  const form = new FormData();
  form.append('media', new Blob([await img.arrayBuffer()], { type: 'image/png' }), 'og.png');
  form.append('media_category', 'tweet_image');
  const res = await fetch(url, { method: 'POST', headers: { Authorization: oauthHeader('POST', url) }, body: form });
  const body = await res.json().catch(() => ({}));
  const id = body?.data?.id || body?.media_id_string;
  if (!res.ok || !id) throw new Error(`media upload: HTTP ${res.status} ${JSON.stringify(body)}`);
  return id;
}

async function postX(d) {
  const text = xText(d);
  if (DRY) return console.log(`[dry-run] X, ${d.date}:\n${text}\n`);
  const payload = { text };
  try {
    payload.media = { media_ids: [await xUploadImage(SITE + d.path + 'og.png')] };
  } catch (e) {
    // Without the picture the link still shows the page's own share card.
    console.warn(`X: posting without the picture (${e.message})`);
  }
  const url = 'https://api.x.com/2/tweets';
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: oauthHeader('POST', url), 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`HTTP ${res.status} ${JSON.stringify(body)}`);
  console.log(`X: posted ${d.date} as https://x.com/i/status/${body.data.id}`);
}

// ---------- Instagram (Instagram API with Instagram Login) ----------

async function ig(path, params, method = 'POST') {
  const qs = new URLSearchParams({ ...params, access_token: env.IG_ACCESS_TOKEN });
  const res = await fetch(`${IG_API}/${path}?${qs}`, { method });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.error) throw new Error(`${path}: HTTP ${res.status} ${JSON.stringify(body.error || body)}`);
  return body;
}

async function postInstagram(d) {
  const image_url = SITE + d.path + 'ig.jpg';
  const caption = igCaption(d);
  if (DRY) return console.log(`[dry-run] Instagram, ${d.date}, image ${image_url}:\n${caption}\n`);
  const { id: container } = await ig(`${env.IG_USER_ID}/media`, { image_url, caption });
  // Instagram fetches the picture itself; wait until it is ready.
  for (let i = 0; i < 20; i++) {
    const { status_code } = await ig(container, { fields: 'status_code' }, 'GET');
    if (status_code === 'FINISHED') break;
    if (status_code === 'ERROR' || status_code === 'EXPIRED') throw new Error(`container ${container}: ${status_code}`);
    await sleep(5000);
  }
  const { id } = await ig(`${env.IG_USER_ID}/media_publish`, { creation_id: container });
  console.log(`Instagram: posted ${d.date} as media ${id}`);
}

// ---------- run ----------

const platforms = [
  { name: 'x', on: env.X_API_KEY && env.X_API_SECRET && env.X_ACCESS_TOKEN && env.X_ACCESS_SECRET, post: postX, needs: 'og.png' },
  { name: 'instagram', on: env.IG_USER_ID && env.IG_ACCESS_TOKEN, post: postInstagram, needs: 'ig.jpg' }
];

// The page and its picture must be live before anyone is sent to them.
async function waitLive(url) {
  for (let i = 0; i < 30; i++) {
    const res = await fetch(url, { method: 'HEAD', cache: 'no-store' }).catch(() => null);
    if (res?.ok) return true;
    await sleep(10000);
  }
  return false;
}

let failed = false;
const fresh = days.filter((d) => d.date >= cutoff).reverse(); // oldest first

for (const p of platforms) {
  if (!p.on && !DRY) { console.log(`${p.name}: no secrets, skipped`); continue; }
  const done = new Set(state[p.name] || []);
  // The first time a platform is on, start with the newest day only.
  const todo = state[p.name] ? fresh.filter((x) => !done.has(x.date)) : fresh.slice(-1);
  for (const d of todo) {
    try {
      if (!DRY) {
        for (const u of [SITE + d.path, SITE + d.path + p.needs]) {
          if (!(await waitLive(u))) throw new Error(`${u} is not live yet`);
        }
      }
      await p.post(d);
      if (!DRY) {
        state[p.name] = [...done.add(d.date)].sort().reverse().slice(0, 60);
        writeFileSync(STATE_FILE, JSON.stringify(state, null, 2) + '\n');
      }
    } catch (e) {
      failed = true;
      console.error(`${p.name}: ${d.date} failed: ${e.message}`);
    }
  }
}
if (!fresh.length) console.log(`no days newer than ${cutoff}`);
process.exit(failed ? 1 : 0);
