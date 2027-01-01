/* Everything on the wall, painted in code. The Kit draws each shape into three layers at once:
   a: colour, h: relief (r height, g glow, b blocks light), m: surface (r gloss, g calm reading patch, b sky, not lit by the wall). */
(() => {
  const TAU = Math.PI * 2;
  const rng = (s) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const mix = (a, b, t) => a + (b - a) * t;
  const C = {
    steel: '#e0502a', steelD: '#a5351b', steelL: '#f2764a', iron: '#4c5049', ironL: '#7c8178', ironD: '#2c2f2a',
    brick: '#8d9468', mortar: '#5c6049', stone: '#b9b39c', stoneD: '#8b866f', wood: '#8a6442', woodD: '#5d4029', woodL: '#b0835a',
    snow: '#eef3f6', snowD: '#b9c8d2', bulb: '#ffd08a', cream: '#f4ead0', coal: '#26261f', copper: '#d9733a', bronze: '#9a7a45', skin: '#c99068', skinD: '#8a5a3c',
  };
  const NEON = { red: '#ff5a46', amber: '#ffb347', green: '#5dffa0', ice: '#8fd8ff', blue: '#4aa0ff', pink: '#ff8fb4' };
  const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
  const by = (v) => Math.round(clamp(v) * 255);

  class Kit {
    constructor(w, h, s, ms = s) { this.w = w; this.h = h; this.s = s; this.ms = ms; this.cv = [canvas(w * s, h * s), canvas(w * s, h * s), canvas(w * ms, h * ms)]; [this.a, this.hh, this.m] = this.cv.map((c) => c.getContext('2d')); this.at(0, 0); }
    at(ox, oy) { this.ox = ox; this.oy = oy; const s = this.s, ms = this.ms; this.a.setTransform(s, 0, 0, s, -ox * s, -oy * s); this.hh.setTransform(s, 0, 0, s, -ox * s, -oy * s); this.m.setTransform(ms, 0, 0, ms, -ox * ms, -oy * ms); return this; }
    each(f) { f(this.a); f(this.hh); f(this.m); return this; }
    save() { return this.each((c) => c.save()); } restore() { return this.each((c) => c.restore()); }
    move(x, y, r = 0, k = 1, ky = k) { return this.each((c) => { c.translate(x, y); if (r) c.rotate(r); if (k !== 1 || ky !== 1) c.scale(k, ky); }); }
    clip(p) { return this.each((c) => c.clip(p)); }
    relief(st) { const e = by(st.e || 0), o = by(st.o || 0), z = st.z ?? 0.3; if (Array.isArray(z)) { const g = this.hh.createLinearGradient(z[0], z[1], z[2], z[3]); for (let i = 4; i < z.length; i++) g.addColorStop((i - 4) / (z.length - 5), `rgb(${by(z[i])},${e},${o})`); return g; } return `rgb(${by(z)},${e},${o})`; }
    surf(st) { return `rgb(${by(st.g || 0)},${by(st.q || 0)},${by(st.s || 0)})`; }
    f(p, st) { const al = st.al ?? 1; this.each((c) => { c.globalAlpha = al; }); this.a.fillStyle = st.c; this.a.fill(p); this.hh.fillStyle = this.relief(st); this.hh.fill(p); this.m.fillStyle = this.surf(st); this.m.fill(p); return this; }
    k(p, w, st) { const al = st.al ?? 1; this.each((c) => { c.globalAlpha = al; c.lineWidth = w; c.lineCap = st.cap || 'round'; c.lineJoin = 'round'; }); this.a.strokeStyle = st.c; this.a.stroke(p); this.hh.strokeStyle = this.relief(st); this.hh.stroke(p); this.m.strokeStyle = this.surf(st); this.m.stroke(p); return this; }
    tint(p, style, al = 1) { this.a.globalAlpha = al; this.a.fillStyle = style; this.a.fill(p); return this; }
    glowOnly(p, style, e, al = 1) { this.a.globalAlpha = al; this.a.fillStyle = style; this.a.fill(p); this.hh.globalAlpha = al; this.hh.fillStyle = `rgb(60,${by(e)},0)`; this.hh.fill(p); return this; }
    lin(x0, y0, x1, y1, ...cs) { const g = this.a.createLinearGradient(x0, y0, x1, y1); cs.forEach((c, i) => Array.isArray(c) ? g.addColorStop(c[0], c[1]) : g.addColorStop(i / (cs.length - 1), c)); return g; }
    rad(x, y, r, ...cs) { const g = this.a.createRadialGradient(x, y, 0, x, y, r); cs.forEach((c, i) => Array.isArray(c) ? g.addColorStop(c[0], c[1]) : g.addColorStop(i / (cs.length - 1), c)); return g; }
    box(x, y, w, h, st, r = 0) { return this.f(R(x, y, w, h, r), st); }
    // a raised slab with a soft edge
    slab(x, y, w, h, st, r = 3, bev = 4) { const z = typeof st.z === 'number' ? st.z : 0.5, b = st.base ?? 0.25; for (let i = 0; i <= 3; i++) { const d = bev * i / 3; this.f(R(x + d, y + d, w - 2 * d, h - 2 * d, Math.max(0, r - d * 0.5)), { ...st, z: mix(b, z, Math.sin((i + 0.4) / 3.4 * Math.PI / 2)) }); } return this; }
    // a round bar: pipes, cables, limbs, steel
    bar(p, w, st) { const z = st.z ?? 0.6, b = st.base ?? z - 0.25; for (const [k, t] of [[1, 0], [0.78, 0.45], [0.54, 0.75], [0.28, 1]]) this.k(p, w * k, { ...st, z: mix(b, z, t) }); return this; }
    ball(x, y, r, st) { const z = st.z ?? 0.8, b = st.base ?? 0.3; for (let i = 0; i < 8; i++) { const k = 1 - i / 8; this.f(O(x, y, r * k), { ...st, z: mix(b, z, Math.sqrt(1 - k * k)) }); } return this; }
    neon(p, c, w = 6, e = 1, q = 0) { this.k(p, w + 5, { c: '#15160f', z: 0.35, al: 0.5 }); this.k(p, w, { c, z: 0.7, e: e * 0.8, g: 0.6, q }); this.k(p, w * 0.42, { c: mixc(c, '#ffffff', 0.72), z: 0.8, e, g: 0.6, q }); return this; }
    text(t, x, y, font, st, align = 'left') { this.each((c) => { c.font = font; c.textAlign = align; c.textBaseline = 'alphabetic'; c.globalAlpha = st.al ?? 1; }); this.a.fillStyle = st.c; this.a.fillText(t, x, y); if (!st.only) { this.hh.fillStyle = this.relief(st); this.hh.fillText(t, x, y); this.m.fillStyle = this.surf(st); this.m.fillText(t, x, y); } return this; }
    pat(p, set, al = 1) { [this.a, this.hh, this.m].forEach((c, i) => { c.globalAlpha = al; c.fillStyle = set[i]; c.fill(p); }); return this; }
  }
  const R = (x, y, w, h, r = 0) => { const p = new Path2D(); if (r > 0 && p.roundRect) p.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); else p.rect(x, y, w, h); return p; };
  const O = (x, y, r, ry = r) => { const p = new Path2D(); p.ellipse(x, y, r, ry, 0, 0, TAU); return p; };
  const L = (...pts) => { const p = new Path2D(); p.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) p.lineTo(pts[i], pts[i + 1]); return p; };
  const G = (...pts) => { const p = L(...pts); p.closePath(); return p; };
  const D = (d) => new Path2D(d);
  const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const mixc = (a, b, t) => { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.round(mix(v, y[i], t)).toString(16).padStart(2, '0')).join(''); };
  const FACE = '"Stick No Bills", "Arial Narrow", sans-serif';

  /* ---------- the digits: one path each in a 120 x 160 box ---------- */
  const DIG = {
    2: 'M22 52C22 10 98 10 98 52C98 84 22 104 22 140L100 140',
    0: 'M60 20C88 20 98 44 98 80C98 116 88 140 60 140C32 140 22 116 22 80C22 44 32 20 60 20Z',
    6: 'M90 24C50 20 22 52 22 98C22 126 38 140 60 140C82 140 98 126 98 104C98 82 82 70 62 70C42 70 26 82 22 98',
    7: 'M20 20L100 20C78 56 60 96 54 142',
  };
  const along = (d, gap) => { const el = document.createElementNS('http://www.w3.org/2000/svg', 'path'); el.setAttribute('d', d); const len = el.getTotalLength(), n = Math.round(len / gap), out = []; for (let i = 0; i <= n; i++) { const t = len * i / n, a = el.getPointAtLength(t), b = el.getPointAtLength(Math.min(len, t + 0.5)), c = el.getPointAtLength(Math.max(0, t - 0.5)); const l = Math.hypot(b.x - c.x, b.y - c.y) || 1; out.push([a.x, a.y, -(b.y - c.y) / l, (b.x - c.x) / l]); } return out; };
  const BULBS = {}; // two rows of bulbs along every digit
  for (const k of [2, 0, 6, 7]) { const pts = along(DIG[k], 13.2), list = []; pts.forEach(([x, y, nx, ny], i) => { if (k === 0 && i === pts.length - 1) return; for (const s of [-1, 1]) { const b = [x + nx * 6.3 * s, y + ny * 6.3 * s]; if (list.every((q) => Math.hypot(q[0] - b[0], q[1] - b[1]) > 8.4)) list.push(b); } }); BULBS[k] = list; }

  function digit(K, k, w) { // steel letter: orange sides, pale tray inside that glows with the bulbs
    K.save().move(0, 0, 0, w / 120); const p = D(DIG[k]);
    K.k(p, 37, { c: C.steelD, z: 0.42, o: 0.03, g: 0.3 }); K.k(p, 35.5, { c: C.steel, z: 0.72, o: 0.03, g: 0.4 }); K.k(p, 32, { c: C.steelL, z: 0.84, o: 0.03, g: 0.5 });
    K.k(p, 29, { c: '#8f8a72', z: 0.55, e: 0.16, o: 0.03 }); K.k(p, 27, { c: '#efe0bb', z: 0.46, e: 0.3, o: 0.03, g: 0.2 });
    K.restore();
  }

  /* ---------- people ---------- */
  function person(K, x, y, h, o = {}) {
    const u = h / 100, d = o.dir || 1, coat = o.coat || '#d98e2b', leg = o.leg || '#3a4250', st = { o: 0.5, z: 0.62 };
    K.save().move(x, y, o.lean || 0, u * d, u);
    K.bar(L(-6, -44, -8, -22, -9, -3), 11, { ...st, c: leg }); K.bar(L(6, -44, 8, -22, 10, -3), 11, { ...st, c: mixc(leg, '#ffffff', 0.08) });
    K.box(-14, -6, 13, 6, { ...st, c: '#1d1c18' }, 3); K.box(4, -6, 15, 6, { ...st, c: '#1d1c18' }, 3);
    if (o.arm1) K.bar(L(-9, -72, ...o.arm1), 8.5, { ...st, c: mixc(coat, '#000000', 0.22) });
    K.bar(L(0, -46, 0, -70), 27, { ...st, c: coat, z: 0.74, base: 0.35 }); K.box(-13.5, -56, 27, 5, { ...st, c: '#f6f0d4', z: 0.72, g: 0.8 }); K.box(-13.5, -44, 27, 4, { ...st, c: mixc(coat, '#000000', 0.3) });
    if (o.arm2) { K.bar(L(8, -72, ...o.arm2), 8.5, { ...st, c: coat, z: 0.82 }); K.ball(o.arm2.at(-2), o.arm2.at(-1), 4, { ...st, c: '#caa23a', z: 0.85 }); }
    K.ball(0, -89, 9, { ...st, c: o.skin || C.skin }); const hat = o.hat || '#f3efe0';
    const p = new Path2D(); p.arc(0, -91, 10.4, Math.PI, 0); p.closePath(); K.f(p, { ...st, c: hat, z: 0.85, g: 0.7 }); K.box(-11, -92, 25, 3, { ...st, c: mixc(hat, '#000000', 0.18), z: 0.8 }, 1.5);
    K.restore();
  }
  function back(K, x, y, h, coat, hat, o = {}) { // somebody seen from behind, looking up
    const u = h / 100; K.save().move(x, y, 0, u); const st = { z: 0.5, o: o.o ?? 0.35 };
    K.bar(L(-7, -40, -7, -4), 12, { ...st, c: '#23262b' }); K.bar(L(7, -40, 7, -4), 12, { ...st, c: '#23262b' });
    const b = D('M-20 -34C-22 -66 -16 -78 0 -78C16 -78 22 -66 20 -34Z'); K.f(b, { ...st, c: coat, z: [-20, 0, 20, 0, 0.3, 0.6, 0.66, 0.6, 0.3] });
    if (o.up) { K.bar(L(-14, -68, -24, -88, -20, -108), 8, { ...st, c: coat }); K.bar(L(14, -68, 23, -90, 18, -110), 8, { ...st, c: coat }); }
    K.box(-11, -80, 22, 8, { ...st, c: mixc(coat, '#ffffff', 0.35) }, 4); K.ball(0, -90, 10.5, { ...st, c: hat }); if (o.bob) K.ball(0, -102, 4, { ...st, c: '#f4ead0' });
    K.restore();
  }
  function pigeon(K, x, y, d = 1, k = 1) { K.save().move(x, y, 0, k * d, k); const c = '#b9c0c4'; K.k(L(-2, 0, -2, -5), 1.5, { c: '#c8583a', z: 0.5 }); K.k(L(3, 0, 3, -5), 1.5, { c: '#c8583a', z: 0.5 }); K.f(D('M-16 -5C-8 -4 4 -3 9 -10C12 -16 10 -20 6 -20C2 -20 0 -16 -4 -13C-9 -10 -14 -8 -20 -8Z'), { c, z: 0.6, o: 0.4 }); K.f(D('M-16 -6C-8 -6 0 -7 4 -12C-2 -14 -10 -10 -16 -6Z'), { c: '#7f8990', z: 0.7, o: 0.4 }); K.ball(7, -19, 4.2, { c: '#5a7a74', z: 0.75, o: 0.4 }); K.f(G(10, -19, 15, -17.5, 10, -17), { c: '#d9b25a', z: 0.6 }); K.restore(); }

  /* ---------- wall materials ---------- */
  function makeBrick(s, ms, phone, shrink = 1) {
    const bw = (phone ? 46 : 58), bh = (phone ? 17 : 21), W = bw * 8, H = bh * 8, K = new Kit(W, H, s, ms), r = rng(7);
    K.box(0, 0, W, H, { c: C.mortar, z: 0.2 });
    for (let j = 0; j < 8; j++) for (let i = -1; i < 9; i++) {
      const x = i * bw + (j % 2 ? bw / 2 : 0), y = j * bh; if (x >= W || x + bw <= 0) continue; const seed = rng(((i + 8) % 8) * 31 + j * 977 + (j % 2)); seed();
      const t = seed(), c = t > 0.93 ? '#aba682' : t < 0.12 ? '#6b7258' : mixc('#7d8463', '#979b76', seed()), z = 0.42 + seed() * 0.07;
      K.box(x + 1.4, y + 1.4, bw - 2.8, bh - 2.8, { c: mixc(c, '#000000', 0.18), z: z - 0.1, g: 0.15 }, 2.5); K.box(x + 2.5, y + 2.4, bw - 5, bh - 4.8, { c, z, g: 0.34 }, 2);
      if (seed() > 0.6) K.box(x + 6 + seed() * 20, y + 5 + seed() * 5, 8 + seed() * 16, 2.5, { c: mixc(c, '#ffffff', 0.12), z: z + 0.012, g: 0.5 }, 1);
      if (seed() > 0.86) K.f(O(x + bw * seed(), y + bh * 0.9, 4, 2.4), { c: C.mortar, z: 0.26 });
    }
    const sets = K.cv.map((cv, i) => { const ctx = [K.a, K.hh, K.m][i]; const p = ctx.createPattern(cv, 'repeat'); const k = i === 2 ? ms : s; p.setTransform(new DOMMatrix([shrink / k, 0, 0, shrink / k, 0, 0])); return p; });
    return sets;
  }

  const snowcap = (K, x, y, w, h, seed = 1, st = {}) => { const r = rng(seed), p = new Path2D(); p.moveTo(x, y); const n = Math.max(3, Math.round(w / 34)); let px = x, py = y - h * 0.5; p.lineTo(x, py); for (let i = 1; i <= n; i++) { const nx = x + w * i / n, ny = y - h * (i === n ? 0.35 : 0.55 + r() * 0.5); p.quadraticCurveTo((px + nx) / 2, Math.min(py, ny) - h * 0.2, nx, ny); px = nx; py = ny; } p.lineTo(x + w, y); p.closePath(); K.f(p, { c: C.snowD, z: 0.5, o: 0.1, ...st }); K.save().move(0, -1.5); K.f(p, { c: C.snow, z: [0, y - h, 0, y, 0.55, 0.8, 0.6], o: 0.1, ...st }); K.restore(); };
  function gooseneck(K, x, y, reach = 34, drop = 26) { // lamp arm over a sign, bulb looking down
    K.bar(D(`M${x} ${y + 2}V${y - reach}C${x} ${y - reach - 20} ${x + 22} ${y - reach - 20} ${x + 22} ${y - reach - 2}`), 5, { c: C.iron, z: 0.75, o: 0.15, g: 0.5 }); K.slab(x - 7, y - 6, 14, 12, { c: C.ironD, z: 0.6, o: 0.2 }, 3, 2);
    const lx = x + 22, ly = y - reach; K.f(D(`M${lx - 17} ${ly + 13}C${lx - 15} ${ly + 1} ${lx - 6} ${ly - 4} ${lx} ${ly - 4}C${lx + 6} ${ly - 4} ${lx + 15} ${ly + 1} ${lx + 17} ${ly + 13}Z`), { c: C.steel, z: [lx - 17, 0, lx + 17, 0, 0.4, 0.85, 0.9, 0.85, 0.4], o: 0.6, g: 0.7 });
    K.f(O(lx, ly + 14.5, 9.5, 4.2), { c: '#ffdca0', z: 0.7, e: 1 });
  }
  function bolt(K, x, y, r = 4) { K.ball(x, y, r, { c: '#c4bda3', z: 0.72, base: 0.5, g: 0.9 }); K.k(L(x - r * 0.5, y - r * 0.3, x + r * 0.5, y + r * 0.3), 1, { c: '#3a382e', z: 0.5 }); }

  const SIGNS = {
    enamel(K, r, o) { const { x, y, w, h } = r, n = o.lamps; for (let i = 0; i < n; i++) gooseneck(K, x + w * (i + 0.5) / n - 11, y, o.phone ? 24 : 32);
      for (const bx of [x + 26, x + w - 26]) K.box(bx - 5, y - 9, 10, h + 18, { c: C.ironD, z: 0.35, o: 0.1 });
      K.slab(x - 5, y - 5, w + 10, h + 10, { c: mixc(o.rim, '#000000', 0.25), z: 0.66, o: 0.012, g: 0.5, q: 0.14 }, 9, 4); K.slab(x, y, w, h, { c: o.face, z: 0.74, base: 0.66, o: 0.012, g: 0.55, q: 1 }, 6, 3);
      const p = R(x + 8, y + 8, w - 16, h - 16, 4); K.k(p, 2.5, { c: o.rim, z: 0.75, o: 0.012, g: 0.6, q: 0.75 });
      const q = rng(Math.round(w * 7 + h)); for (const [cx, cy] of [[x + 17, y + 17], [x + w - 17, y + 17], [x + 17, y + h - 17], [x + w - 17, y + h - 17]]) { if (q() > 0.45) { const k = 5 + q() * 7; K.f(D(`M${cx - k} ${cy}C${cx - k} ${cy - k} ${cx + k * 0.6} ${cy - k * 1.1} ${cx + k} ${cy - 2}C${cx + k * 1.2} ${cy + k} ${cx - k * 0.4} ${cy + k * 1.2} ${cx - k} ${cy}Z`), { c: '#5b3120', z: 0.66, o: 0.01 }); } bolt(K, cx, cy); } },
    tin(K, r, o) { const { x, y, w, h } = r; K.slab(x - 3, y - 3, w + 6, h + 6, { c: '#4a4f3e', z: 0.58, o: 0.01, g: 0.5, q: 0.14 }, 7, 4); K.slab(x + 2, y + 2, w - 4, h - 4, { c: o.face, z: 0.5, base: 0.58, o: 0.01, g: 0.25, q: 1 }, 5, 3); for (const [cx, cy] of [[x + 12, y + 12], [x + w - 12, y + 12], [x + 12, y + h - 12], [x + w - 12, y + h - 12]]) bolt(K, cx, cy, 3); },
    tag(K, r) { K.slab(r.x, r.y, r.w, r.h, { c: '#e6ead8', z: 0.55, o: 0.01, q: 1 }, 3, 2); },
    plate(K, r, o) { const { x, y, w, h } = r; gooseneck(K, x + w / 2 - 11, y, 24); K.slab(x - 4, y - 4, w + 8, h + 8, { c: '#e9eaf0', z: 0.72, o: 0.012, g: 0.8, q: 0.14 }, 14, 4); K.slab(x + 2, y + 2, w - 4, h - 4, { c: o.face, z: 0.86, base: 0.72, o: 0.012, g: 0.7, q: 1 }, 11, 7); K.k(R(x + 9, y + 9, w - 18, h - 18, 8), 2, { c: '#dfe3f0', z: 0.87, q: 0.9, o: 0.01 }); bolt(K, x + 20, y + h / 2); bolt(K, x + w - 20, y + h / 2); },
    plaster(K, r, o) { const { x, y, w, h } = r, q = rng(Math.round(h * 3 + w)), edge = (k) => { const p = new Path2D(), pts = []; const side = (x0, y0, x1, y1) => { const n = Math.round(Math.hypot(x1 - x0, y1 - y0) / 26); for (let i = 0; i < n; i++) { const t = i / n, j = (q() - 0.5) * 11; pts.push([mix(x0, x1, t) + (y0 !== y1 ? j : 0), mix(y0, y1, t) + (y0 === y1 ? j : 0)]); } }; side(x - k, y - k, x + w + k, y - k); side(x + w + k, y - k, x + w + k, y + h + k); side(x + w + k, y + h + k, x - k, y + h + k); side(x - k, y + h + k, x - k, y - k); pts.forEach((t, i) => i ? p.lineTo(t[0], t[1]) : p.moveTo(t[0], t[1])); p.closePath(); return p; };
      K.f(edge(9), { c: '#8d9698', z: 0.5, q: 0.14 }); K.f(edge(4), { c: '#b9c0c0', z: 0.56, q: 0.14 }); K.f(edge(0), { c: o.face, z: 0.6, q: 1 }); snowcap(K, x - 4, y + 1, w + 8, o.phone ? 11 : 15, Math.round(w + h), { z: 0.7 }); },
    paper(K, r, o) { const { x, y, w, h } = r, q = rng(5); const sheets = [['#b8a27a', -18, 14, -0.012], ['#8fa39a', 14, -14, 0.014], ['#c9b48c', 12, 20, -0.008], ['#d6d2c0', -9, -8, 0.006]]; for (const [c, dx, dy, a] of sheets) { K.save().move(x + w / 2 + dx, y + h / 2 + dy, a); const p = new Path2D(); const n = 24; p.moveTo(-w / 2, -h / 2); for (let i = 1; i <= n; i++) p.lineTo(-w / 2 + w * i / n, -h / 2 + (q() - 0.5) * 5); for (let i = 1; i <= n; i++) p.lineTo(w / 2 + (q() - 0.5) * 7, -h / 2 + h * i / n); for (let i = 1; i <= n; i++) p.lineTo(w / 2 - w * i / n, h / 2 + (q() - 0.5) * 7); p.closePath(); K.f(p, { c: mixc(c, '#000000', 0.25), z: 0.44, q: 0.14 }); K.move(-1, -1); K.f(p, { c, z: 0.49, q: 0.14 }); K.restore(); }
      K.slab(x, y, w, h, { c: o.face, z: 0.56, base: 0.5, q: 1 }, 2, 2); K.f(G(x + w - 46, y, x + w, y, x + w, y + 40), { c: '#a89873', z: 0.5 }); K.f(G(x + w - 46, y, x + w, y + 40, x + w - 40, y + 30), { c: '#cfc19a', z: 0.75 }); for (const cx of [x + 22, x + w * 0.5]) { K.box(cx - 11, y + 9, 22, 4, { c: '#9ba0a0', z: 0.72, g: 0.9 }, 2); } const n = o.lamps; for (let i = 0; i < n; i++) gooseneck(K, x + w * (i + 0.5) / n - 11, y - 14, 30); },
    neon(K, r, o) { const { x, y, w, h } = r; K.slab(x - 6, y - 6, w + 12, h + 12, { c: '#55584a', z: 0.66, o: 0.01, g: 0.6, q: 0.14 }, 16, 4); K.slab(x + 4, y + 4, w - 8, h - 8, { c: o.face, z: 0.46, base: 0.64, o: 0.004, g: 0.3, q: 1 }, 11, 5); const p = R(x + 3, y + 3, w - 6, h - 6, 12); if (o.tube) K.neon(p, NEON[o.tube], 5, 0.4, 0.14); else K.k(p, 4, { c: '#8f948c', z: 0.7, g: 0.9 }); },
  };

  window.LightPaint = { Kit, R, O, L, G, D, C, NEON, TAU, rng, clamp, mix, mixc, by, canvas, FACE, DIG, BULBS, digit, person, back, pigeon, makeBrick, snowcap, gooseneck, bolt, SIGNS };
})();
