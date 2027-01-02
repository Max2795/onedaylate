// Makes src/map-data.js from Natural Earth (public domain, npm package world-atlas).
// node build-map.mjs <folder with node_modules> : not run on the site, only when the map changes.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
const dir = process.argv[2] || '.';
const require = createRequire(pathToFileURL(dir + '/x.js'));
const { feature, neighbors } = require('topojson-client');
const { presimplify, simplify } = require('topojson-simplify');
const load = (r) => JSON.parse(readFileSync(`${dir}/node_modules/world-atlas/countries-${r}.json`));

const inside = (p, ring) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const a = ring[i], b = ring[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
const area = (r) => Math.abs(r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2);
const clip = (ring, [x0, y0, x1, y1]) => { // Sutherland-Hodgman against a box
  const edges = [[0, x0, 1], [0, x1, -1], [1, y0, 1], [1, y1, -1]];
  let out = ring;
  for (const [ax, v, s] of edges) { const inp = out; out = []; for (let i = 0; i < inp.length; i++) { const a = inp[(i + inp.length - 1) % inp.length], b = inp[i]; const ia = (a[ax] - v) * s >= 0, ib = (b[ax] - v) * s >= 0; if (ia !== ib) { const t = (v - a[ax]) / (b[ax] - a[ax]); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } if (ib) out.push(b); } }
  return out;
};
// The source joins shapes across the date line: unroll them, close Antarctica at the pole, and cut at 180 degrees.
const WORLD = [-180, -90, 180, 90];
const unroll = (r) => { const o = [r[0].slice()]; for (let i = 1; i < r.length; i++) { let x = r[i][0]; const p = o[i - 1][0]; while (x - p > 180) x -= 360; while (p - x > 180) x += 360; o.push([x, r[i][1]]); } const turn = o[o.length - 1][0] - o[0][0]; if (Math.abs(turn) > 180) o.push([o[o.length - 1][0], -90], [o[0][0], -90]); return o; };
const cut = (P) => [-360, 0, 360].map((d) => P.map((r) => clip(unroll(r).map(([x, y]) => [x + d, y]), WORLD)).filter((r) => r.length > 2)).filter((Q) => Q.length);
// One tint per country, no two neighbours alike, the same at every scale.
const w50 = load('50m'), names = w50.objects.countries.geometries.map((g) => g.properties.name), nb = neighbors(w50.objects.countries.geometries), tint = {};
names.map((n, i) => [n, i]).sort((a, b) => nb[b[1]].length - nb[a[1]].length).forEach(([n, i]) => { const used = new Set(nb[i].map((j) => tint[names[j]])); const count = [0, 1, 2, 3, 4].map((c) => Object.values(tint).filter((t) => t === c).length); tint[n] = [0, 1, 2, 3, 4].filter((c) => !used.has(c)).sort((a, b) => count[a] - count[b])[0] ?? 0; });

function pack(res, minWeight, q, minArea, box) {
  let t = load(res); t = simplify(presimplify(t), minWeight);
  const out = [];
  for (const f of feature(t, t.objects.countries).features) {
    let polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
    if (f.properties.name === 'Antarctica') polys = polys.flat().filter((r) => r.some((p) => p[1] > -89)).map((r) => [r]);
    for (const P of polys.flatMap(cut)) {
      let rings = P; if (box) rings = P.map((r) => clip(r, box)).filter((r) => r.length > 2);
      if (!rings.length || area(rings[0]) < minArea) continue;
      let c = tint[f.properties.name === 'Baikonur' ? 'Kazakhstan' : f.properties.name] ?? 0;
      // Crimea is printed without a side: Natural Earth's outline, no country's tint.
      if (f.properties.name === 'Russia' && inside([34.3, 45.3], P[0])) c = 9;
      if (f.properties.name === 'Antarctica') c = 8;
      const key = ['Israel', 'Kuwait', 'Saudi Arabia', 'Qatar', 'United Arab Emirates'].indexOf(f.properties.name) + 1;
      const enc = rings.map((r) => { let px = 0, py = 0; const a = []; r.forEach((p, i) => { const x = Math.round(p[0] * q), y = Math.round(p[1] * q); if (i && x === px && y === py) return; a.push(x - px, y - py); px = x; py = y; }); return a; }).filter((a) => a.length > 6);
      if (enc.length) out.push([c, key, ...enc]);
    }
  }
  return out;
}
const WIN = { east: [17, 11, 67, 55], west: [-129, 3, -51, 49] };
const data = {
  world: { q: 20, p: pack('50m', 0.012, 20, 0.04) },
  east: { q: 100, box: WIN.east, p: pack('10m', 0.0005, 100, 0.0006, WIN.east) },
  west: { q: 50, box: WIN.west, p: pack('50m', 0.0012, 50, 0.004, WIN.west) },
};
const s = '// Natural Earth, public domain. Made by build-map.mjs; do not edit.\nexport default ' + JSON.stringify(data) + ';\n';
writeFileSync(new URL('./map-data.js', import.meta.url), s);
const pts = (o) => o.p.reduce((n, p) => n + p.slice(2).reduce((m, r) => m + r.length / 2, 0), 0);
console.log('KB', (s.length / 1024).toFixed(0), 'points', pts(data.world), pts(data.east), pts(data.west), 'neutral', data.world.p.filter((p) => p[0] === 9).length, data.east.p.filter((p) => p[0] === 9).length);
