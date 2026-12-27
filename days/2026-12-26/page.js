/* Breath on the glass, 26 December 2026.
   The text is all in the page. This file adds the windows: it loads the pictures for a window when you come near it,
   runs only the ones on the screen, and lets you wipe, blow and switch. */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const phone = matchMedia('(max-width: 760px)'), squat = matchMedia('(max-width: 760px) and (min-aspect-ratio: 13/20)');
const rnd = (a, b) => a + Math.random() * (b - a), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k;
const base = new URL('.', document.currentScript.src).href;

/* pictures come as small scripts, so that WebGL may use them from a file as well as from the site */
const asked = {};
const art = (name) => asked[name] || (asked[name] = new Promise((ok, no) => { if (window.ART && window.ART[name]) return ok(window.ART[name]); const s = document.createElement('script'); s.src = base + 'art/' + name + '.js'; s.onload = () => ok(window.ART[name]); s.onerror = no; document.head.append(s); }));

/* ---------- the windows ---------- */
const KITCHEN = { glass: [-.28, .96, 1.52, 1.4], out: [-.42, .826, 1.8, 1.668], panes: [[-.168, .703, 1.08, 2.248], [.889, 1.136, 1.07, 1.839], [.889, 1.136, 2.008, 2.256]] };
const along = (path, T) => (t) => { const s = clamp(t / T, 0, .99999) * (path.length - 1), j = Math.floor(s), q = s - j; return [mix(path[j][0], path[j + 1][0], q), mix(path[j][1], path[j + 1][1], q)]; };

const WINDOWS = {
  /* the kitchen in Kyiv: a palm goes across the misted glass once, then it is yours */
  kitchen: {
    async make(c) {
      const v = squat.matches ? 'mid' : phone.matches ? 'tall' : 'wide';
      const rect = { wide: [-1.66, -.4592, 3.06, 2.9484], mid: [-.70, .725, 2.2, 2.75], tall: [-.31, .655, 1.62, 3.51] }[v];
      const [r, s] = await Promise.all([art('kitchen-' + v), art('street')]);
      const p = new Pane(c, { ...KITCHEN, candles: [[.988, 1.05], [.80, 1.045]], mug: [.14, 1.05, .5, 0], focus: [.5, v === 'wide' ? 1 : 0] });
      if (!p.init()) return null; await p.art({ room: [r.a, r.b], out: [s.a, s.b], rect });
      const T = 4.2, f = along([[-.06, 2.08], [.12, 2.13], [.42, 2.10], [.62, 2.03], [.66, 1.96], [.42, 1.94], [.12, 1.98], [-.03, 1.92], [.00, 1.83], [.30, 1.80], [.62, 1.78], [.66, 1.69], [.42, 1.65], [.12, 1.67], [.01, 1.58], [.20, 1.51], [.46, 1.52], [.60, 1.49]], T);
      let u = still ? 0 : -.7, calm = 0;
      p.before = (dt) => { const a = u; u += dt; if (u > 0 && a < T) p.wipe(f(Math.max(0, a)), f(u), .088); calm += dt; if (calm > 70 && u > 70) { u = -.2; calm = 0; } };
      p.touched = () => { calm = 0; }; p.settle = 9; p.palm = .075; p.tip = .026; return p;
    }
  },
  /* the cabin: a calm sea, salt on the glass, and a phone that has already seen it */
  cabin: {
    async make(c) {
      const t = phone.matches, rect = t ? [-1.32, .59, 1.62, 2.82] : [-1.6, .312, 4.3, 2.416];
      const [r, s] = await Promise.all([art('cabin-' + (t ? 'tall' : 'wide')), art('ship')]);
      const x = -.36, w = .125, hz = 1.52, sh = w * 456 / 1536;
      const sea = { eye: [t ? -.45 : -.4, hz, t ? 2.9 : 2.7, 26], wind: .16, cloud: .75, uSun: [-.42, .80, .42], uSunC: [.42, .40, .36], uDeep: [.12, .24, .30], uShal: [.25, .42, .46], uSkyT: [.52, .64, .72], uSkyH: [.80, .85, .86], air: [.76, .81, .83, 1],
        sprites: (tm) => [[x + tm * .00016, hz - .0052, w / 2, sh, 0, 1, 0, .34]],
        zoom: (tm) => { const jx = Math.sin(tm * .9) * .0012 + Math.sin(tm * 2.3) * .0005, jz = Math.sin(tm * 1.1 + 2) * .0009; return [x + tm * .00016 - .082 + jx, hz - .026 + jz, .164, .0757]; } };
      const p = new Pane(c, { glass: [-1.318, 1.062, 1.616, .956], out: [-1.36, 1.02, 1.70, 1.04], sea, salt: 1, mistK: 0, start: 0, regrow: 0, simW: 64, noFlicker: 1, phone: t ? [-.274, .8406, .339, .156] : [-.276, .838, .340, .157], focus: [.5, t ? 0 : .5], seaW: t ? 760 : 1200 });
      if (!p.init()) return null; await p.art({ room: [r.a, null], out: [null, null], rect, sprite: s.a }); p.settle = .1; return p;
    }
  },
  /* the members' pavilion: rain that behaves like rain, and a squeegee */
  cricket: {
    async make(c) {
      const t = phone.matches, rect = t ? [-.89, .6687, 1.78, 2.1426] : [-1.81, .6407, 3.62, 1.9186];
      const [r, g] = await Promise.all([art('pavilion-' + (t ? 'tall' : 'wide')), art('ground')]);
      const glass = t ? [-.67, 1.05, 1.34, 1.40] : [-1.37, 1.05, 2.74, 1.14];
      const p = new Pane(c, { glass, panes: [[glass[0], glass[0] + glass[2], glass[1], glass[1] + glass[3]]], out: t ? [-1.44, .96, 2.88, 1.626] : [-1.44, .86, 2.88, 1.626], fog: [.80, .85, .87], mistK: .78, start: .55, regrow: .8, lens: .42, noFlicker: 1, maxRuns: 26, maxR: .019, simW: t ? 640 : 1000, focus: [.5, .5] });
      if (!p.init()) return null; await p.art({ room: [r.a, null], out: [g.a, null], rect });
      const tool = $('.squeegee', c.parentElement), L = t ? .17 : .245, home = [t ? -.40 : -1.12, t ? 1.20 : 1.19]; let at = home.slice(), auto = null, held = false;
      const place = () => { const k = p.crop, [w, h] = p.css; tool.style.width = (L * 2 / k[2] * w * 1.105) + 'px'; tool.style.transform = `translate(${(at[0] - k[0]) / k[2] * w}px, ${(1 - (at[1] - k[1]) / k[3]) * h}px) translate(-50%, 0)`; };
      const lim = (q) => [clamp(q[0], glass[0] + L, glass[0] + glass[2] - L), clamp(q[1], glass[1] + .02, glass[1] + glass[3] - .02)];
      const x0 = glass[0] + L, x1 = glass[0] + glass[2] - L, zt = glass[1] + glass[3] - .02, zb = glass[1] + .03, n = t ? 4 : 6;
      const S = []; for (let i = 0; i < n; i++) { const x = mix(x0, x1, i / (n - 1)); S.push([x, zt, 0], [x, zb, 1]); }
      p.sweep = () => { auto = { i: 0, k: 0, from: at.slice() }; };
      p.before = (dt) => {
        p.shower(dt, t ? 34 : 62);
        if (auto) { const g2 = S[auto.i], d = Math.hypot(g2[0] - auto.from[0], g2[1] - auto.from[1]) || .01; auto.k = Math.min(1, auto.k + dt * (g2[2] ? 2.3 : 5.2) / Math.max(.4, d)); const e = auto.k * auto.k * (3 - 2 * auto.k), q = [mix(auto.from[0], g2[0], e), mix(auto.from[1], g2[1], e)]; if (g2[2]) p.blade(at, q, L); at = q; if (auto.k >= 1) { auto = auto.i + 1 < S.length ? { i: auto.i + 1, k: 0, from: at.slice() } : null; } }
        else if (!held) at = [mix(at[0], home[0], Math.min(1, dt * 2)), mix(at[1], home[1], Math.min(1, dt * 2))];
        place();
      };
      p.point = (q, down, first) => { held = down; if (!down) return; auto = null; const z = lim(q); if (!first) p.blade(at, z, L); at = z; place(); };
      p.settle = 5; p.after = () => { if (still) { const m = lim([.25, zt]), e = lim([.25, 1.45]); p.blade(m, e, L); at = e; place(); } }; p.first = () => { if (!still) run(p, 6); if (!still) setTimeout(() => p.sweep(), 1500); }; return p;
    }
  },
  /* the house on the cliff: ninety-one boats and not much wind, unless you help */
  sydney: {
    async make(c) {
      const t = phone.matches, rect = t ? [-1.415, .646, 1.95, 2.7083] : [-1.49, .292, 4.3, 2.416];
      const [r, k, y] = await Promise.all([art('sydney-' + (t ? 'tall' : 'wide')), art('cliffs'), art('yacht')]);
      let seed = 9; const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647; const eye = [-.44, 1.55, 2.8, 78], boats = [];
      for (let i = 0; i < 91; i++) { const q = (i + .5) / 91, z = mix(1.12, 1.498, Math.pow(q, .70)) + (R() - .5) * .016, Y = eye[2] * eye[3] / (eye[1] - z), x = mix(-1.14, mix(-.12, .10, q), (i * .618034 + R() * .08) % 1); boats.push({ x, Y, k: Math.floor(R() * 3.35), ph: R() * 6.3, s: .8 + R() * .45, v: .7 + R() * .6 }); }
      boats.sort((a, b) => b.Y - a.Y);
      const sea = { eye, wind: .06, cloud: .12, uSun: [.36, .62, .70], uSunC: [1, .95, .82], uDeep: [.03, .20, .36], uShal: [.10, .43, .55], uSkyT: [.22, .50, .82], uSkyH: [.80, .91, .97], air: [.80, .90, .96, 1], go: 0, gust: 0 };
      sea.sprites = (tm) => { const a = []; for (const b of boats) { const Y = b.Y + sea.go * b.v * 5.5, z = eye[1] - eye[2] * eye[3] / Y, h = 21 * b.s / Y * eye[2] * 1.12, w = h * .853, x = b.x + sea.go * b.v * .0016 * (900 / b.Y + .4), lean = -.02 - sea.gust * .24 * b.v + Math.sin(tm * .8 + b.ph) * (.012 + .03 * sea.gust); a.push([x - w * .15, z - h * .012, w * (.55 + .9 * sea.gust), h * .055, 0, -1, 0, .20 + .55 * sea.gust], [x, z, w / 2, h, b.k / 4 + .001, .248, lean, clamp(b.Y / 9000)]); } return a; };
      const p = new Pane(c, { glass: [-1.30, .88, 1.72, 1.3], out: [-1.45, .7776, 2.02, 1.4645], sea, open: 1, start: 0, regrow: 0, simW: 64, noFlicker: 1, focus: [.5, t ? 0 : .5], seaW: t ? 820 : 1500 });
      if (!p.init()) return null; await p.art({ room: [r.a, null], out: [null, null], rect, sprite: y.a, over: k.a });
      p.before = (dt) => { const want = p.blow ? 1 : 0; sea.gust += (want - sea.gust) * Math.min(1, dt * (want ? 1.5 : .5)); sea.wind = .06 + .82 * sea.gust; sea.go += dt * (.25 + 7 * sea.gust) * (1 - sea.go / 46); if (!p.blow) sea.go = Math.max(0, sea.go - dt * .22 * (sea.go / 12)); };
      p.settle = .5; return p;
    }
  },
  /* six panes, six numbers, written with a finger */
  numbers: {
    async make(c) {
      const t = phone.matches, rect = t ? [-.89, .6876, 1.78, 1.9448] : [-1.81, .6007, 3.62, 1.9186];
      const [r, s] = await Promise.all([art('six-' + (t ? 'tall' : 'wide')), art('street')]);
      const W = t ? [-.74, .74, .95, 2.42] : [-1.42, 1.42, .95, 2.25], C = t ? 2 : 3, N = t ? 3 : 2, w = (W[1] - W[0]) / C, h = (W[3] - W[2]) / N, panes = [];
      for (let j = N - 1; j >= 0; j--) for (let i = 0; i < C; i++) panes.push([W[0] + i * w + .055, W[0] + (i + 1) * w - .055, W[2] + j * h + .061, W[2] + (j + 1) * h - .055]);
      const p = new Pane(c, { glass: [W[0], W[2], W[1] - W[0], W[3] - W[2]], out: [W[0] - .1, W[2] - .35, W[1] - W[0] + .2, (W[1] - W[0] + .2) * .9264], panes, fog: [.80, .90, .95], outK: t ? [.40, .7] : [.55, .8], start: 1, regrow: .8, simW: t ? 760 : 1280, focus: [.5, .5], maxRuns: 9 });
      if (!p.init()) return null; await p.art({ room: [r.a, null], out: [s.a, s.b], rect });
      const words = [['3,000'], ['2 min', '30 s'], ['101,469'], ['29'], ['91'], ['$44', 'million']], jobs = [];
      words.forEach((ls, i) => { const q = panes[i], pw = q[1] - q[0], ph = q[3] - q[2]; let H = Math.min(ph * (ls.length > 1 ? .34 : .56), .30); for (const l of ls) H = Math.min(H, pw * .84 / measure(l)); const lh = H * 1.32, top = q[3] - (ph - (lh * (ls.length - 1) + H)) / 2; ls.forEach((l, k) => { const L = measure(l) * H, x0 = (q[0] + q[1] - L) / 2, z0 = top - H - k * lh; const st = strokes(l).map((a) => a.map(([x, y]) => [x0 + x * H, z0 + y * H])); jobs[i] = (jobs[i] || []).concat(st); }); });
      const rad = t ? .0095 : .0125; let pen = [], idle = 0;
      const write = (water) => { pen = jobs.map((st, i) => ({ pts: st.map((a) => smooth(a)), i: 0, k: 0, wait: i * .28, water })); };
      p.write = () => { p.fog(1); write(1); };
      p.before = (dt) => {
        for (const g of pen) { if ((g.wait -= dt) > 0) continue; let go = (still ? 9 : .95) * dt; while (go > 0 && g.i < g.pts.length) { const a = g.pts[g.i], b = a[g.k], e = a[g.k + 1]; if (!e) { g.i++; g.k = 0; go -= .05; continue; } const d = Math.hypot(e[0] - b[0], e[1] - b[1]); p.wipe(b, e, rad, .35, g.water * 1.2); go -= d; g.k++; } }
        pen = pen.filter((g) => g.i < g.pts.length); idle += dt; if (!pen.length && idle > 9) { idle = 0; for (const st of jobs) for (const a of st) { const q = smooth(a); for (let i = 1; i < q.length; i++) p.stamps.push([...q[i - 1], ...q[i], rad, 1, 3, .3]); } }
      };
      p.touched = () => { idle = 0; }; p.first = () => { write(1); }; p.palm = .05; p.tip = .014; p.settle = 7; return p;
    }
  },
  /* the same kitchen, later: morning comes up as you scroll */
  morning: {
    async make(c) {
      const t = phone.matches, rect = t ? [-.44, .3096, 1.72, 3.2807] : [-1.89, .28875, 3.3, 2.0625];
      const [r, s, m] = await Promise.all([art('end-' + (t ? 'tall' : 'wide')), art('street'), art('street-am')]);
      const p = new Pane(c, { ...KITCHEN, fog: [.95, .90, .84], start: .92, regrow: .15, noFlicker: 1, focus: [.5, t ? 0 : .5], k: [1, 0, 0], outK: [1, 0], mug: [.14, 1.05, .35, 0] });
      if (!p.init()) return null; await p.art({ room: [r.a, r.b], out: [s.a, m.a], rect });
      let lit = still ? 1 : 0;
      p.before = (dt) => { const b = c.getBoundingClientRect(), H = innerHeight, want = still ? 1 : clamp((H * .92 - b.top) / (Math.min(b.height, H) * .80)); lit += (want - lit) * Math.min(1, dt * 1.6); const q = lit * lit * (3 - 2 * lit); p.o.k = [1 - q * .94, q, 0]; p.o.outK = [1 - q, q]; p.o.mistK = 1 - .80 * q; p.o.fog = [mix(.62, .98, q), mix(.72, .91, q), mix(.88, .80, q)]; };
      p.settle = 3; p.palm = .075; p.tip = .026; return p;
    }
  }
};

/* a small handwriting for the six numbers: each sign is a few points a finger goes through */
const SIGNS = {
  0: [.62, [[.36, .98], [.12, .82], [.06, .48], [.14, .14], [.34, .02], [.54, .18], [.58, .52], [.50, .86], [.32, .98]]], 1: [.40, [[.04, .74], [.24, .98], [.24, .02]]],
  2: [.62, [[.06, .76], [.18, .95], [.40, .96], [.54, .78], [.44, .50], [.05, .03], [.60, .04]]], 3: [.60, [[.06, .90], [.30, .98], [.52, .82], [.44, .60], [.24, .53], [.48, .46], [.56, .24], [.36, .02], [.05, .12]]],
  4: [.66, [[.40, .98], [.05, .34], [.62, .34]], [[.44, .62], [.44, .0]]], 6: [.62, [[.50, .97], [.22, .74], [.07, .36], [.18, .05], [.42, .04], [.56, .24], [.44, .47], [.22, .46], [.09, .30]]],
  9: [.62, [[.55, .74], [.40, .97], [.16, .92], [.07, .70], [.20, .50], [.42, .52], [.55, .74], [.53, .40], [.40, .01]]], ',': [.24, [[.12, .06], [.12, -.03], [.04, -.16]]],
  $: [.62, [[.53, .82], [.32, .94], [.10, .82], [.14, .60], [.44, .46], [.54, .24], [.34, .06], [.06, .16]], [[.32, 1.08], [.30, -.08]]], ' ': [.30],
  m: [.86, [[.06, .56], [.08, .02]], [[.08, .36], [.22, .56], [.38, .50], [.40, .02]], [[.40, .36], [.55, .56], [.72, .50], [.74, .02]]], i: [.24, [[.12, .56], [.12, .02]], [[.12, .80], [.125, .82]]], n: [.54, [[.06, .56], [.08, .02]], [[.08, .36], [.24, .56], [.42, .50], [.44, .02]]],
  s: [.48, [[.40, .48], [.22, .57], [.08, .44], [.36, .22], [.24, .02], [.05, .10]]], l: [.24, [[.12, 1], [.12, .02]]], o: [.54, [[.28, .56], [.09, .42], [.10, .14], [.28, .02], [.45, .16], [.45, .42], [.26, .56]]]
};
const measure = (s) => [...s].reduce((a, ch) => a + SIGNS[ch][0] + .08, -.08);
const strokes = (s) => { let x = 0; const o = []; for (const ch of s) { const g = SIGNS[ch]; for (const st of g.slice(1)) o.push(st.map(([a, b]) => [x + a, b])); x += g[0] + .08; } return o; };
const smooth = (a) => { if (a.length < 3) { const o = []; for (let i = 0; i <= 8; i++) o.push([mix(a[0][0], a[1][0], i / 8), mix(a[0][1], a[1][1], i / 8)]); return o; } const o = [], P = (i) => a[clamp(i, 0, a.length - 1)]; for (let i = 0; i < a.length - 1; i++) for (let k = 0; k < 7; k++) { const t = k / 7, p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2); o.push([0, 1].map((d) => .5 * (2 * p1[d] + (p2[d] - p0[d]) * t + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t * t + (3 * p1[d] - p0[d] - 3 * p2[d] + p3[d]) * t * t * t))); } o.push(a[a.length - 1]); return o; };

/* ---------- running them ---------- */
const live = new Map(); window.__panes = live;
const run = (p, secs) => { const n = Math.ceil(secs * 60); for (let i = 0; i < n; i++) { p.before && p.before(1 / 60); p.step(1 / 60); if (p.stamps.length > 400) p.flush(); } p.flush(); };
async function wake(box) {
  const name = box.dataset.pane; if (live.has(box) || !window.Pane) return; live.set(box, null);
  const c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); $('.pane__still', box).after(c);
  try {
    const p = await WINDOWS[name].make(c); if (!p) throw 0; live.set(box, p); p.first && p.first();
    if (still) { run(p, p.settle || 1); p.after && p.after(); p.flush(); }
    p.draw(); c.classList.add('on'); box.classList.add('live'); p.box = box; hands(box, c, p);
    c.addEventListener('webglcontextlost', (e) => { e.preventDefault(); sleep(box); });
  } catch (e) { if (e && e.message) console.warn('window', name, e.message); c.remove(); }
  if (name === 'kitchen') document.documentElement.dataset.ready = '1';
}
function sleep(box) { const p = live.get(box); if (!p) return; live.delete(box); box.classList.remove('live'); const c = p.c; p.destroy(); c.remove(); }

function hands(box, c, p) {
  if (!p.palm && !p.point) return; let last = null, down = false; const target = box;
  const at = (e) => p.at(e.clientX, e.clientY);
  const kick = () => { if (still) { run(p, .05); p.draw(); } };
  const own = (e) => e.target === c || e.target.classList.contains('squeegee');
  target.addEventListener('pointerdown', (e) => { if (live.get(box) !== p || !own(e)) return; down = true; last = at(e); if (p.point) p.point(last, true, true); else if (p.inPane(...last)) { p.wipe(last, [last[0] + .001, last[1]], e.pointerType === 'mouse' ? p.palm : p.palm * .55); p.touched && p.touched(); } kick(); });
  target.addEventListener('pointermove', (e) => {
    if (live.get(box) !== p || !own(e)) { last = null; return; }
    for (const q of (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e])) {
      const m = at(q); if (p.point) { if (down) p.point(m, true); last = m; continue; }
      if (last && (down || e.pointerType === 'mouse') && Math.hypot(m[0] - last[0], m[1] - last[1]) < .6 && p.inPane(...m)) { p.wipe(last, m, down ? (e.pointerType === 'mouse' ? p.palm : p.palm * .55) : p.tip, 1, down ? 1 : .7); p.touched && p.touched(); } last = m;
    } kick();
  });
  const up = () => { down = false; last = null; if (p.point) p.point(null, false); };
  for (const n of ['pointerup', 'pointercancel', 'pointerleave']) target.addEventListener(n, up); addEventListener('pointerup', up);
}

const boxes = $$('[data-pane]'), seen = new Set();
const near = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) wake(e.target); }), { rootMargin: '90% 0px' });
const far = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting && live.get(e.target)) { sleep(e.target); near.unobserve(e.target); near.observe(e.target); } }), { rootMargin: '320% 0px' });
const on = new IntersectionObserver((es) => es.forEach((e) => { e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); }), { rootMargin: '4% 0px' });
const start = () => boxes.forEach((b) => { near.observe(b); on.observe(b); if (!still) far.observe(b); });
if (boxes[0]) { wake(boxes[0]).then(start, start); }

let prev = 0, slow = 0;
function loop(t) {
  const dt = Math.min(.034, (t - prev) / 1000 || .016); if (t - prev > 26) slow++; else slow = Math.max(0, slow - .5); prev = t;
  if (slow > 50 && Pane.scale > .55) { Pane.scale *= .82; slow = 0; live.forEach((p) => p && p.size()); }     // a slower phone gets a slightly softer picture
  if (!document.hidden) for (const b of seen) { const p = live.get(b); if (!p || !p.T) continue; p.before && p.before(dt); p.step(dt); p.draw(); }
  requestAnimationFrame(loop);
}
if (!still) requestAnimationFrame(loop);
let rs = 0, mode = squat.matches + '' + phone.matches;
addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => { const m = squat.matches + '' + phone.matches; if (m !== mode) { mode = m; [...live.keys()].forEach((b) => { sleep(b); near.unobserve(b); near.observe(b); }); if (boxes[0]) wake(boxes[0]); return; } live.forEach((p) => { if (p && p.T) { p.size(); if (still) p.draw(); } }); }, 140); });
const paneOf = (name) => live.get($(`[data-pane="${name}"]`));
const wakeFor = async (name) => { const b = $(`[data-pane="${name}"]`); if (!live.get(b)) await wake(b); return live.get(b); };

/* ---------- buttons ---------- */
const on_ = (s, f) => { const b = $(s); if (b) { b.hidden = false; f(b); } };
on_('#wipe', (b) => b.addEventListener('click', async () => { const p = await wakeFor('cricket'); if (!p) return; if (still) { p.sweep(); run(p, 6); p.draw(); } else p.sweep(); }));
on_('#blow', (b) => { const go = (v) => { const p = paneOf('sydney'); if (!p) return; p.blow = v; b.setAttribute('aria-pressed', v); if (still) { run(p, 2); p.draw(); } }; b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.setPointerCapture(e.pointerId); go(true); }); for (const n of ['pointerup', 'pointercancel', 'blur']) b.addEventListener(n, () => go(false)); b.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) go(true); } }); b.addEventListener('keyup', () => go(false)); b.addEventListener('contextmenu', (e) => e.preventDefault()); });
on_('#again', (b) => b.addEventListener('click', async () => { const p = await wakeFor('numbers'); if (!p) return; p.write(); if (still) { run(p, 7); p.draw(); } }));

/* the city: a thousand buildings go cold, spreading out from the plant */
const city = $('#city'); if (city) {
  const bs = $$('button', city); bs[0].parentElement.hidden = false; const set = (v) => { city.dataset.when = v; bs.forEach((b) => b.setAttribute('aria-pressed', b.dataset.when === v)); };
  bs.forEach((b) => b.addEventListener('click', () => { city.dataset.used = 1; set(b.dataset.when); }));
  if (still) set('after'); else { set('before'); new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { o.disconnect(); setTimeout(() => { if (!city.dataset.used) set('after'); }, 1600); } }), { threshold: .55 }).observe($('.city__pic', city)); }
}
/* once: things that happen when you reach them */
const reach = (el, f, th = .5) => { if (!el) return; if (still) return f(el); new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { o.disconnect(); f(el); } }), { threshold: th }).observe(el); };
reach($('.hall__pic'), (e) => setTimeout(() => e.classList.add('off'), still ? 0 : 1500), .45);
const lamp = $('.storm__pic'); if (lamp) { const b = $('#lamp'); b.hidden = false; const set = (v) => { lamp.classList.toggle('dark', !v); b.setAttribute('aria-pressed', v); b.textContent = v ? 'Switch the lamp off' : 'Switch the lamp on'; }; if (!still) set(false); else set(true); reach(lamp, () => setTimeout(() => set(true), still ? 0 : 1100), .5); b.addEventListener('click', () => set(lamp.classList.contains('dark'))); }
document.documentElement.classList.add('js'); $$('.flat').forEach((f) => reach(f, () => f.classList.add('lit'), .35));
$$('video').forEach((v) => { if (still) { v.removeAttribute('autoplay'); v.pause(); } else new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); })).observe(v); });
/* the ticket window */
const booth = $('.booth'); if (booth) { const ts = $$('.ticket', booth), b = $('#next'); let i = 0; b.hidden = false; const out = () => { ts[i % ts.length].classList.add('out'); i++; if (i >= ts.length) { b.textContent = 'Tear them off'; } }; b.addEventListener('click', () => { if (i >= ts.length) { ts.forEach((t) => t.classList.remove('out')); i = 0; b.textContent = 'Next, please'; } else out(); }); if (still) { out(); out(); out(); } else { ts.forEach((t) => t.classList.add('wait')); reach(booth, () => { setTimeout(out, 500); setTimeout(out, 1500); setTimeout(() => i < 3 && out(), 2500); }, .4); } }

/* the little block of windows in the corner shows which one you are at */
const map = $('#map'); if (map) { map.hidden = false; const as = $$('a', map); const secs = as.map((a) => $(a.getAttribute('href'))); let cur = -1; const tick = () => { let k = 0; secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * .5) k = i; }); if (k !== cur) { cur = k; as.forEach((a, i) => { a.classList.toggle('past', i < k); if (i === k) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); name(k); } }; const tag = $('#map-name'), name = (i) => { tag.textContent = as[i].dataset.name; tag.style.top = (as[i].offsetTop - 2) + 'px'; }; as.forEach((a, i) => { a.addEventListener('pointerenter', () => name(i)); a.addEventListener('focus', () => name(i)); }); addEventListener('scroll', () => requestAnimationFrame(tick), { passive: true }); tick(); }
})();
