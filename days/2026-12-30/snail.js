/* snail.js: the float itself. Units: 1000 wide, deck at y 560, ground at y 705, y points down.
   `layers` says which flower belongs at each spot; `wire` draws the bare welded frame underneath. */
(() => {
  'use strict';
  if (!window.Bloom) return;
  const { KIND: K, hex, mix } = window.Bloom, TAU = Math.PI * 2;
  const C = { marigold: hex('#ffa412'), gold: hex('#ffc92e'), orange: hex('#f4650f'), ember: hex('#c93a12'), white: hex('#fff7ea'), cream: hex('#ffe9bd'), iris: hex('#7a4be0'), deep: hex('#4b2bb0'), lilac: hex('#c3a5ff'), lime: hex('#bcd93a'), leaf: hex('#4f9a34'), moss: hex('#2f6b34'), seed: hex('#2a1a24'), pink: hex('#ff8fa8') };
  /* the body: a thick curve, a list of points with a radius */
  const pts = [[948, 551, 6], [850, 536, 24], [740, 512, 48], [600, 504, 58], [460, 494, 64], [350, 462, 71], [272, 396, 70], [228, 318, 66], [204, 258, 63]];
  const spine = []; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)]; for (let t = 0; t < 1; t += 0.125) spine.push([0, 1, 2].map((k) => 0.5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t * t * t))); } spine.push(pts[pts.length - 1]);
  const EYES = [[128, 128, 27, 178, 215], [262, 104, 29, 232, 208]];
  const SH = { x: 640, y: 300, r: 262, q: 0.56, a0: 2.02 };
  function shell(x, y) {
    const dx = x - SH.x, dy = (y - SH.y) * 1.03, r = Math.hypot(dx, dy); if (r > SH.r * 1.06) return null; if (r < 5) return { t: 0.5, turn: 9, ph: 0, nx: 0, ny: 0 };
    let ph = Math.atan2(dy, dx) - SH.a0; ph = ((ph % TAU) + TAU) % TAU; /* 0 at the mouth, growing clockwise */
    const s = Math.log(r / SH.r) / Math.log(SH.q), u = s + (1 - ph / TAU) - 1; /* outline shrinks by q in one turn */
    if (u < 0) return null; const turn = Math.floor(u), t = u - turn; const k = Math.cos(Math.PI * Math.min(1, t * 1.02)); const b = 0.93 * Math.sign(k) * Math.pow(Math.abs(k), 0.8);
    return { t, turn, ph: turn * TAU + (TAU - ph), nx: dx / r * b, ny: dy / r * b, r };
  }
  const near = (x, y) => { let best = 1e9, o = null; for (const p of spine) { const d = Math.hypot(x - p[0], y - p[1]) / p[2]; if (d < best) { best = d; o = p; } } return best < 1 ? { d: best, nx: (x - o[0]) / o[2] * 0.95, ny: (y - o[1]) / o[2] * 0.95, r: o[2], cx: o[0], cy: o[1] } : null; };
  const UM = { x: 190, y: 62, rx: 214, top: -92, bot: 40 };
  function canopy(x, y) {
    const u = (x - UM.x) / UM.rx; if (Math.abs(u) > 1) return null; const top = UM.bot - (UM.bot - UM.top) * Math.sqrt(1 - u * u) * (1 - 0.06 * Math.abs(u)); if (y < top) return null;
    const v = Math.asin(u) / Math.PI + 0.5, n = 6, seg = v * n, f = seg - Math.floor(seg), bottom = UM.bot + 14 - 30 * Math.sin(Math.PI * f); if (y > bottom) return null;
    return { seg: Math.floor(seg), f, nx: u * 0.86 + (f - 0.5) * 0.25, ny: -0.75 * (1 - (y - top) / (bottom - top)) + 0.1, edge: bottom - y, rib: Math.min(f, 1 - f) };
  }
  let mask = null;
  function words(font) { /* the sign on the skirt */
    const c = document.createElement('canvas'); c.width = 1000; c.height = 140; const g = c.getContext('2d', { willReadFrequently: true }); g.font = `900 104px ${font}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText('One Day Late', 500, 70); const d = g.getImageData(0, 0, 1000, 140).data; mask = (x, y) => { x |= 0; y |= 0; return x >= 0 && y >= 0 && x < 1000 && y < 140 && d[(y * 1000 + x) * 4 + 3] > 120; };
  }
  const ROWS = [C.marigold, C.gold, C.orange, C.gold];
  function layers(gap) {
    const G = gap;
    return [
      { box: [30, 20, 60, 560], gap: G, at: () => null },
      { box: [UM.x - 4, -40, UM.x + 5, 180], gap: G * 0.8, at: () => ({ k: K.seed, c: C.cream, s: G * 1.8, nx: 0 }) },
      { box: [UM.x - 222, UM.top - 4, UM.x + 222, UM.bot + 20], gap: G, at(x, y, R) { const c = canopy(x, y); if (!c) return null; const w = c.seg % 2; if (c.edge < 9) return { k: K.daisy, c: C.white, s: G * 2.5, nx: c.nx, ny: c.ny }; if (c.rib < 0.06) return { k: K.button, c: C.gold, s: G * 1.7, nx: c.nx, ny: c.ny }; return w ? { k: K.iris, c: R() < 0.3 ? C.lilac : C.iris, nx: c.nx, ny: c.ny, s: G * 2.5 } : { k: K.lily, c: C.white, nx: c.nx, ny: c.ny, s: G * 2.6 }; } },
      /* stalks and eyes */
      ...EYES.map((e) => ({ box: [Math.min(e[0], e[3]) - 14, e[1], Math.max(e[0], e[3]) + 14, e[4] + 20], gap: G * 0.86, at(x, y) { const t = (y - e[1]) / (e[4] - e[1]), cx = e[0] + (e[3] - e[0]) * t, w = 10 + 5 * t; return Math.abs(x - cx) < w ? { k: K.button, c: C.lime, nx: (x - cx) / w * 0.9, s: G * 1.9 } : null; } })),
      { box: [120, 180, 960, 566], gap: G, at(x, y, R) { const b = near(x, y); if (!b || y > 562) return null; const belly = b.ny * 0.6 - b.nx * 0.55 > 0.28 && x < 420; const spot = Math.sin(x * 0.05) * Math.sin(y * 0.06 + x * 0.02) > 0.62;
        return { k: belly ? K.mum : spot ? K.mum : K.button, c: belly ? C.cream : spot ? C.leaf : mix(C.lime, C.leaf, Math.max(0, b.ny) * 0.55 + R() * 0.12), nx: b.nx, ny: b.ny }; } },
      { box: [SH.x - 275, SH.y - 270, SH.x + 275, SH.y + 270], gap: G, sort: null, at(x, y, R) {
        const s = shell(x, y); if (!s || y > 556) return null; const ray = Math.sin(s.ph * 7 + s.t * 2.2), t = s.t;
        if (t < 0.1) return { k: K.daisy, c: C.white, nx: s.nx, ny: s.ny, s: G * 2.6 };
        if (t > 0.9) return { k: K.statice, c: C.deep, nx: s.nx, ny: s.ny };
        if (t < 0.2) return { k: K.iris, c: C.iris, nx: s.nx, ny: s.ny, s: G * 2.4 };
        if (ray > 0.55) return { k: K.rose, c: R() < 0.5 ? C.ember : C.orange, nx: s.nx, ny: s.ny, s: G * 2.4 };
        if (t > 0.72) return { k: K.gerbera, c: C.orange, nx: s.nx, ny: s.ny, s: G * 2.3 };
        return { k: K.marigold, c: ROWS[Math.floor(t * 9) % 4], nx: s.nx, ny: s.ny, s: G * 2.3 }; } },
      ...EYES.map((e) => ({ box: [e[0] - 30, e[1] - 30, e[0] + 30, e[1] + 30], gap: G * 0.72, at(x, y) { const dx = (x - e[0]) / e[2], dy = (y - e[1]) / e[2], d = Math.hypot(dx, dy); return d > 1 ? null : { k: K.mum, c: C.white, nx: dx * 0.8, ny: dy * 0.8 - 0.15, s: G * 1.7 }; } })),
      { list: EYES.flatMap((e) => [{ x: e[0] - 9, y: e[1] + 2, s: 40, k: K.button, c: C.seed, nx: -0.2, ny: 0.1 }, { x: e[0] - 16, y: e[1] - 7, s: 14, k: K.daisy, c: C.white, nx: 0, ny: -0.5 }]) },
      { list: Array.from({ length: 15 }, (_, i) => { const t = i / 14 * 2 - 1; return { x: 180 + t * 37, y: 304 - 17 * t * t, s: 15, k: K.seed, c: hex('#3a1c2c'), rot: 1.57 - t * 0.8, ny: -0.3 }; }) },
      { box: [226, 252, 266, 292], gap: G * 0.8, at(x, y) { return Math.hypot(x - 246, y - 272) < 16 ? { k: K.carnation, c: C.pink, s: G * 2.1, nx: 0.3 } : null; } },
      /* deck and skirt */
      { box: [24, 556, 976, 690], gap: G, at(x, y, R) {
        const v = y - 562, sw = 14 * Math.abs(Math.sin(x / 952 * Math.PI * 8)); const bend = -0.2 + v / 130 * 0.5;
        if (v < 2) return { k: K.fern, c: C.leaf, ny: -0.8, s: G * 3 }; if (v > 121 + sw * 0.35) return null;
        if (v < 15) return { k: K.rose, c: C.gold, ny: -0.6, s: G * 2.5 };
        if (v > 104) return { k: R() < 0.7 ? K.leaf : K.fern, c: R() < 0.5 ? C.leaf : C.moss, ny: 0.35, s: G * 3, rot: 3.1 + (R() - 0.5) }; if (v > 93) return { k: K.carnation, c: C.orange, ny: 0.2, s: G * 2.4 };
        return { k: K.statice, c: R() < 0.2 ? C.iris : C.deep, ny: bend, s: G * 2.2 }; } },
      { box: [120, 566, 900, 676], gap: Math.max(3.6, G * 0.62), at: (x, y) => mask && mask(x, y - 550) ? { k: K.mum, c: C.white, s: Math.max(8, G * 1.45), nx: -0.05, ny: -0.42 } : null },
    ];
  }
  /* the frame under the flowers */
  function wire(g, map, px = 1) {
    const X = (x) => map.x + x * map.s, Y = (y) => map.y + y * map.s; g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
    const rod = (path, w, main = true) => { for (const [dy, col, ww] of [[1.2, 'rgba(12,6,30,.55)', w * 1.6], [0, main ? '#a7a2bf' : '#77719a', w], [-w * 0.25, main ? 'rgba(255,240,214,.75)' : 'rgba(255,240,214,.25)', w * 0.35]]) { g.beginPath(); path((x, y) => g.moveTo(X(x), Y(y) + dy), (x, y) => g.lineTo(X(x), Y(y) + dy)); g.strokeStyle = col; g.lineWidth = Math.max(0.6, ww * px); g.stroke(); } };
    const spiral = (t0, from, to) => (M, L) => { for (let i = 0, a = from; a <= to; a += 0.06, i++) { const r = SH.r * Math.pow(SH.q, t0 + a / TAU), th = SH.a0 + a; (i ? L : M)(SH.x + Math.cos(th) * r, SH.y + Math.sin(th) * r / 1.03); } };
    /* mesh */
    g.save(); g.beginPath(); for (let a = 0; a < TAU; a += 0.08) { const r = SH.r * Math.pow(SH.q, a / TAU), th = SH.a0 + a; g[a ? 'lineTo' : 'moveTo'](X(SH.x + Math.cos(th) * r), Y(SH.y + Math.sin(th) * r)); } g.closePath(); g.clip(); g.strokeStyle = 'rgba(205,198,232,.2)'; g.lineWidth = 0.7; g.beginPath(); for (let i = -60; i < 60; i++) { g.moveTo(X(SH.x + i * 12 - 300), Y(SH.y - 300)); g.lineTo(X(SH.x + i * 12 + 300), Y(SH.y + 300)); g.moveTo(X(SH.x + i * 12 + 300), Y(SH.y - 300)); g.lineTo(X(SH.x + i * 12 - 300), Y(SH.y + 300)); } g.stroke(); g.restore();
    for (let a = 0.05; a < TAU * 2.6; a += TAU / 22) { const th = SH.a0 + a, r0 = SH.r * Math.pow(SH.q, a / TAU), r1 = r0 * SH.q; rod((M, L) => { for (let i = 0; i <= 8; i++) { const r = r0 + (r1 - r0) * i / 8, b = Math.sin(i / 8 * Math.PI) * 0.12; (i ? L : M)(SH.x + Math.cos(th + b) * r, SH.y + Math.sin(th + b) * r / 1.03); } }, 1.5, false); }
    rod(spiral(0.33, 0, TAU * 2.6), 1.5, false); rod(spiral(0.66, 0, TAU * 2.4), 1.5, false); rod(spiral(0, 0, TAU * 3.4), 4);
    for (let i = 2; i < spine.length; i += 3) { const p = spine[i], q = spine[Math.min(spine.length - 1, i + 1)], o = spine[i - 1], a = Math.atan2(q[1] - o[1], q[0] - o[0]); rod((M, L) => { for (let k = 0; k <= 20; k++) { const t = k / 20 * TAU, u = Math.cos(t) * p[2], v = Math.sin(t) * p[2] * 0.28; (k ? L : M)(p[0] - Math.sin(a) * u + Math.cos(a) * v, Math.min(560, p[1] + Math.cos(a) * u + Math.sin(a) * v)); } }, 1.7, i % 2 === 0); }
    for (const s of [-1, -0.4, 0.4, 1]) rod((M, L) => spine.forEach((p, i) => { const q = spine[Math.min(spine.length - 1, i + 1)], o = spine[Math.max(0, i - 1)], a = Math.atan2(q[1] - o[1], q[0] - o[0]); (i ? L : M)(p[0] - Math.sin(a) * p[2] * s, Math.min(560, p[1] + Math.cos(a) * p[2] * s)); }), Math.abs(s) === 1 ? 3 : 1.5, Math.abs(s) === 1);
    rod((M, L) => { for (let k = 0; k <= 26; k++) { const t = k / 26 * TAU; (k ? L : M)(204 + Math.cos(t) * 63, 258 + Math.sin(t) * 63); } }, 3);
    for (const e of EYES) { rod((M, L) => { M(e[3], e[4]); L(e[0], e[1]); }, 3.4); for (const w of [1, 0.35]) rod((M, L) => { for (let k = 0; k <= 20; k++) { const t = k / 20 * TAU; (k ? L : M)(e[0] + Math.cos(t) * e[2] * w, e[1] + Math.sin(t) * e[2]); } }, 2); }
    rod((M, L) => { M(UM.x, UM.top - 14); L(UM.x, 200); }, 4.4); for (let i = 0; i <= 6; i++) { const u = Math.sin((i / 6 - 0.5) * Math.PI); rod((M, L) => { for (let k = 0; k <= 12; k++) { const t = k / 12; (k ? L : M)(UM.x + u * UM.rx * Math.sin(t * Math.PI / 2), UM.bot + 10 - (UM.bot - UM.top) * Math.cos(t * Math.PI / 2)); } }, 2.6); if (i < 6) { const u2 = Math.sin(((i + 1) / 6 - 0.5) * Math.PI); rod((M, L) => { for (let k = 0; k <= 8; k++) { const t = k / 8; (k ? L : M)(UM.x + (u + (u2 - u) * t) * UM.rx, UM.bot + 12 - 30 * Math.sin(Math.PI * t)); } }, 2.2); } }
    for (const y of [562, 600, 640, 682]) rod((M, L) => { M(26, y); L(974, y); }, y === 562 ? 5 : 2.4, y === 562); for (let x = 26; x <= 975; x += 79) { rod((M, L) => { M(x, 562); L(x, 682); }, 2.4); if (x < 960) rod((M, L) => { M(x, 682); L(x + 79, 562); }, 1.4, false); }
    /* wheels behind the skirt */
    for (const x of [190, 300, 760, 860]) { g.beginPath(); g.arc(X(x), Y(676), 33 * map.s, 0, TAU); g.fillStyle = '#120c22'; g.fill(); g.beginPath(); g.arc(X(x), Y(676), 15 * map.s, 0, TAU); g.fillStyle = '#5b5480'; g.fill(); }
    g.restore();
  }
  window.Snail = { layers, wire, words, C, W: 1000, top: UM.top - 20, ground: 706 };
})();
