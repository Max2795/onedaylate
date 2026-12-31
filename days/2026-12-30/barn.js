/* barn.js: the shed at dusk. A painted canvas for the building, the flowers in the middle,
   and a thin moving layer on top: rain at the door, drips, the swinging lamp. */
(() => {
  'use strict';
  if (!window.Bloom) return;
  const { Bed, Painter, plant, KIND: K, hex, mix, seeded, sprite } = window.Bloom, S = window.Snail, TAU = Math.PI * 2;
  const hero = document.getElementById('top'), back = document.getElementById('barn-back'), mid = document.getElementById('barn-flowers'), front = document.getElementById('barn-air');
  const rgb = (c, a = 1) => `rgba(${c.map((v) => Math.round(Math.max(0, Math.min(1, v)) * 255)).join(',')},${a})`;
  const NIGHT = hex('#1b1236'), WALL = hex('#37286a'), HAZE = hex('#a29be0'), GLOW = hex('#e6e4ff'), WARM = hex('#ffc877');
  const B = { half: 9, wall: 6.2, ridge: 10.2, eye: 2.1, end: 36 };
  let V, bed, paint, fr, lamp = { a: 0, v: 0 }, drops = [], rings = [], n0 = 0;

  function layout(w, h) {
    const wide = w >= 900 || (w > h * 1.3), dpr = Math.min(2, window.devicePixelRatio || 1); let s, x, ground;
    if (wide) { s = Math.min((w * 0.63) / 1000, (h * 0.86) / (S.ground - S.top)); ground = h * 0.945; x = Math.min(w - 1000 * s - w * 0.012, w * 0.5 + 420 - 1000 * s * 0.42); if (w > 1500) x = Math.min(w - 1000 * s - 40, w / 2 - 130); }
    else { /* the words come first: the float takes the room that is left under them */
      const y0 = hero.getBoundingClientRect().top, end = (q) => { const e = hero.querySelector(q), b = e && e.getBoundingClientRect(); return b && b.height ? b.bottom - y0 : 0; }, gust = end('.gust'); ground = h - (gust ? 88 : 40); const top = Math.max(end('.shed__lead'), end('.shed .acts'), h * 0.3) + 10;
      s = Math.max(0.24, Math.min((w * 0.95) / 1000, (ground - top) / (S.ground - S.top))); x = (w - 1000 * s) / 2; }
    V = { w, h, dpr, wide, s, map: { x, y: ground - S.ground * s, s }, ground, vx: wide ? x - 0.02 * w : w * 0.16, vy: wide ? h * 0.47 : ground - 330 * s, f: Math.max(h * 0.92, w * 0.5) }; V.lamp = wide ? [x + 455 * s, -h * 0.02, 0.2 * h] : [x + 530 * s, V.map.y - 94 * s, 0.2 * h]; V.lampLen = wide ? h * 0.15 : 74 * s;
  }
  const P = (X, Y, Z) => [V.vx + V.f * X / Z, V.vy - V.f * (Y - B.eye) / Z];
  const quad = (g, a, b, c, d, fill) => { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.lineTo(...d); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } };
  const fog = (Z) => Math.pow(Math.min(1, Math.max(0, (Z - 5) / 34)), 0.8);

  function paintBarn(g) {
    const { w, h } = V, R = seeded(30), F = V.f; g.fillStyle = rgb(NIGHT); g.fillRect(0, 0, w, h);
    const bays = []; for (let z = B.end; z > 2.4; z -= 3.75) bays.push([Math.max(2.4, z - 3.75), z]);
    /* the end wall and the open door */
    const [dl, dt] = P(-5.4, 5.6, B.end), [dr, db] = P(5.4, 0, B.end), [el, er] = [P(-B.half, 0, B.end)[0], P(B.half, 0, B.end)[0]];
    g.beginPath(); g.moveTo(...P(-B.half, 0, B.end)); g.lineTo(...P(-B.half, B.wall, B.end)); g.lineTo(...P(0, B.ridge, B.end)); g.lineTo(...P(B.half, B.wall, B.end)); g.lineTo(...P(B.half, 0, B.end)); g.closePath(); g.fillStyle = rgb(mix(WALL, HAZE, 0.42)); g.fill();
    let gr = g.createLinearGradient(0, dt, 0, db); gr.addColorStop(0, '#b9b6f0'); gr.addColorStop(0.55, '#e9e4ff'); gr.addColorStop(0.75, '#ffe7c9'); gr.addColorStop(1, '#8f86c4'); g.fillStyle = gr; g.fillRect(dl, dt, dr - dl, db - dt);
    const dw = dr - dl, dh = db - dt; g.save(); g.beginPath(); g.rect(dl, dt, dw, dh); g.clip();
    g.fillStyle = '#9088c9'; g.beginPath(); g.moveTo(dl, dt + dh * 0.62); for (let i = 0; i <= 20; i++) g.lineTo(dl + dw * i / 20, dt + dh * (0.56 - 0.09 * Math.sin(i * 0.7) - 0.05 * Math.sin(i * 1.9))); g.lineTo(dr, db); g.lineTo(dl, db); g.fill(); g.fillStyle = '#6d63a6'; g.fillRect(dl, dt + dh * 0.7, dw, dh * 0.08); g.fillStyle = '#7b73b0'; g.fillRect(dl, dt + dh * 0.78, dw, dh * 0.3);
    for (const [px, ph] of [[0.16, 0.62], [0.3, 0.44], [0.78, 0.58], [0.9, 0.42]]) { const x = dl + dw * px, y0 = dt + dh * 0.76, y = y0 - dh * ph; g.strokeStyle = '#4b4182'; g.lineWidth = Math.max(1, dw * 0.011); g.beginPath(); g.moveTo(x, y0); g.quadraticCurveTo(x + dw * 0.012, y + dh * 0.2, x, y); g.stroke(); for (let k = 0; k < 9; k++) { const a = -Math.PI + k / 8 * Math.PI, l = dh * 0.15; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * 0.7, y + Math.sin(a) * l * 0.7 - l * 0.12, x + Math.cos(a) * l, y + Math.sin(a) * l * 0.5 + l * 0.32); g.stroke(); } }
    for (const px of [0.45, 0.6]) { const x = dl + dw * px, y = dt + dh * 0.68; const q = g.createRadialGradient(x, y, 0, x, y, dh * 0.14); q.addColorStop(0, '#fff3cf'); q.addColorStop(1, 'rgba(255,214,140,0)'); g.fillStyle = q; g.fillRect(x - 40, y - 40, 80, 80); } g.restore();
    /* roof, walls, bay by bay, from the door towards us */
    for (const [z0, z1] of bays) {
      const f = fog((z0 + z1) / 2), odd = Math.round(z0 / 3.75) % 2 === 0;
      for (const s of [-1, 1]) {
        const a = P(0, B.ridge, z1), b = P(s * B.half, B.wall, z1), c = P(s * B.half, B.wall, z0), d = P(0, B.ridge, z0);
        const rg = g.createLinearGradient(a[0], a[1], b[0], b[1]); rg.addColorStop(0, rgb(mix(hex('#2a1d55'), HAZE, f * 0.75))); rg.addColorStop(1, rgb(mix(hex('#21164a'), HAZE, f * 0.55))); quad(g, a, b, c, d, rg);
        for (let k = 1; k < 9; k++) { const z = z0 + (z1 - z0) * k / 9; g.beginPath(); g.moveTo(...P(0, B.ridge, z)); g.lineTo(...P(s * B.half, B.wall, z)); g.strokeStyle = rgb(k % 2 ? NIGHT : HAZE, 0.09 + 0.07 * (1 - f)); g.lineWidth = Math.max(0.5, F * 0.02 / z); g.stroke(); }
        if (odd) { const q = (t, z) => P(s * B.half * t, B.ridge + (B.wall - B.ridge) * t, z), z2 = z0 + 0.5, z3 = z1 - 0.5; const e0 = q(0.3, z3), e1 = q(0.72, z0); const sg = g.createLinearGradient(e0[0], e0[1], e1[0], e1[1]); sg.addColorStop(0, rgb(mix(hex('#8f88d8'), GLOW, f * 0.7), 0.95)); sg.addColorStop(1, rgb(mix(hex('#6a60b8'), GLOW, f * 0.6), 0.9)); quad(g, q(0.3, z3), q(0.72, z3), q(0.72, z2), q(0.3, z2), sg); g.strokeStyle = rgb(NIGHT, 0.5); g.lineWidth = Math.max(0.6, F * 0.03 / z0); for (const t of [0.44, 0.58]) { g.beginPath(); g.moveTo(...q(t, z3)); g.lineTo(...q(t, z2)); g.stroke(); } for (let i = 0; i < 26; i++) { const t = 0.32 + R() * 0.38, z = z2 + R() * (z3 - z2), p = q(t, z), p2 = q(t + 0.05 + R() * 0.06, z); g.beginPath(); g.moveTo(...p); g.lineTo(...p2); g.strokeStyle = rgb(GLOW, 0.35); g.lineWidth = Math.max(0.5, F * 0.012 / z); g.stroke(); } }
        /* wall */
        const wa = P(s * B.half, B.wall, z1), wb = P(s * B.half, 0, z1), wc = P(s * B.half, 0, z0), wd = P(s * B.half, B.wall, z0); const wg = g.createLinearGradient(wd[0], 0, wa[0], 0); wg.addColorStop(0, rgb(mix(hex('#2c1f59'), HAZE, fog(z0) * 0.6))); wg.addColorStop(1, rgb(mix(hex('#2c1f59'), HAZE, fog(z1) * 0.6))); quad(g, wa, wb, wc, wd, wg);
        for (let k = 1; k < 16; k++) { const z = z0 + (z1 - z0) * k / 16; g.beginPath(); g.moveTo(...P(s * B.half, B.wall, z)); g.lineTo(...P(s * B.half, 0, z)); g.strokeStyle = rgb(k % 2 ? NIGHT : hex('#8d82d0'), 0.16); g.lineWidth = Math.max(0.5, F * 0.03 / z); g.stroke(); }
        const y0 = 3.5, y1 = 5.3, zz = [z0 + 0.7, z1 - 0.7]; if (zz[1] > zz[0]) { quad(g, P(s * B.half, y1, zz[1]), P(s * B.half, y0, zz[1]), P(s * B.half, y0, zz[0]), P(s * B.half, y1, zz[0]), rgb(mix(hex('#5b50a6'), GLOW, 0.18 + f * 0.6))); g.strokeStyle = rgb(mix(NIGHT, HAZE, f * 0.5)); g.lineWidth = Math.max(1, F * 0.06 / z0); g.stroke(); g.lineWidth = Math.max(0.7, F * 0.035 / z0); for (let k = 1; k < 4; k++) { const z = zz[0] + (zz[1] - zz[0]) * k / 4; g.beginPath(); g.moveTo(...P(s * B.half, y1, z)); g.lineTo(...P(s * B.half, y0, z)); g.stroke(); } g.beginPath(); g.moveTo(...P(s * B.half, 4.4, zz[0])); g.lineTo(...P(s * B.half, 4.4, zz[1])); g.stroke(); }
      }
      /* floor of this bay */
      const f0 = P(-B.half, 0, z1), f1 = P(B.half, 0, z1), f2 = P(B.half, 0, z0), f3 = P(-B.half, 0, z0); const fg = g.createLinearGradient(0, f0[1], 0, f3[1]); fg.addColorStop(0, rgb(mix(hex('#3a2d6d'), HAZE, fog(z1) * 0.75))); fg.addColorStop(1, rgb(mix(hex('#3a2d6d'), HAZE, fog(z0) * 0.75))); quad(g, f0, f1, [f2[0], f2[1] + 1], [f3[0], f3[1] + 1], fg);
    }
    /* light from the door lying on the wet floor */
    g.save(); g.globalCompositeOperation = 'screen'; const [cx, cy] = P(0, 0, B.end); let q = g.createLinearGradient(0, cy, 0, h); q.addColorStop(0, 'rgba(226,220,255,.75)'); q.addColorStop(0.35, 'rgba(170,158,235,.34)'); q.addColorStop(1, 'rgba(120,104,200,.06)'); for (let i = 0; i < 120; i++) { const t = Math.pow(i / 120, 1.7), y = cy + (h - cy) * t, wd = dw * 0.62 * (1 + t * 2.1) * (0.8 + R() * 0.4), ox = cx + (R() - 0.5) * 16 * t, a = (0.5 + R() * 0.5) * (0.62 * Math.pow(1 - t, 1.6) + 0.06); q = g.createLinearGradient(ox - wd, 0, ox + wd, 0); q.addColorStop(0, 'rgba(180,168,245,0)'); q.addColorStop(0.35, `rgba(214,206,255,${a})`); q.addColorStop(0.65, `rgba(214,206,255,${a})`); q.addColorStop(1, 'rgba(180,168,245,0)'); g.fillStyle = q; g.fillRect(ox - wd, y, wd * 2, (h - cy) / 120 * (0.6 + t * 1.8)); } g.globalAlpha = 1;
    for (let i = 0; i < 26; i++) { const z = 4 + R() * 24, x = (R() - 0.5) * 14, p = P(x, 0, z), rx = F * (0.5 + R() * 1.1) / z; q = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], rx); q.addColorStop(0, 'rgba(190,180,250,.22)'); q.addColorStop(0.8, 'rgba(150,140,220,.12)'); q.addColorStop(1, 'rgba(150,140,220,0)'); g.fillStyle = q; g.beginPath(); g.ellipse(p[0], p[1], rx, rx * 0.17, 0, 0, TAU); g.fill(); } g.restore();
    /* painted bay lines */
    g.strokeStyle = 'rgba(255,214,120,.5)'; for (const x of [-3.1, 3.1]) { const a = P(x - 0.06, 0, B.end), b = P(x - 0.06, 0, 2.6), c = P(x + 0.1, 0, 2.6), d = P(x + 0.1, 0, B.end); quad(g, a, b, c, d, 'rgba(255,205,110,.36)'); }
    /* other floats, waiting under plastic: each is built from slices, far to near, so it reads as a solid */
    const T = [['#ffb52e', '#e8506a', '#fff0d0'], ['#8fc23f', '#ffe06a', '#ff8a3a'], ['#f3eaff', '#a45bd6', '#ffb52e'], ['#ff7f3a', '#fff0c8', '#8fc23f'], ['#ff9fb4', '#fff3dc', '#7a4be0']]; let ti = 0;
    for (const [s, a, b, hgt, wob] of [[-1, 27, 33, 4.6, 5], [1, 27, 33, 4.2, 7], [-1, 18.5, 25, 5, 8], [1, 19, 25, 4.4, 5], [-1, 10.6, 16.6, 4.3, 6]]) {
      const cols = T[ti++ % 5], c = s * 6.1, hw = 1.75, N = Math.round(26 + 300 / a), prof = (t) => 1.25 + (hgt - 1.25) * Math.pow(Math.sin(Math.PI * Math.min(1, 0.05 + t * 0.93)), 0.6) * (0.72 + 0.28 * Math.sin(t * wob + ti));
      for (let i = N; i >= 0; i--) { const t = i / N, z = a + (b - a) * t, f = fog(z), top = prof(t), line = []; for (let k = 0; k <= 16; k++) { const u = -Math.cos(k / 16 * Math.PI), y = 1.2 + (top - 1.2) * Math.pow(Math.sin(k / 16 * Math.PI), 0.75); line.push(P(c + u * hw, y, z)); }
        g.beginPath(); g.moveTo(...P(c - hw, 0.12, z)); line.forEach((p) => g.lineTo(...p)); g.lineTo(...P(c + hw, 0.12, z)); g.closePath(); const col = mix(hex(cols[Math.floor(t * wob * 1.2 + Math.sin(t * 7)) % 3 < 0 ? 0 : Math.floor(t * wob * 1.2) % 3]), hex('#5d4fa0'), 0.34); const p0 = P(c, top, z), p1 = P(c, 0.1, z), q = g.createLinearGradient(0, p0[1], 0, p1[1]); q.addColorStop(0, rgb(mix(mix(col, [1, 0.96, 0.9], 0.28), HAZE, f * 0.5))); q.addColorStop(0.55, rgb(mix(mix(col, NIGHT, 0.3), HAZE, f * 0.5))); q.addColorStop(1, rgb(mix(hex('#2b1d57'), HAZE, f * 0.45))); g.fillStyle = q; g.fill();
        if (i % 3 === 0) { g.beginPath(); line.forEach((p, k) => g[k ? 'lineTo' : 'moveTo'](...p)); g.strokeStyle = `rgba(245,240,255,${0.1 + R() * 0.32})`; g.lineWidth = Math.max(0.6, F * 0.022 / z); g.stroke(); } }
      for (let i = 0; i < 20; i++) { const u = -0.95 + R() * 1.9, p = P(c + u * hw, 1.2 + (prof(0) - 1.2) * Math.pow(1 - u * u, 0.4), a), e2 = P(c + u * hw * 1.06, 0.05, a - 0.1); g.strokeStyle = `rgba(245,240,255,${0.12 + R() * 0.4})`; g.lineWidth = F * (0.012 + R() * 0.05) / a; g.beginPath(); g.moveTo(...p); g.quadraticCurveTo(p[0] + (R() - 0.5) * 14, (p[1] + e2[1]) / 2, ...e2); g.stroke(); }
    }
    /* trusses, near ones last */
    for (const [z0] of bays) { const f = fog(z0), col = mix(hex('#140c2c'), HAZE, f * 0.6), lw = Math.max(1, F * 0.17 / z0); if (z0 < 3) continue;
      const beam = (pts, k = 1) => { g.lineCap = 'butt'; g.strokeStyle = rgb(col); g.lineWidth = lw * k; g.beginPath(); pts.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...P(...p, z0))); g.stroke(); g.strokeStyle = rgb(mix(HAZE, WARM, 0.35), 0.35 * (1 - f * 0.5)); g.lineWidth = Math.max(0.5, lw * 0.13 * k); g.save(); g.translate(0, lw * 0.42 * k); g.beginPath(); pts.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...P(...p, z0))); g.stroke(); g.restore(); };
      beam([[-B.half, 0], [-B.half, B.wall], [0, B.ridge], [B.half, B.wall], [B.half, 0]], 1.2); beam([[-B.half, B.wall], [B.half, B.wall]]); beam([[0, B.ridge], [0, B.wall]], 0.7); for (const s of [-1, 1]) { beam([[0, B.wall], [s * 4.5, 8.2]], 0.6); beam([[s * 4.5, 8.2], [s * 4.5, B.wall]], 0.6); beam([[s * 4.5, B.wall], [s * 6.7, 7.2]], 0.5); } }
    /* hanging lamps down the shed */
    for (const z of [31, 24, 17.5, 12]) for (const x of [-3.1, 3.1]) { const a = P(x, B.wall, z), b = P(x, 5.1, z), r = F * 0.34 / z; g.strokeStyle = rgb(NIGHT); g.lineWidth = Math.max(0.7, F * 0.02 / z); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); g.save(); g.globalCompositeOperation = 'screen'; const q2 = g.createRadialGradient(b[0], b[1] + r * 0.4, 0, b[0], b[1] + r * 0.4, r * 5.5); q2.addColorStop(0, 'rgba(255,214,140,.85)'); q2.addColorStop(0.14, 'rgba(255,190,100,.34)'); q2.addColorStop(1, 'rgba(255,170,80,0)'); g.fillStyle = q2; g.fillRect(b[0] - r * 6, b[1] - r * 6, r * 12, r * 12); const p = P(x, 0, z), pr = F * 1.7 / z; const q3 = g.createRadialGradient(0, 0, 0, 0, 0, pr); q3.addColorStop(0, 'rgba(255,196,110,.42)'); q3.addColorStop(1, 'rgba(255,180,90,0)'); g.translate(p[0], p[1]); g.scale(1, 0.2); g.fillStyle = q3; g.fillRect(-pr, -pr, pr * 2, pr * 2); g.restore(); g.fillStyle = '#1a1033'; g.beginPath(); g.moveTo(b[0] - r, b[1] + r * 0.4); g.quadraticCurveTo(b[0] - r * 0.8, b[1] - r * 0.5, b[0], b[1] - r * 0.6); g.quadraticCurveTo(b[0] + r * 0.8, b[1] - r * 0.5, b[0] + r, b[1] + r * 0.4); g.closePath(); g.fill(); g.fillStyle = '#fff2cc'; g.beginPath(); g.ellipse(b[0], b[1] + r * 0.4, r * 0.82, r * 0.16, 0, 0, TAU); g.fill(); }
    /* bloom of light around the door */
    g.save(); g.globalCompositeOperation = 'screen'; q = g.createRadialGradient(V.vx, V.vy - 6, dw * 0.2, V.vx, V.vy, dw * 2.9); q.addColorStop(0, 'rgba(206,198,255,.55)'); q.addColorStop(0.35, 'rgba(150,138,230,.24)'); q.addColorStop(1, 'rgba(110,96,200,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h); g.restore();
    { const m = V.map, X = V.lamp[0]; g.save(); g.globalCompositeOperation = 'screen'; q = g.createRadialGradient(X + 60 * m.s, m.y + 250 * m.s, 20, X + 60 * m.s, m.y + 250 * m.s, 560 * m.s); q.addColorStop(0, 'rgba(255,176,110,.34)'); q.addColorStop(0.5, 'rgba(230,120,130,.14)'); q.addColorStop(1, 'rgba(200,100,160,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h); g.translate(m.x + 480 * m.s, V.ground + 10); g.scale(1, 0.16); q = g.createRadialGradient(0, 0, 0, 0, 0, 760 * m.s); q.addColorStop(0, 'rgba(255,190,110,.55)'); q.addColorStop(1, 'rgba(255,170,100,0)'); g.fillStyle = q; g.fillRect(-900 * m.s, -900 * m.s, 1800 * m.s, 1800 * m.s); g.restore();
      q = g.createRadialGradient(w * 0.55, h * 0.5, Math.min(w, h) * 0.45, w * 0.55, h * 0.5, Math.max(w, h) * 0.75); q.addColorStop(0, 'rgba(14,7,34,0)'); q.addColorStop(1, 'rgba(14,7,34,.62)'); g.fillStyle = q; g.fillRect(0, 0, w, h); }
    scaffold(g);
    /* a calm, darker patch where the words stand */
    if (V.wide) { q = g.createLinearGradient(0, 0, V.map.x + 60 * V.s, 0); q.addColorStop(0, 'rgba(26,16,54,.74)'); q.addColorStop(0.6, 'rgba(26,16,54,.5)'); q.addColorStop(1, 'rgba(26,16,54,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h); const rx = V.map.x * 0.56; g.save(); g.translate(V.map.x - rx * 1.02, h * 0.53); g.scale(1, (h * 0.3) / rx); q = g.createRadialGradient(0, 0, rx * 0.3, 0, 0, rx); q.addColorStop(0, 'rgba(26,16,54,.72)'); q.addColorStop(0.6, 'rgba(26,16,54,.5)'); q.addColorStop(1, 'rgba(26,16,54,0)'); g.fillStyle = q; g.fillRect(-rx, -rx, rx * 2, rx * 2); g.restore(); }
    else { q = g.createLinearGradient(0, 0, 0, V.map.y + 40 * V.s); q.addColorStop(0, 'rgba(26,16,54,.92)'); q.addColorStop(0.75, 'rgba(26,16,54,.8)'); q.addColorStop(1, 'rgba(26,16,54,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h); }
    /* shadow under our float, then its frame */
    const m = V.map; g.save(); g.translate(m.x + 500 * m.s, V.ground); g.scale(1, 0.09); q = g.createRadialGradient(0, 0, 60 * m.s, 0, 0, 560 * m.s); q.addColorStop(0, 'rgba(10,4,28,.92)'); q.addColorStop(0.75, 'rgba(10,4,28,.62)'); q.addColorStop(1, 'rgba(10,4,28,0)'); g.fillStyle = q; g.fillRect(-600 * m.s, -600 * m.s, 1200 * m.s, 1200 * m.s); g.restore();
    S.wire(g, m, Math.max(0.55, m.s * 1.15)); worker(g, m.x + 962 * m.s, m.y + 301 * m.s, 205 * m.s);
  }
  function scaffold(g) {
    const m = V.map, X = (x) => m.x + x * m.s, Y = (y) => m.y + y * m.s, tube = (x0, y0, x1, y1, r = 5) => { const a = Math.atan2(y1 - y0, x1 - x0), px = -Math.sin(a) * r * m.s, py = Math.cos(a) * r * m.s; const q = g.createLinearGradient(X(x0) - px, Y(y0) - py, X(x0) + px, Y(y0) + py); q.addColorStop(0, '#e9c48f'); q.addColorStop(0.3, '#8d7fb8'); q.addColorStop(1, '#2a1c50'); g.strokeStyle = q; g.lineWidth = Math.max(1.4, r * 1.6 * m.s); g.beginPath(); g.moveTo(X(x0), Y(y0)); g.lineTo(X(x1), Y(y1)); g.stroke(); };
    const plank = (x0, x1, y) => { g.fillStyle = '#1a1033'; g.fillRect(X(x0), Y(y + 13), (x1 - x0) * m.s, 7 * m.s); const q = g.createLinearGradient(0, Y(y), 0, Y(y + 14)); q.addColorStop(0, '#e2a868'); q.addColorStop(0.25, '#a8713f'); q.addColorStop(1, '#5c3a3a'); g.fillStyle = q; g.fillRect(X(x0), Y(y), (x1 - x0) * m.s, 14 * m.s); };
    const top = -40; for (const x of [420, 640, 870, 1010, 1180]) tube(x, top - 60, x, 660); for (const y of [40, 300]) { tube(410, y - 62, 1500, y - 62, 4); plank(404, 1500, y); } if (!V.wide) tube(410, -96, 1500, -96, 5); tube(640, 300, 870, 40, 4); tube(870, 300, 1010, 40, 4); tube(410, 560, 1500, 560, 4);
    for (const [x, y, c] of [[660, 40, '#ffb01f'], [712, 40, '#e9dcff'], [800, 40, '#f0641e']]) bucket(g, X(x), Y(y), 34 * m.s, c, 3);
  }
  /* the people doing the work, seen from behind or from the side, no faces */
  function worker(g, x, y, H, flip) { /* stands at x, y; reaches to the left with a flower */
    g.save(); g.translate(x, y); g.scale(flip ? -H : H, H); g.lineCap = 'round'; g.lineJoin = 'round';
    const limb = (pts, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); pts.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.stroke(); };
    limb([[0.05, -0.5], [0.09, -0.27], [0.1, -0.03]], 0.1, '#2c3f78'); limb([[-0.02, -0.5], [-0.05, -0.27], [-0.03, -0.03]], 0.105, '#3c55a0'); limb([[-0.03, -0.015], [-0.1, -0.012]], 0.05, '#e8a13a'); limb([[0.1, -0.015], [0.03, -0.012]], 0.05, '#a86d1f');
    let q = g.createLinearGradient(-0.12, 0, 0.13, 0); q.addColorStop(0, '#fff1d2'); q.addColorStop(0.4, '#e9d7c4'); q.addColorStop(1, '#8a76a4'); g.fillStyle = q; g.beginPath(); g.moveTo(-0.075, -0.8); g.quadraticCurveTo(0.02, -0.84, 0.1, -0.78); g.quadraticCurveTo(0.14, -0.6, 0.11, -0.45); g.lineTo(-0.085, -0.45); g.quadraticCurveTo(-0.1, -0.65, -0.075, -0.8); g.fill();
    g.fillStyle = '#4f9a34'; g.beginPath(); g.moveTo(-0.088, -0.62); g.lineTo(0.03, -0.62); g.lineTo(0.05, -0.38); g.lineTo(-0.1, -0.38); g.closePath(); g.fill();
    limb([[0.04, -0.76], [-0.05, -0.66], [-0.2, -0.76]], 0.06, '#c9b5ac'); limb([[-0.2, -0.76], [-0.25, -0.79]], 0.045, '#8d5a3c'); limb([[0.0, -0.78], [-0.13, -0.82], [-0.27, -0.95]], 0.064, '#fff0d6'); limb([[-0.27, -0.95], [-0.31, -0.985]], 0.045, '#a06a48');
    g.fillStyle = '#a06a48'; g.beginPath(); g.ellipse(-0.005, -0.895, 0.055, 0.068, 0, 0, TAU); g.fill(); g.fillStyle = '#2a1626'; g.beginPath(); g.ellipse(0.022, -0.915, 0.062, 0.066, 0.2, 0, TAU); g.fill(); g.beginPath(); g.arc(0.085, -0.95, 0.036, 0, TAU); g.fill(); limb([[-0.045, -0.945], [0.05, -0.965]], 0.022, '#f4650f'); g.drawImage(sprite('rose', '#ffc92e'), -0.385, -1.07, 0.13, 0.13); g.restore();
  }
  function watcher(g, x, y, H) { /* from behind, in a yellow raincoat, looking at the rain */
    g.save(); g.translate(x, y); g.scale(H, H); g.fillStyle = 'rgba(10,4,28,.5)'; g.beginPath(); g.ellipse(0.04, 0, 0.2, 0.03, 0, 0, TAU); g.fill(); g.lineCap = 'round';
    for (const [px, c] of [[-0.05, '#241a4d'], [0.055, '#2f2362']]) { g.strokeStyle = c; g.lineWidth = 0.085; g.beginPath(); g.moveTo(px, -0.36); g.lineTo(px * 1.1, -0.05); g.stroke(); g.fillStyle = '#5a2f8f'; g.beginPath(); g.roundRect(px * 1.1 - 0.052, -0.14, 0.104, 0.14, 0.03); g.fill(); }
    let q = g.createLinearGradient(-0.17, 0, 0.17, 0); q.addColorStop(0, '#b8742a'); q.addColorStop(0.35, '#eda22c'); q.addColorStop(0.8, '#ffd061'); q.addColorStop(1, '#fff0b8'); g.fillStyle = q; g.beginPath(); g.moveTo(-0.07, -0.83); g.quadraticCurveTo(0, -0.87, 0.07, -0.83); g.quadraticCurveTo(0.15, -0.8, 0.155, -0.66); g.quadraticCurveTo(0.17, -0.42, 0.175, -0.26); g.quadraticCurveTo(0, -0.21, -0.175, -0.26); g.quadraticCurveTo(-0.17, -0.42, -0.155, -0.66); g.quadraticCurveTo(-0.15, -0.8, -0.07, -0.83); g.fill();
    g.strokeStyle = 'rgba(120,60,10,.42)'; g.lineWidth = 0.009; for (const l of [[0, -0.82, 0.004, -0.235], [-0.1, -0.74, -0.112, -0.46], [0.1, -0.74, 0.112, -0.46]]) { g.beginPath(); g.moveTo(l[0], l[1]); g.lineTo(l[2], l[3]); g.stroke(); }
    q = g.createLinearGradient(-0.08, 0, 0.09, 0); q.addColorStop(0, '#c07c2c'); q.addColorStop(0.7, '#ffcb55'); q.addColorStop(1, '#fff0b8'); g.fillStyle = q; g.beginPath(); g.moveTo(-0.082, -0.82); g.quadraticCurveTo(-0.1, -1.01, 0, -1.015); g.quadraticCurveTo(0.1, -1.01, 0.082, -0.82); g.quadraticCurveTo(0, -0.79, -0.082, -0.82); g.fill();
    g.drawImage(sprite('rose', '#f4650f'), 0.13, -0.47, 0.09, 0.09); g.drawImage(sprite('daisy', '#fff7ea'), 0.17, -0.5, 0.085, 0.085); g.drawImage(sprite('leaf', '#4f9a34'), 0.15, -0.41, 0.07, 0.1); g.restore();
  }
  function bucket(g, x, y, r, color, seed, kinds = ['marigold', 'rose', 'carnation'], n = 26) {
    const R = seeded(seed * 97 + Math.round(x)); const H = r * 1.35; let q = g.createLinearGradient(x - r, 0, x + r, 0); q.addColorStop(0, '#4c4377'); q.addColorStop(0.3, '#cfc7ea'); q.addColorStop(0.45, '#8b82b4'); q.addColorStop(1, '#2b2050');
    g.fillStyle = 'rgba(10,4,28,.5)'; g.beginPath(); g.ellipse(x + r * 0.15, y, r * 1.15, r * 0.2, 0, 0, TAU); g.fill(); g.fillStyle = q; g.beginPath(); g.moveTo(x - r, y - H); g.lineTo(x - r * 0.74, y - r * 0.06); g.quadraticCurveTo(x, y + r * 0.13, x + r * 0.74, y - r * 0.06); g.lineTo(x + r, y - H); g.closePath(); g.fill(); g.strokeStyle = 'rgba(255,240,220,.5)'; g.lineWidth = Math.max(0.7, r * 0.05); g.beginPath(); g.moveTo(x - r * 0.9, y - H * 0.62); g.quadraticCurveTo(x, y - H * 0.52, x + r * 0.9, y - H * 0.62); g.stroke();
    for (let i = 0; i < 9; i++) { g.save(); g.translate(x + (R() - 0.5) * r * 2, y - H - r * 0.1); g.rotate((R() - 0.5) * 2.2); g.drawImage(sprite('leaf', '#3d8038'), -r * 0.4, -r * 0.8, r * 0.8, r * 0.95); g.restore(); }
    const cs = Array.isArray(color) ? color : [color]; for (let i = 0; i < n; i++) { const t = i / n, a = R() * TAU, rr = Math.sqrt(R()) * r * 1.12, fx = x + Math.cos(a) * rr, fy = y - H - r * 0.5 * (1 - (rr / r / 1.12) ** 2) + Math.sin(a) * r * 0.22 - r * 0.05 + t * r * 0.12, z = r * (0.62 + R() * 0.22); g.save(); g.translate(fx, fy); g.rotate(R() * 6); g.drawImage(sprite(kinds[i % kinds.length], cs[i % cs.length]), -z / 2, -z / 2, z, z); g.restore(); }
  }
  /* things in front of the float */
  function foreground(g) {
    const { w, h, wide, map: m } = V, k = wide ? h / 720 : Math.max(0.62, h / 1000);
    if (wide) watcher(g, m.x - 62 * m.s, V.ground - 6 * k, 146 * m.s);
    if (wide) { bucket(g, m.x - 14 * m.s, V.ground + 17 * k, 25 * k, '#fff3dc', 4, ['daisy', 'mum', 'lily']); bucket(g, m.x + 58 * m.s, V.ground + 26 * k, 31 * k, ['#ffa412', '#ffc92e'], 5); bucket(g, m.x + 905 * m.s, V.ground + 26 * k, 35 * k, ['#7a4be0', '#a07bf2'], 6, ['iris', 'statice', 'iris']); bucket(g, m.x + 980 * m.s, V.ground + 10 * k, 28 * k, ['#f4650f', '#c93a12'], 7, ['rose', 'carnation', 'gerbera']); }
    else { bucket(g, m.x + 25 * m.s, V.ground + 20 * k, 28 * k, ['#ffa412', '#ffc92e'], 5); bucket(g, m.x + 985 * m.s, V.ground + 20 * k, 27 * k, ['#7a4be0', '#a07bf2'], 6, ['iris', 'statice', 'iris']); bucket(g, m.x + 900 * m.s, V.ground + 34 * k, 19 * k, ['#f4650f', '#c93a12'], 7, ['rose', 'carnation', 'gerbera']); }
    const R = seeded(12), fl = [['petal', '#ffa412'], ['petal', '#fff3dc'], ['petal', '#7a4be0'], ['marigold', '#ffa412'], ['petal', '#f4650f'], ['leaf', '#4f9a34']]; for (let i = 0; i < (wide ? 90 : 46); i++) { const x = m.x + (R() * 1.12 - 0.1) * 1000 * m.s, y = V.ground + (4 + R() * (h - V.ground - 6)), z = (6 + R() * 8) * k, [t, c] = fl[Math.floor(R() * fl.length)]; g.save(); g.translate(x, y); g.scale(1, 0.55); g.rotate(R() * 6); g.globalAlpha = 0.92; g.drawImage(sprite(t, c), -z / 2, -z / 2, z, z); g.restore(); }
    if (!wide) { const q = g.createLinearGradient(0, V.ground - 6, 0, V.ground + 34); q.addColorStop(0, 'rgba(20,11,44,0)'); q.addColorStop(1, 'rgba(20,11,44,.86)'); g.fillStyle = q; g.fillRect(0, V.ground - 6, w, h); }
  }
  const sources = () => { const m = V.map, k = V.wide ? V.h / 720 : 0.8; return V.wide ? [[m.x - 14 * m.s, V.ground - 32 * k, 40], [m.x + 58 * m.s, V.ground - 28 * k, 50], [m.x + 905 * m.s, V.ground - 30 * k, 52], [m.x + 980 * m.s, V.ground - 34 * k, 40]] : [[m.x + 25 * m.s, V.ground - 20 * k, 36], [m.x + 985 * m.s, V.ground - 20 * k, 36], [m.x + 900 * m.s, V.ground - 4 * k, 30]]; };

  function drawLamp(g, ang) {
    const [lx, ly] = V.lamp, len = V.lampLen, r = V.wide ? V.h * 0.05 : 50 * V.s; g.save(); g.translate(lx, ly); g.rotate(ang);
    g.save(); g.globalCompositeOperation = 'screen'; const reach = V.wide ? V.h * 0.95 : 900 * V.s; let q = g.createRadialGradient(0, len + r * 0.4, 0, 0, len, reach); q.addColorStop(0, 'rgba(255,206,130,.32)'); q.addColorStop(0.3, 'rgba(255,186,100,.12)'); q.addColorStop(1, 'rgba(255,170,80,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(-r * 0.8, len + r * 0.3); g.lineTo(-reach * 0.9, len + reach); g.lineTo(reach * 0.9, len + reach); g.lineTo(r * 0.8, len + r * 0.3); g.closePath(); g.fill(); q = g.createRadialGradient(0, len + r * 0.35, 0, 0, len + r * 0.35, r * 3.4); q.addColorStop(0, 'rgba(255,240,200,.95)'); q.addColorStop(0.2, 'rgba(255,206,130,.42)'); q.addColorStop(1, 'rgba(255,190,100,0)'); g.fillStyle = q; g.fillRect(-r * 4, len - r * 4, r * 8, r * 8); g.restore();
    g.strokeStyle = '#0e0722'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, V.wide ? -20 : 0); g.lineTo(0, len - r * 0.7); g.stroke();
    q = g.createLinearGradient(-r, 0, r, 0); q.addColorStop(0, '#0f5a3c'); q.addColorStop(0.28, '#3fae7c'); q.addColorStop(0.45, '#1c7a53'); q.addColorStop(1, '#06281f'); g.fillStyle = q; g.beginPath(); g.moveTo(-r, len + r * 0.36); g.quadraticCurveTo(-r * 0.92, len - r * 0.34, -r * 0.24, len - r * 0.52); g.lineTo(-r * 0.2, len - r * 0.86); g.lineTo(r * 0.2, len - r * 0.86); g.lineTo(r * 0.24, len - r * 0.52); g.quadraticCurveTo(r * 0.92, len - r * 0.34, r, len + r * 0.36); g.closePath(); g.fill(); g.fillStyle = '#fff6dc'; g.beginPath(); g.ellipse(0, len + r * 0.36, r * 0.94, r * 0.17, 0, 0, TAU); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(0, len + r * 0.4, r * 0.24, 0, TAU); g.fill(); g.restore();
  }
  const bulb = () => [V.lamp[0] - Math.sin(lamp.a) * V.lampLen, V.lamp[1] + Math.cos(lamp.a) * V.lampLen + 14, V.lamp[2] + 120];

  function air(g, t, dt) {
    const { w, h } = V; g.clearRect(0, 0, w, h);
    /* rain in the doorway */
    const [dl, y0] = P(-5.4, 5.6, B.end), [dr, y1] = P(5.4, 0, B.end); g.save(); g.beginPath(); g.rect(dl, y0, dr - dl, y1 - y0); g.clip(); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 0.9; g.beginPath(); for (let i = 0; i < 80; i++) { const x = dl + ((i * 37.7) % (dr - dl + 20)), v = 210 + (i % 7) * 26, y = y0 + ((i * 53.3 + t * v) % (y1 - y0 + 24)) - 12; g.moveTo(x, y); g.lineTo(x + 1.6, y + 11); } g.stroke(); g.restore();
    /* drips from the roof */
    if (dt) { if (Math.random() < dt * 5) { const near = Math.random(); drops.push({ x: V.wide ? V.map.x + Math.random() * (w - V.map.x) : Math.random() * w, y: V.wide ? -10 : V.map.y - 20 * V.s, v: 200, f: V.ground + (h - V.ground) * (0.2 + near * 0.75) }); } for (const d of drops) { d.v += 1500 * dt; d.y += d.v * dt; if (d.y > d.f) { d.dead = 1; rings.push({ x: d.x, y: d.f, a: 0 }); } } drops = drops.filter((d) => !d.dead); for (const r of rings) r.a += dt * 1.1; rings = rings.filter((r) => r.a < 1); }
    g.lineCap = 'round'; for (const d of drops) { const q = g.createLinearGradient(0, d.y - 26, 0, d.y); q.addColorStop(0, 'rgba(230,224,255,0)'); q.addColorStop(1, 'rgba(244,240,255,.85)'); g.strokeStyle = q; g.lineWidth = 1.7; g.beginPath(); g.moveTo(d.x, d.y - 26); g.lineTo(d.x, d.y); g.stroke(); }
    for (const r of rings) { g.strokeStyle = `rgba(236,230,255,${0.6 * (1 - r.a)})`; g.lineWidth = 1.2; g.beginPath(); g.ellipse(r.x, r.y, 26 * r.a + 2, (26 * r.a + 2) * 0.24, 0, 0, TAU); g.stroke(); }
    drawLamp(g, lamp.a); if (fr) g.drawImage(fr, 0, 0, w, h);
  }

  const say = document.getElementById('hero-count'), btn = document.getElementById('gust'); let told = -1, again = 0;
  const count = () => { if (!bed || !say || told === bed.pinned) return; told = bed.pinned; say.textContent = bed.pinned.toLocaleString('en-GB'); };
  const order = (x, y) => { const m = V.map, u = (x - m.x) / m.s, v = (y - m.y) / m.s; return Math.max(0, Math.min(1, 0.86 - (v + 110) / 800 * 0.82 + Math.abs(u - 560) / 5200)); };
  const scene = window.Stage.add({
    el: hero, when: 0.05,
    size(again2) {
      layout(this.w, this.h); const g = window.Stage.fit(back, V.w, V.h, V.dpr); paintBarn(g);
      fr = document.createElement('canvas'); foreground(window.Stage.fit(fr, V.w, V.h, V.dpr)); this.g = window.Stage.fit(front, V.w, V.h, V.dpr);
      S.words(getComputedStyle(document.documentElement).getPropertyValue('--font-display')); const px = Math.max(3.1, Math.min(4.7, 1000 * V.s / 178)); const places = plant(S.layers(px / V.s), V.map);
      if (!paint) paint = new Painter(mid); bed = bed || new Bed({ sway: 0.7, spill: 30 }); Object.assign(bed, { w: V.w, h: V.h, dpr: V.dpr, floor: V.ground + 12, mirror: V.ground + 2, buckets: sources(), from: V.map.x, wide: V.map.s, lift: V.h / 720 });
      Object.assign(bed.light, { key: [1.75, 1.46, 1.02], amb: [0.46, 0.4, 0.56], rim: [0.44, 0.42, 0.86], rimDir: [-1, -0.15], reach: 1050 * V.s });
      bed.set(places, again2 || window.Stage.still); told = -1; if (again2) this.frame(0, 0); hero.classList.add('is-live');
    },
    start() { bed.grow(3.4, order); },
    still() { bed.finish(); paint.draw(bed, { lamp: bulb() }); air(this.g, 1.3, 0); count(); },
    frame(dt, t) {
      const W = bed.windT < 3.2 ? bed.wind * Math.max(0, 1 - bed.windT / 3.2) : 0; lamp.v += (-lamp.a * 9 - lamp.v * 0.35 - W * 5.2 + Math.sin(t * 0.9) * 0.05) * dt; lamp.a += lamp.v * dt; lamp.a = Math.max(-0.8, Math.min(0.8, lamp.a));
      bed.step(dt); if (again && bed.windT > 3.7) { again = 0; bed.grow(4.2, order); } paint.draw(bed, { lamp: bulb() }); air(this.g, t, dt); count();
    },
  });
  if (btn) btn.addEventListener('click', () => { if (!bed) return; if (window.Stage.still) { const off = btn.getAttribute('aria-pressed') !== 'true'; btn.setAttribute('aria-pressed', off); if (off) { for (let i = 0; i < bed.n; i++) bed.hide(i); bed.dirtyD = true; } else bed.finish(); bed.count(); paint.draw(bed, { lamp: bulb() }); count(); return; } if (bed.windT < 3.4 && again) return; bed.gust(1); again = 1; window.Stage.wake(); });
  hero.addEventListener('pointermove', (e) => { if (!bed || window.Stage.still) return; const r = hero.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, v = Math.hypot(x - bed.ptr.x, y - bed.ptr.y); bed.ptr.x = x; bed.ptr.y = y; bed.ptr.s = Math.min(1, bed.ptr.s + v * 0.012); }, { passive: true });
  if (window.Stage.still) document.fonts?.load('900 80px Sansita', 'One Day Late').then(() => { new ResizeObserver(() => { if (scene.ready) { scene.size(true); scene.still(); } }).observe(hero.querySelector('.shed__words')); });
  window.Barn = { scene, bucket, worker, get bed() { return bed; } };
})();
