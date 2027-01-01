/* The page itself: reads where every sign hangs, paints the wall around them, lowers the 6 as you scroll. */
(() => {
  const P = window.LightPaint, { S, SPR, roofGeo } = window.LightScenes || {};
  const root = document.documentElement, main = document.getElementById('tower'), $ = (id) => document.getElementById(id);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, { clamp, mix, rng, TAU } = P;
  const ease = (t) => 1 - (1 - clamp(t)) ** 3, io = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };

  /* ---------- the split-flap board (plain page, no light needed) ---------- */
  const flaps = $('flaps');
  flaps.querySelectorAll('[data-flap]').forEach((s) => { s.innerHTML = ''; for (const c of s.dataset.flap) { const b = document.createElement('b'); b.textContent = c; b.dataset.c = c; s.append(b); } });
  if (!still) new IntersectionObserver((es, ob) => { if (!es[0].isIntersecting) return; ob.disconnect(); flaps.querySelectorAll('b').forEach((b, i) => { if (!/\d/.test(b.dataset.c)) return; let n = 5 + i * 2; const turn = () => { b.textContent = n ? (+b.dataset.c + n) % 10 : b.dataset.c; b.classList.remove('turn'); void b.offsetWidth; b.classList.add('turn'); if (n--) setTimeout(turn, 85); }; turn(); }); }, { threshold: 1 }).observe(flaps);

  /* ---------- sound, off until asked for ---------- */
  let ac = null, loud = false, hum = null;
  const tone = (f, t, v, type = 'sine', to = f) => { if (!loud) return; const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime; o.type = type; o.frequency.setValueAtTime(f, n); o.frequency.exponentialRampToValueAtTime(to, n + t); g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(0.0001, n + t); o.connect(g).connect(ac.destination); o.start(); o.stop(n + t); };
  const click = () => tone(1900 + Math.random() * 500, 0.035, 0.07, 'square', 600);
  const bong = () => [[86, 5, 0.3], [172.5, 4, 0.16], [229, 3, 0.1], [345, 2, 0.06]].forEach(([f, t, v]) => tone(f, t, v));
  const boom = () => tone(120, 0.7, 0.22, 'sine', 34);

  /* ---------- engine ---------- */
  const cv = $('light'); let eng = null;
  try { eng = window.LightWall.start(cv, { gain: 5, expo: 1, glow: 0.2, amb: [0.26, 0.3, 0.32], cold: [0.66, 0.74, 0.8] }); } catch (e) { console.warn('light engine off:', e.message); }
  if (!eng) { root.classList.add('no-gl'); return; }

  const CH = 512; let env, items, signs, tiles = new Map(), kit, atlas, uv, lanes = [], W, VH, scale, q = 0;
  const sx = (el) => { const r = el.getBoundingClientRect(), m = main.getBoundingClientRect(); return { x: r.left - m.left, y: r.top - m.top, w: r.width, h: r.height }; };

  function layout() {
    W = main.clientWidth; VH = innerHeight; const phone = W < 700, wide = W >= 1000; scale = Math.min(devicePixelRatio || 1, 2, 2100 / W);
    const tx0 = wide ? Math.max(24, (W - 1280) / 2) : 0, tx1 = W - tx0;
    env = { W, phone: !wide, tx0, tx1, end: main.clientHeight, geo: roofGeo(W, sx($('slot')), tx0, tx1, phone) };
    const end = sx($('conclusion')); env.fin = S.finaleGeo(end, sx($('finale')), !wide);
    env.hourAt = (r, i) => { if (!phone) return [r.x + 46 + i * (r.w - 92) / 25, r.y + 92]; const row = i < 13 ? 0 : 1, k = i - row * 13; return [r.x + 28 + k * (r.w - 56) / 12, r.y + 66 + row * 52]; };
    env.boardAt = (r) => { const cols = r.w > 380 ? 23 : 19, rows = Math.ceil(497 / cols), c = Math.floor(Math.min((r.w - 36) / cols, (r.h - 36) / rows)); return { cols, c, w: cols * c, h: rows * c, x: Math.round(r.x + (r.w - cols * c) / 2), y: Math.round(r.y + (r.h - rows * c) / 2) }; };
    const css = (el, n) => getComputedStyle(el).getPropertyValue(n).trim();
    items = [...main.querySelectorAll('[data-paint], [data-sign]')].map((el) => { const r = sx(el), kind = el.dataset.sign; return { el, r, name: el.dataset.paint, kind, o: kind && { face: css(el, '--face'), rim: el.closest('#oil') ? '#d9a23a' : el.closest('#rose') ? '#a5263f' : el.closest('#wallstreet') ? '#1f4a66' : '#c9482a', lamps: el.dataset.lamps ? +el.dataset.lamps : r.w > 560 ? 3 : r.w > 430 ? 2 : phone ? 2 : 2, tube: el.dataset.tube === 'off' ? null : el.dataset.tube, phone } }; });
    signs = items.filter((i) => i.kind).map((i) => i.r);
    lanes = [...main.querySelectorAll('.floor, .pair, .hours, .mural, .year, .plates')].map((el) => { const r = sx(el), flip = el.matches('.floor--r, .pair--flip'); return { y: r.y, x: wide ? (flip ? r.x + r.w - 62 : r.x + 62) : W - (phone ? 52 : 70) }; });
    const ms = scale * 0.5; kit = new P.Kit(W, CH, scale, ms); env.brick = P.makeBrick(scale, ms, phone); env.brickS = P.makeBrick(scale, ms, phone, 0.34);
    tiles.forEach((t) => [t.A, t.H, t.M].forEach(eng.drop)); tiles.clear(); sheet(); zone = [sx($('straight')).y, sx($('straight')).y + sx($('straight')).h]; parkY = sx($('park')).y; cart = S.streetAt(itemRect('street'), env).cart;
    const wr = sx(document.querySelector('.roof__words')), pr = sx($('play')), g = env.geo; // where the 6 waits once it is over the edge: clear of the text and the buttons
    env.rest = phone ? { x: (pr.x + pr.w + W) / 2, y: g.roof + 2, w: Math.min(g.dw, (wr.y - g.roof - 14) / 1.55, (W - pr.x - pr.w) * 0.8) } : { x: (wr.x + wr.w + (pr.w ? pr.x : tx1 - 260)) / 2, y: g.roof - 4, w: Math.min(g.dw, Math.max(118, (VH - g.roof - 8) / 1.55), Math.max(100, (pr.w ? pr.x : 1e4) - wr.x - wr.w - 40)) };
    if (six.mode === 'hang') { six.x = g.hook[0] + g.dw * 0.03; six.y = g.hook[1]; }
  }
  const itemRect = (n) => items.find((i) => i.name === n).r;
  let zone, parkY, cart;

  function sheet() { // every moving thing, painted once
    const { dw, dh } = env.geo, list = Object.entries(SPR(dw, dh)).sort((a, b) => b[1][1] - a[1][1]), SW = 1400; let x = 4, y = 4, row = 0; const at = {};
    for (const [n, [w, h]] of list) { if (x + w + 4 > SW) { x = 4; y += row + 6; row = 0; } at[n] = [x, y]; x += w + 6; row = Math.max(row, h); }
    const H = y + row + 4, s = Math.min(scale, 1.5), K = new P.Kit(SW, H, s); uv = {};
    for (const [n, [w, h, fn]] of list) { const [ax, ay] = at[n]; K.save().move(ax, ay).clip(P.R(-2, -2, w + 4, h + 4)); fn(K, w, h); K.restore(); uv[n] = { t: [ax / SW, ay / H, w / SW, h / H], w, h }; }
    if (atlas) [atlas.A, atlas.H, atlas.M].forEach(eng.drop); const [A, Hh, M] = K.cv.map((c) => eng.upload(c)); atlas = { A, H: Hh, M };
  }
  function tile(k) { // paint half a screen of wall
    const y = k * CH, t = { y, h: CH, w: W }, K = kit; K.at(0, y).each((c) => { c.globalAlpha = 1; c.clearRect(0, y, W, CH); });
    if (y + CH > env.geo.roof + 40) S.tower(K, { x: 0, y: Math.max(y, env.geo.roof), w: W, h: y + CH - Math.max(y, env.geo.roof) }, env);
    for (const it of items) { const r = it.r, pad = it.name === 'roof' || it.name === 'finale' ? 30 : 150; if (r.y - pad > y + CH || r.y + r.h + pad < y) continue; K.save(); if (it.kind) P.SIGNS[it.kind](K, r, it.o); else if (S[it.name]) S[it.name](K, r, env, it.el); K.restore(); }
    [t.A, t.H, t.M] = K.cv.map((c) => eng.upload(c)); return t;
  }

  /* ---------- moving things ---------- */
  let under = [], over = [], now = 0, sy = 0;
  const put = (list, n, x, y, w, h, rot = 0, e = 1, op = 1, al = 1) => { const u = uv[n]; list.push({ x, y, w: w ?? u.w, h: h ?? u.h, uv: u.t, rot, e, op, al }); };
  const line = (list, x0, y0, x1, y1, w = 8) => put(list, 'cable', (x0 + x1) / 2, (y0 + y1) / 2, w, Math.hypot(x1 - x0, y1 - y0), Math.atan2(y1 - y0, x1 - x0) - Math.PI / 2);
  const hash = (i) => { const s = Math.sin(i * 127.1) * 43758.5453; return s - Math.floor(s); };
  function number(list, k, cx, cy, dw, rot, glow, gain = 1) { // one digit with its bulbs; glow(i, n) is 0 to 1 for each bulb
    const B = P.BULBS[k], dh = dw / 0.75, c = Math.cos(rot), s = Math.sin(rot); let sum = 0; const gs = B.map((_, i) => { const g = glow(i, B.length); sum += g; return g; }), avg = sum / B.length;
    put(list, 'd' + k, cx, cy, dw * 1.1, dh * 1.1, rot, avg, 1 + Math.max(0, 1 - avg) * 14); const d = dw * 0.098, tame = dw > 150 ? (150 / dw) ** 0.8 : 1; B.forEach(([bx, by], i) => { const x = (bx - 60) / 120 * dw, y = (by - 80) / 160 * dh; put(list, 'bulb', cx + c * x - s * y, cy + s * x + c * y, d, d, rot, gs[i] * gain * tame); }); return avg;
  }
  const steady = (seed) => (i) => 0.93 + 0.07 * Math.sin(now * (5 + hash(i + seed) * 9) + i * 2.4);

  // the 6: a weight on a cable
  const six = { mode: still ? 'still' : 'hang', x: 0, y: 0, vx: 0, vy: 0, rot: 0.16, vr: 0, lit: 1, t: 0, drag: null, w: 100, tx: 0 }; let sv = 0, sy1 = 0;
  const seven = { mode: 'away', t: 0 };
  const laneAt = (y) => { let x = lanes[0].x; for (const l of lanes) if (l.y - 60 < y) x = l.x; return x; };
  let offAt = -1, hooked = false;
  function switchOff(fast) { if (six.mode !== 'hang') return; six.mode = 'off'; offAt = now - (fast ? 1.3 : 0); $('off').textContent = 'Going down'; $('off').disabled = true; }
  function again() { six.mode = 'up'; six.t0 = now; seven.mode = 'go'; seven.t = now; offAt = -1; $('off').disabled = true; } // the 7 leaves the way it came, the 6 is hauled back up

  function moveSix(dt) {
    const g = env.geo, lw = env.phone ? (W < 700 ? 74 : 100) : 112; let tx, ty, ky = 26, kx = 5.2, size = g.dw;
    if (six.mode === 'up' && now - six.t0 > 4) { six.mode = 'hang'; $('off').disabled = false; $('off').textContent = 'Switch off the 6'; }
    if (six.mode === 'hang' || six.mode === 'off' || (six.mode === 'up' && now - six.t0 > 1.3)) { tx = g.hook[0] + Math.sin(now * 0.9) * 5; ty = g.hook[1]; if (six.mode === 'up') { ky = 9; kx = 4; } }
    else {
      const wantY = sy + VH * 0.3, low = env.rest.y; ty = Math.max(low, wantY); tx = ty <= low + 20 && sy < VH * 0.3 ? env.rest.x : laneAt(ty + 60); ky = 7; kx = 3.4; size = mix(env.rest.w, lw, io((six.y - low) / 420)); hooked = false;
      const rest = parkY - size * 1.54 - 12; if (ty > rest && sy < zone[1] - VH * 0.12) { ty = rest; if (six.y > rest + 400) { six.y = rest; six.vy = 0; } } else if (sy >= zone[1] - VH * 0.12 && six.y < zone[1]) { six.y = sy - 420; six.vy = 200; six.x = tx; }
      const land = cart[1] - 14 * (env.phone ? 0.64 : 1) - size * 1.52; if (ty > land - VH * 0.28) { tx = cart[0]; kx = 9; if (ty > land) { ty = land; } hooked = six.y > land - 3 && Math.abs(six.x - tx) < 8; }
    }
    const far = six.mode === 'down' && ty > sy - 100 && six.y < sy - 340; if (far) { six.y = sy - 330; six.x = six.tx = tx; six.vx = 0; six.vy = sv; } else if (six.mode === 'down' && six.y > sy + VH + 420 && ty < sy + VH) { six.y = sy + VH + 120; six.x = six.tx = tx; six.vx = 0; six.vy = sv; }
    if ((six.mode !== 'down' && six.mode !== 'up') || !six.tx) six.tx = tx; else six.tx += (tx - six.tx) * Math.min(1, dt * 2.2); tx = six.tx;
    if (six.drag) { const d = six.drag; six.vx += (clamp((d.x - six.x) * 60, -9000, 9000) - six.vx * 12) * dt; six.vy += (clamp((d.y - six.y) * 60, -9000, 9000) - six.vy * 12) * dt; six.vr += (-(six.rot) * 14 - six.vr * 2.2 - (d.x - six.x) * 0.02) * dt; }
    else { const ax = (tx - six.x) * kx - six.vx * (hooked ? 6 : six.mode === 'down' || six.mode === 'up' ? 1.5 : 0.55); six.vx += ax * dt; six.vy += ((ty - six.y) * ky - (six.vy - sv) * 5.4) * dt; six.vr += (-six.rot * (hooked ? 60 : 15) - six.vr * (hooked ? 12 : 1.1) - clamp(ax, -900, 900) * 0.0062) * dt; if (six.mode === 'hang' || six.mode === 'off') six.vr += 0.1 * 15 * dt; }
    six.vx = clamp(six.vx, -1400, 1400); six.vy = clamp(six.vy, -2600, 2600); six.x += six.vx * dt; six.y += six.vy * dt; six.rot = clamp(six.rot + six.vr * dt, -1.2, 1.2); six.w = six.mode === 'hang' || six.mode === 'off' || Math.abs(six.y - env.rest.y) > 260 ? size : six.w + (size - six.w) * Math.min(1, dt * 2.6);
  }
  // crane line, hook, ring, two slings shackled to the digit's own face, and the lantern between them. px, py is the ring; returns the digit's centre
  function rig(list, px, py, w, rot, from, glow, lamp) {
    const u = w / 120, c = Math.cos(rot), s = Math.sin(rot), at = (x, y) => [px + c * (x - 60) * u - s * (y + 24) * u, py + s * (x - 60) * u + c * (y + 24) * u], [cx, cy] = at(60, 80), hw = Math.max(20, w * 0.2), hh = hw * 60 / 34, tilt = Math.atan2(px - from[0], py - from[1]) * -0.6, wire = Math.max(7, w * 0.055);
    const hx = px + Math.sin(tilt) * hh * 0.33, hy = py - Math.cos(tilt) * hh * 0.33; line(list, from[0], from[1], px + Math.sin(tilt) * hh * 0.72, py - Math.cos(tilt) * hh * 0.72, wire); number(list, 6, cx, cy, w, rot, glow);
    for (const [ex, ey] of [[33, 37], [85, 15]]) { const [x, y] = at(ex, ey); put(list, 'eye', x, y, w * 0.125, w * 0.125, rot); line(list, px, py + hw * 0.16, x, y, wire); }
    const k = Math.max(0.52, w * 0.0043), sway = rot * 0.35 - six.vx * 0.0005; put(list, 'ring', px, py + hw * 0.1, hw * 0.72, hw * 0.72); put(list, 'lantern', px - Math.sin(sway) * 26 * k, py + hw * 0.2 + 25 * k, 34 * k, 52 * k, sway, lamp); put(list, 'hook', hx, hy, hw, hh, tilt); return [cx, cy];
  }
  function drawSix() {
    const g = env.geo, w = six.w, h = w / 0.75, hang = six.mode === 'hang' || six.mode === 'off', list = hang ? over : under, n = P.BULBS[6].length, off = six.mode === 'hang' ? -1 : six.mode === 'off' ? (now - offAt) / 1.9 * n : 1e9, relit = six.mode === 'up' ? (now - six.t0 - 2.7) / 1.1 * n : -1;
    const top = sy < g.roof + 200 ? [g.hook[0], g.boom + 8] : [mix(six.x, laneAt(six.y), 0.55), sy - 200], small = clamp(w / 150, 0.35, 1);
    const glow = (i) => { const k = n - 1 - i; if (relit >= 0) return relit > i + 1 ? steady(6)(i) : relit > i ? 1.4 : 0; if (off > k + 1) return 0; if (off > k) return hash(i + Math.floor(now * 40)) > 0.5 ? 0.9 : 0.1; if (six.mode === 'hang' && i === 7) return hash(Math.floor(now * 9)) > 0.62 ? 0.15 : 0.95; return steady(6)(i); };
    let gs = 0; for (let i = 0; i < n; i++) gs += glow(i); six.glow = gs / n;
    const [cx, cy] = rig(list, six.x, six.y, w, six.rot, top, glow, hooked ? 0.4 : mix(1.9 / small, 0.5, six.glow) + 0.08 * Math.sin(now * 13));
    if (six.mode === 'off') { const k = Math.floor(off); if (k !== six.t && k >= 0 && k < n) { six.t = k; click(); } if (off > n + 36) { six.mode = 'down'; six.vx += env.phone ? 90 : 260; seven.mode = 'come'; seven.t = now; } }
    const b = $('six'), vis = cy + h > sy && cy - h < sy + VH && (hang || !signs.some((r) => cx > r.x - 10 && cx < r.x + r.w + 10 && cy > r.y - 30 && cy < r.y + r.h + 30)); b.hidden = !vis; if (vis) { b.style.width = w * 0.95 + 'px'; b.style.height = h * 0.95 + 'px'; b.style.transform = `translate(${cx - w * 0.475}px, ${cy - h * 0.475}px) rotate(${six.rot}rad)`; }
  }
  let dark = 0; // 0 with the sign on, 1 when every bulb is out
  function drawRoof() {
    const g = env.geo; if (sy > g.roof + 300) { dark = 0; return; } let sum = 0; const k = [2, 0, 2]; const back = seven.mode === 'come' ? now - seven.t - 4.6 : -1, gone = offAt < 0 || six.mode === 'hang' || six.mode === 'still' ? -1 : now - offAt - 1.95; // with the 6 the whole sign goes dark, and the 7 brings it back
    for (let i = 0; i < 3; i++) { const o = gone - (2 - i) * 0.2, c = back - (2 - i) * 0.3, st = steady(i * 50); const lit = number(over, k[i], g.spots[i][0], g.spots[i][1], g.dw, 0, (b, n) => { if (o < 0) return st(b); const h = hash(b + i * 90); if (o < 0.5) return o > h * 0.5 ? 0 : hash(b + Math.floor(now * 30)) > 0.5 ? 0.9 : 0.25; if (c < 0) return 0; const u = c / 0.55 * n; return u > b + 3 ? st(b) * (1 + 0.55 * Math.exp(-Math.max(0, c - 0.55) * 1.5)) : u > b ? 1.7 : 0; }, 1); sum += lit; }
    if (six.mode === 'still') { rig(over, g.hook[0], g.hook[1], g.dw, 0.16, [g.hook[0], g.boom + 8], () => 1, 0.5); dark = 0; return; }
    const shade = (four) => { dark = clamp(1 - (sum + four) / 3.6); };
    if (seven.mode === 'away') return shade(six.glow ?? 1);
    if (seven.mode === 'go') return shade(leave());
    const t = now - seven.t, [x, y] = g.spots[3], p = ease(t / 2.3), sw = Math.exp(-t * 1.25) * Math.sin(t * 3.1); const cx = mix(W + g.dw, x, p) + sw * 60 * p, cy = y - (1 - p) * 90, rot = t < 4 ? sw * 0.22 : 0;
    if (t < 4.2) { const al = 1 - io((t - 3.4) / 0.8); put(over, 'cable', cx, (sy - 100 + cy - g.dh * 0.46) / 2, 8, cy - g.dh * 0.46 - sy + 100, 0, 1, 1, al); } const n = P.BULBS[7].length, on = (t - 3.1) / 2 * n;
    shade(number(over, 7, t < 4 ? cx : x, t < 4 ? cy : y, g.dw, rot, (i) => on > i + 1 ? steady(70)(i) : on > i ? 1.5 : 0)); const c = Math.floor(on); if (c !== seven.c && c >= 0 && c <= n) { seven.c = c; click(); } if (t > 7 && !seven.done) { seven.done = true; const b = $('off'); b.disabled = false; b.textContent = 'Do it again'; }
  }

  function leave() { // bulbs out, off the frame, up and away to the right
    const g = env.geo, t = now - seven.t, [x, y] = g.spots[3], n = P.BULBS[7].length, out = t / 0.9 * n, p = clamp((t - 1) / 1.9) ** 2, rot = -0.2 * Math.sin(clamp((t - 0.9) / 1.2) * Math.PI), cx = mix(x, W + g.dw * 1.2, p), cy = y - 60 * io((t - 0.8) / 1.4); if (t > 3) { seven.mode = 'away'; seven.done = false; return six.glow ?? 0; }
    if (t > 0.6) put(over, 'cable', cx, (sy - 100 + cy - g.dh * 0.46) / 2, 9, cy - g.dh * 0.46 - sy + 100, 0, 1, 1, io((t - 0.6) / 0.3)); return number(over, 7, cx, cy, g.dw, rot, (i) => out > n - i ? 0 : steady(70)(i));
  }

  const shells = []; // fireworks: every spark is a small lamp
  function shell(x, y, r, kind) { const n = 44, a = []; for (let i = 0; i < n; i++) { const t = i / n * TAU + Math.random() * 0.1, v = (i % 3 ? 0.72 + 0.28 * Math.random() : 0.2 + 0.45 * Math.random()) * r; a.push([Math.cos(t) * v, Math.sin(t) * v, 0.7 + Math.random() * 0.5]); } shells.push({ x, y, t: now, a, n: ['spark', 'sparkr', 'sparkg'][kind % 3], r }); boom(); }
  function drawShells() { for (let i = shells.length - 1; i >= 0; i--) { const s = shells[i], t = now - s.t; if (t > 2.1) { shells.splice(i, 1); continue; } if (Math.abs(s.y - sy - VH / 2) > VH) continue; const at = (u) => 1 - Math.exp(-Math.max(0, u) * 3.2), k = at(t), trail = [at(t - 0.09), at(t - 0.2)]; for (const [x, y, l] of s.a) { const f = clamp(1 - t / (1.5 * l)) * (t > 0.7 ? 0.5 + 0.5 * Math.random() : 1); if (f <= 0) continue; const d = (s.r / 110) * (9 + 4 * f); put(over, s.n, s.x + x * k, s.y + y * k + t * t * 16 * s.r / 110, d, d, 0, 0.2 + 1.3 * f, 0, f); trail.forEach((kk, j) => put(over, s.n, s.x + x * kk, s.y + y * kk + t * t * 12 * s.r / 110, d * (0.7 - j * 0.22), d * (0.7 - j * 0.22), 0, 0.5 * f, 0, f * (0.6 - j * 0.25))); } if (t < 0.16) put(over, s.n, s.x, s.y, 60 * s.r / 110, 60 * s.r / 110, 0, 1.1 * (1 - t / 0.16), 0); } }

  const first = {}; const seen = (n, r, at = 0.62) => { if (still) return 99; if (first[n] === undefined && r.y + r.h * 0.5 < sy + VH * (at + 0.14) && r.y + r.h > sy) first[n] = now; return first[n] === undefined ? -1 : now - first[n]; };
  const fire = { next: 1 }, bell = { a: 0, v: 0, log: 0, lt: -9 };
  const MOVES = {
    hours(r) { const t = seen('hours', r, 0.7), on = t < 0 ? 0 : t / 3.6 * 26; for (let i = 0; i <= 25; i++) { const [x, y] = env.hourAt(r, i), e = on > i ? 1.15 + 0.9 * Math.exp(-(on - i) * 0.9) : 0; put(over, 'bulb', x, y, 21, 21, 0, e); } },
    harbour(r) { const x = r.x + r.w / 2, y = r.y + r.h - 70 - Math.min(r.w, 460) / 440 * 200, R0 = Math.min(r.w, 400) * 0.21; if (still) { const q = rng(4); for (let k = 0; k < 3; k++) for (let i = 0; i < 40; i++) { const a = i / 40 * TAU, v = R0 * (0.5 + 0.5 * q()) * 0.9; put(over, ['spark', 'sparkr', 'sparkg'][k], x + (k - 1) * R0 * 1.15 + Math.cos(a) * v, y + (k % 2 ? -10 : 24) + Math.sin(a) * v, 11, 11, 0, 0.75, 0); } return; } if (r.y < sy + VH * 0.8 && r.y + r.h > sy + VH * 0.1 && now > fire.next) { fire.next = now + 0.8 + Math.random() * 1.1; shell(x + (Math.random() - 0.5) * r.w * 0.36, y + (Math.random() - 0.5) * 40, R0 * (0.8 + Math.random() * 0.5), Math.floor(Math.random() * 3)); } },
    bell(r, dt) { const cx = r.x + r.w / 2, y = r.y + 50, k = Math.min(1, r.w / 330), t = now - bell.lt, hit = 0.34; bell.log = t < hit ? -34 + 58 * (t / hit) ** 2 : t < 3 ? mix(24, -4, io((t - hit) / 1.2)) : -4; if (t > hit && !bell.done) { bell.done = true; bell.v = 1.5; bong(); } bell.v += (-bell.a * 13 - bell.v * 0.7) * dt; bell.a += bell.v * dt; const a = bell.a * 0.16, bh = 240 * k; put(over, 'bell', cx - Math.sin(a) * bh * 0.5, y + Math.cos(a) * bh * 0.5, 190 * k, bh, a); const lx = cx - 176 * k + bell.log, ly = y + 176 * k; for (const d of [-46, 40]) line(over, cx - 176 * k + d * k, r.y + 62, lx + d * k, ly - 8, 5); put(over, 'log', lx, ly, 150 * k, 26 * k); },
    dog(r) { const s = Math.min(r.w, 400) / 400, cx = r.x + r.w / 2, cy = r.y + r.h * 0.56, b = still ? 1 : 0.86 + 0.14 * Math.sin(now * 1.5); put(over, 'dog', cx, cy + 22 * s, 290 * s, (145 + b * 5) * s, 0, 0.7 + 0.35 * b); const t = still ? 2 : (now * 0.5) % 3; put(over, 'zzz', cx + 110 * s, cy - 48 * s, 66 * s, 44 * s, 0, t > 0.8 ? 1 : 0.05); },
    ball(r) { const cx = r.x + r.w / 2, cy = r.y + r.h * 0.54, q0 = Math.min(r.w, r.h) * 0.34; for (let i = 0; i < 34; i++) { const a = hash(i) * TAU, d = Math.sqrt(hash(i + 50)) * q0, f = Math.max(0, Math.sin((still ? 1.3 : now) * (1.2 + hash(i + 9) * 2.6) + i * 1.7)); put(over, ['spark', 'spark', 'sparkr', 'sparkg'][i % 4], cx + Math.cos(a) * d, cy + Math.sin(a) * d, 8 + 9 * f, 8 + 9 * f, 0, 1.3 * f, 0, f); } },
    tube(r, dt, it) { const t = seen('year', it.par || (it.par = sx($('year')))), v = +it.el.dataset.v / 48, p = t < 0 ? 0 : ease((t - 0.2) / 2.2), w = Math.max(6, r.w * v * p), fl = t > 0 && t < 2.4 && Math.random() > 0.86 ? 0.4 : 1; if (p > 0.01) put(over, it.el.dataset.c, r.x + 4 + w / 2, r.y + 15, w, 16, 0, 1.15 * fl, 0); },
    bulbs(r) { const b = env.boardAt(r), t = seen('bulbs', r, 0.7); if (!b.lit) { const q = rng(58), set = new Set(); while (set.size < 58) set.add(Math.floor(q() * 497)); MOVES.lit = MOVES.lit || set; } for (let i = 0; i < 497; i++) { const x = b.x + (i % b.cols + 0.5) * b.c, y = b.y + (Math.floor(i / b.cols) + 0.5) * b.c, up = MOVES.lit.has(i), e = up ? 1 : t < 0 ? 0.55 : t > 0.5 + hash(i) * 2.2 ? 0 : 0.55; put(over, 'bulb', x, y, b.c * 0.82, b.c * 0.82, 0, e * 1.5, 0.2); } },
    kyiv(r) { const b = S.kyivAt(r, env.phone), t = seen('kyiv', r, 0.5), i0 = Math.floor(b.n * 0.62); if (t < 0) return; for (let f = 1; f <= b.fl; f++) for (let i = 0; i < b.n; i++) { const own = f === 15 && i === i0, h = hash(i * 31 + f * 7); if (!own && h > 0.52) continue; const t0 = own ? 0.9 : 3 + hash(i * 3 + f * 19) * 3.4; if (t < t0) continue; const [x, y] = b.cell(i, f); put(over, 'pane', x, y, b.cw * 0.6, b.ch * 0.62, 0, (own ? 1 : 0.5 + h * 0.7) * (t - t0 < 0.24 ? 0.35 : 1) * 0.42, 0); } },
    hands(r) { const s = Math.min(r.w, 400) / 400, cx = r.x + r.w / 2, cy = r.y + r.h / 2, a = still ? 0.9 : Math.sin(now * 3.1), up = io(a * 0.5 + 0.5); put(over, 'handL', cx - 95 * s, cy - a * 52 * s, 168 * s, 168 * s, -0.06 * a, 0.55 + 0.75 * up); put(over, 'handR', cx + 95 * s, cy + a * 52 * s, 168 * s, 168 * s, -0.06 * a, 1.3 - 0.75 * up); },
    open(r) { const s = Math.min(r.w, 400) / 400, cx = r.x + r.w / 2, cy = r.y + r.h / 2; put(over, 'open', cx - 32 * s, cy, 262 * s, 107 * s, 0, 1); const f = still ? 1 : hash(Math.floor(now * 11)) > 0.3 + 0.3 * Math.sin(now * 1.3) ? 1.1 : 0.06; put(over, 'what', cx + 142 * s, cy, 66 * s, 113 * s, 0, f); },
    strangers(r) { const t = seen('str', r, 0.7); if (t < 0) return; const m = S.stranger(r, 0).max; for (let i = 0; i < m; i++) { const t0 = 0.3 + ((i * 5) % m) * 0.34; if (t < t0) continue; const w = S.stranger(r, i); put(over, i % 3 === 1 ? 'wave2' : 'wave', w.x + w.w / 2, w.y + w.h / 2, (w.w - 10) * (i % 4 < 2 ? 1 : -1), w.h - 10, still ? 0 : Math.sin(now * 3 + i) * 0.012, t - t0 < 0.2 ? 0.4 : 1.05, 0.2); } },
    five(r) { const h = r.h - 20, w = h * 0.3, f = still ? 1 : 0.94 + 0.08 * Math.sin(now * 21) * Math.sin(now * 3.3); put(over, 'five', r.x + r.w / 2, r.y + h * 0.5, w, w * 1.42, 0, 1.15 * f, 0); },
    banner(r) { const w = Math.min(r.w, 300), k = w / 300, h = Math.min(430 * k, r.h - 40), x = r.x + r.w / 2, y = r.y + 24, n = 26, u = uv.banner, t = still ? 1.1 : now; for (let i = 0; i < n; i++) { const a = (i + 0.5) / n, o = Math.sin(t * 2.3 - a * 5.2) * 15 * a * k + Math.sin(t * 1.1) * 11 * a * k; over.push({ x: x + o, y: y + h * a, w: w * (1 - 0.02 * a), h: h / n + 1.6, uv: [u.t[0], u.t[1] + u.t[3] * i / n, u.t[2], u.t[3] / n], rot: Math.cos(t * 2.3 - a * 5.2) * 0.02 * a, e: 1, op: 1, al: 1 }); } for (let i = 0; i < 3; i++) { const a = ((t * 0.366 + i / 3) % 1); if (a < 0.9) put(over, 'fold', x + Math.sin(t * 2.3 - a * 5.2) * 15 * a * k, y + h * a * 0.94, w * 0.96, h * 0.2, 0, 1, 0.2, Math.sin(Math.min(1, a / 0.9) * Math.PI)); } },
    street(r, dt) { if (still || env.restSix) { const k = env.phone ? 74 : 112; number(over, 6, cart[0], cart[1] - 12 - k * 0.66, k, 0.03, () => 0); } flakes(r, 26, 0, W); },
    finale(r) { const f = env.fin, k = [2, 0, 2], t = seen('fin', { y: f.sy - 150, h: 300 }, 0.6); for (let i = 0; i < 3; i++) number(over, k[i], f.spots[i][0], f.sy, f.dw, 0, steady(i * 40 + 9), 1.25); const n = P.BULBS[7].length, on = t < 0 ? 0 : (t - 0.9) / 2.6 * n; number(over, 7, f.spots[3][0], f.sy, f.dw, 0, (i) => on > i + 1 ? steady(77)(i) : on > i ? 1.6 : 0, 1.25);
      if (still) { const q = rng(6); [[-0.62, -0.9, 0], [0.62, -1.15, 1], [0.1, -1.35, 2]].forEach(([a, b, c]) => { for (let i = 0; i < 40; i++) { const t2 = i / 40 * TAU, v = f.dh * (0.3 + 0.3 * q()); put(over, ['spark', 'sparkr', 'sparkg'][c], f.cx + a * f.sw + Math.cos(t2) * v, f.sy + b * f.dh + Math.sin(t2) * v, 8, 8, 0, 1.6, 0); } }); }
      else if (on > n && f.sy > sy - 100 && f.sy < sy + VH && now > (fire.fin || 0)) { fire.fin = now + 0.7 + Math.random() * 1.1; shell(f.cx + (Math.random() - 0.45) * f.sw * 1.35, f.sy - f.dh * (0.85 + Math.random() * 0.55), f.dh * (0.55 + Math.random() * 0.35), Math.floor(Math.random() * 3)); } flakes({ ...r, h: f.ground - r.y + 90 }, 30, env.phone ? 0 : W * 0.55, W); },
  };
  function flakes(r, n, x0, x1) { const t = still ? 3 : now; for (let i = 0; i < n; i++) { const v = 26 + hash(i) * 30, y = r.y + ((hash(i + 3) * r.h + t * v) % r.h), x = x0 + (hash(i + 7) * (x1 - x0) + Math.sin(t * 0.7 + i) * 18 + x1 - x0) % (x1 - x0), d = 4 + hash(i + 1) * 4; if (y > sy - 20 && y < sy + VH + 20) put(over, 'flake', x, y, d, d); } }

  /* ---------- one frame ---------- */
  let last = 0, slow = 0, bad = 0, count = 0, y0 = -1;
  function draw(t) {
    const gap = last ? (t - last) / 1000 : 0.016, dt = still ? 0 : gap > 2.5 ? 0.016 : Math.max(0, gap); last = t; /* real time, however slow the machine; only a long pause is skipped */ now = still ? 8 : now + dt; sy = Math.max(0, Math.min(scrollY, main.clientHeight - 1));
    if (scrollY > main.clientHeight + 100) return; const rc = q > 3 ? 8 : 4, sp = q > 1 ? 2 : 1, snap = rc * sp * 16, H = Math.ceil((VH + 256) / snap) * snap + snap; y0 = Math.floor((sy - 128) / snap) * snap;
    eng.size(W, H, scale * [1, 0.8, 0.66, 0.5, 0.4][q], rc, sp); const a = Math.max(0, Math.floor(y0 / CH)), b = Math.min(Math.ceil(main.clientHeight / CH) - 1, Math.floor((y0 + H) / CH)), vis = []; let made = 0;
    const mid = (sy + VH / 2) / CH - 0.5, want = []; for (let k = a; k <= b; k++) want.push(k); want.sort((i, j) => Math.abs(i - mid) - Math.abs(j - mid)); for (const k of want) { let tl = tiles.get(k); if (!tl && (still || made < 2 || count < 2)) { tl = tile(k); tiles.set(k, tl); made++; } if (tl) { tl.used = count; vis.push(tl); } }
    if (!made && !still) for (const k of [b + 1, a - 1, b + 2]) if (k >= 0 && k * CH < main.clientHeight && !tiles.has(k)) { const tl = tile(k); tl.used = count; tiles.set(k, tl); made++; break; }
    if (tiles.size > b - a + 7) { let old = null; tiles.forEach((tl, k) => { if (!old || tl.used < old[1].used) old = [k, tl]; }); [old[1].A, old[1].H, old[1].M].forEach(eng.drop); tiles.delete(old[0]); }
    under = []; over = []; for (const it of items) { const r = it.r; if (MOVES[it.name] && r.y < y0 + H + 60 && r.y + r.h > y0 - 60) MOVES[it.name](r, dt, it); }
    drawRoof(); if (!still) { if (six.mode === 'hang' && sy > VH * 0.22) switchOff(true); if (six.mode === 'off' && sy > env.geo.roof) { six.mode = 'down'; seven.mode = 'come'; seven.t = now; } sv = mix(sv, clamp((sy - sy1) / Math.max(dt, 0.004), -2400, 2400), 0.3); sy1 = sy; for (let i = 0, n = Math.max(1, Math.ceil(dt * 120)); i < n; i++) moveSix(dt / n); drawSix(); drawShells(); }
    cv.style.transform = `translateY(${y0}px)`; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    eng.frame({ y0, tiles: vis, under, sprites: over, atlas, time: now, zone, dark: [dark, env.geo.roof + 260], win: [sy - 150, sy + VH + 150], keep: q > 1 && count % 2 && !made });
    if (!count++) { root.classList.add('lit'); root.classList.remove('no-gl'); for (const id of ['play', 'hours-run', 'fire', 'ring']) $(id).hidden = still; }
    if (!still && count > 2 && !made && q < 4) { const ms = dt * 1000; bad = ms > 110 ? bad + 1 : 0; if (bad > 1) { q = q < 3 ? 3 : 4; bad = 0; slow = 12; } else if (count > 20) { slow = mix(slow, Math.min(ms, 120), ms > 40 ? 0.12 : 0.05); if (slow > 27) { q++; slow = 12; } } }
  }
  document.addEventListener('visibilitychange', () => { last = 0; });
  const loop = (t) => { draw(t); requestAnimationFrame(loop); };
  window.__light = { geo: () => env.geo, six, seven, state: () => ({ q, slow, tiles: tiles.size, sprites: over.length + under.length, now }) };

  let sized = 0; const begin = () => { layout(); let w = W, h = main.clientHeight, v = VH; if (still) { requestAnimationFrame(draw); let p = false; addEventListener('scroll', () => { if (!p) { p = true; requestAnimationFrame((t) => { p = false; draw(t); }); } }, { passive: true }); } else requestAnimationFrame(loop);
    const check = () => { const s = sx($('slot')); if (Math.abs(s.y + s.h - env.geo.roof) < 1 && main.clientWidth === w && Math.abs(main.clientHeight - h) < 2 && (innerHeight === v || W < 1000)) { VH = innerHeight; return; } w = main.clientWidth; h = main.clientHeight; v = innerHeight; layout(); if (still) draw(0); }, again2 = () => { if (still) return check(); clearTimeout(sized); sized = setTimeout(check, 160); }; const ro = new ResizeObserver(again2); ro.observe(main); ro.observe($('slot')); addEventListener('resize', again2); };
  const fonts = Promise.all([document.fonts.load('800 80px "Stick No Bills"'), document.fonts.load('700 30px "Stick No Bills"')]).catch(() => {}); Promise.race([fonts, new Promise((r) => setTimeout(r, 700))]).then(begin); fonts.then(() => { if (env) { tiles.forEach((t) => [t.A, t.H, t.M].forEach(eng.drop)); tiles.clear(); sheet(); if (still) requestAnimationFrame(draw); } });

  /* ---------- hands on ---------- */
  if (!still) document.querySelector('.roof__words a[href="#newyear"]').addEventListener('click', (e) => { e.preventDefault(); history.replaceState(null, '', '#newyear'); $('newyear').scrollIntoView({ behavior: 'smooth' }); });
  $('off').addEventListener('click', () => { if (seven.mode !== 'away' && six.mode === 'down') again(); else switchOff(false); });
  $('sound').addEventListener('click', (e) => { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); loud = !loud; e.currentTarget.setAttribute('aria-pressed', loud); e.currentTarget.textContent = loud ? 'Sound off' : 'Sound on'; if (loud && !hum) { const o = ac.createOscillator(), f = ac.createBiquadFilter(); hum = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = 100; f.frequency.value = 260; hum.gain.value = 0.018; o.connect(f).connect(hum).connect(ac.destination); o.start(); setInterval(() => { hum.gain.setTargetAtTime(loud && sy < env.geo.roof && six.mode !== 'off' ? 0.018 : 0, ac.currentTime, 0.4); }, 300); } });
  $('hours-run').addEventListener('click', () => { first.hours = now; }); $('fire').addEventListener('click', () => { const r = itemRect('harbour'); shell(r.x + r.w * (0.34 + Math.random() * 0.32), r.y + r.h - 70 - Math.min(r.w, 460) / 440 * (170 + Math.random() * 50), Math.min(r.w, 400) * 0.3, Math.floor(Math.random() * 3)); }); $('ring').addEventListener('click', () => { bell.lt = now; bell.done = false; });
  const grab = $('six'); let moved = 0; const at = (e) => { const m = main.getBoundingClientRect(); return [e.clientX - m.left, e.clientY - m.top]; };
  grab.addEventListener('pointerdown', (e) => { const [x, y] = at(e); six.drag = { ox: six.x - x, oy: six.y - y, x: six.x, y: six.y }; moved = 0; try { grab.setPointerCapture(e.pointerId); } catch { /* a pointer that is already gone */ } }); grab.addEventListener('pointermove', (e) => { if (!six.drag) return; const [x, y] = at(e); moved += Math.abs(x + six.drag.ox - six.drag.x); six.drag.x = x + six.drag.ox; six.drag.y = y + six.drag.oy; });
  const drop = () => { six.drag = null; }; grab.addEventListener('pointerup', drop); grab.addEventListener('pointercancel', drop); grab.addEventListener('click', () => { if (moved < 6) { six.vx += six.vx >= 0 ? 420 : -420; six.vr -= 1.4; } });
})();
