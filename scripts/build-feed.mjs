// Writes an RSS feed of the days in days.js. The newsletter service reads it to email each new page.
// Usage: node scripts/build-feed.mjs <output file>
import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';

const out = process.argv[2] || 'feed.xml';
const SITE = 'https://onedaylate.com/';
const ctx = { window: {} };
vm.runInNewContext(readFileSync(new URL('../days.js', import.meta.url), 'utf8'), ctx);
const days = ctx.window.DAYS || [];

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
// A page goes up late in the evening US Eastern time of the day it covers.
const pub = (date) => new Date(date + 'T23:59:00-05:00').toUTCString();
const nice = (date) => new Date(date + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const items = days.map((d) => {
  const url = SITE + d.path;
  return `    <item>
      <title>${esc(nice(d.date) + ': ' + d.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${pub(d.date)}</pubDate>
      <description>${esc(d.teaser + ' Design of the day: ' + d.theme + '.')}</description>
      <enclosure url="${url}og.png" type="image/png" length="0"/>
    </item>`;
}).join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>One Day Late</title>
    <link>${SITE}</link>
    <atom:link href="${SITE}feed.xml" rel="self" type="application/rss+xml"/>
    <description>Yesterday's news told as one story, in a design made for that day.</description>
    <language>en</language>
${days[0] ? `    <lastBuildDate>${pub(days[0].date)}</lastBuildDate>\n` : ''}${items}
  </channel>
</rss>
`;
writeFileSync(out, xml);
console.log(`wrote ${out} with ${days.length} item(s)`);
