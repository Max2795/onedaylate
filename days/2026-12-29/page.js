/* page.js: everything on the page except the two metal scenes: the key that is cut as you read, the padlock, the tape worm, the hanging keys, the sounds. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = (() => { const c = getComputedStyle(document.documentElement); const m = {}; return (n) => m[n] || (m[n] = c.getPropertyValue('--' + n).trim()); })();
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = (t) => { t = clamp(t); return t * t * (3 - 2 * t); }, TAU = Math.PI * 2;
  const dpr = () => Math.min(2, devicePixelRatio || 1);
  const fit = (cv) => { const r = cv.getBoundingClientRect(), d = dpr(), w = Math.round(r.width * d), h = Math.round(r.height * d); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); return [c, r.width, r.height]; };
  const near = (el, fn, margin = '0px') => { let on = false; new IntersectionObserver((es) => { on = es[es.length - 1].isIntersecting; fn(on); }, { rootMargin: margin }).observe(el); return () => on; };
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-seen'); if (!e.target.matches('.room')) seen.unobserve(e.target); } else e.target.classList.remove('is-seen'); }), { threshold: 0.4 });
  $$('.room, .hooks, .moves, .ward').forEach((e) => seen.observe(e));

  /* ---------- sound, only when switched on ---------- */
  const snd = { on: false };
  const wake = () => { if (snd.ctx) return snd.ctx.resume(); const a = snd.ctx = new (window.AudioContext || window.webkitAudioContext)(); snd.out = a.createGain(); snd.out.gain.value = 0.5; snd.out.connect(a.destination); const n = a.createBuffer(1, a.sampleRate * 2, a.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; snd.noise = n; };
  const ting = (force = 1, base = 2600) => {
    if (!snd.on || !snd.ctx) return; const a = snd.ctx, t = a.currentTime; if (snd.last && t - snd.last < 0.012) return; snd.last = t; const f = base * (0.8 + Math.random() * 0.7), v = Math.min(0.2, 0.022 * force);
    [1, 1.47, 2.09, 2.76].forEach((k, i) => { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = f * k; g.gain.setValueAtTime(v / (i + 1), t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34 / (1 + i * 0.5)); o.connect(g).connect(snd.out); o.start(t); o.stop(t + 0.4); });
  };
  const grind = (secs) => {
    if (!snd.on || !snd.ctx) return; const a = snd.ctx, t = a.currentTime, s = a.createBufferSource(), b = a.createBiquadFilter(), g = a.createGain(), o = a.createOscillator(), og = a.createGain();
    s.buffer = snd.noise; s.loop = true; b.type = 'bandpass'; b.frequency.value = 3100; b.Q.value = 3; o.type = 'sawtooth'; o.frequency.value = 214; og.gain.value = 0.05;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.32, t + 0.1); for (let i = 1; i < secs * 5; i++) { b.frequency.linearRampToValueAtTime(2500 + Math.random() * 1600, t + i / 5); g.gain.linearRampToValueAtTime(0.18 + Math.random() * 0.2, t + i / 5); } g.gain.linearRampToValueAtTime(0, t + secs);
    s.connect(b).connect(g); o.connect(og).connect(g); g.connect(snd.out); s.start(t); o.start(t); s.stop(t + secs + 0.1); o.stop(t + secs + 0.1); snd.stop = () => { g.gain.cancelScheduledValues(a.currentTime); g.gain.setTargetAtTime(0, a.currentTime, 0.05); };
  };

  /* ---------- the shop window ---------- */
  const shop = $('#shop'), till = $('#till'), say = $('#say'), cut = $('#cut'), words = ['no copies', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  let touched = false, first = true;
  shop.addEventListener('clink', (e) => ting(e.detail.hit));
  shop.addEventListener('shop', (e) => {
    const n = window.Shop.copies(), s = { lift: 'The original comes off its hook.', cut: 'Left, a finger follows the old teeth. Right, a wheel cuts the same.', back: 'The original goes home.', copy: `Nothing is missing. But now there are ${words[n + 1] || 'many'}.` }[e.detail];
    if (e.detail === 'still') { till.hidden = true; return; }
    till.hidden = false; if (s) say.textContent = s;
    if (e.detail === 'cut') grind(4.15); if (e.detail === 'copy') { $('#made').textContent = n + 1; $('#gone').textContent = 0; } if (e.detail === 'lift') $('#gone').textContent = 1; if (e.detail === 'back') $('#gone').textContent = 0;
    if (e.detail === 'ready') { if (n) cut.textContent = 'Cut another copy'; else if (first) { first = false; setTimeout(() => { if (!touched && scrollY < innerHeight * 0.5 && !document.hidden) go(); }, 2200); } }
  });
  const go = () => { if (!window.Shop || window.Shop.busy()) return; cut.textContent = 'Skip ahead'; window.Shop.cut(); };
  cut.addEventListener('click', () => { touched = true; if (window.Shop && window.Shop.busy()) { if (snd.stop) snd.stop(); window.Shop.finish(); } else go(); });
  $('#sound').addEventListener('click', (e) => { snd.on = !snd.on; if (snd.on) { wake(); setTimeout(() => { ting(6, 2200); setTimeout(() => ting(5, 3000), 90); if (window.Shop) window.Shop.gust(3); }, 30); } else if (snd.stop) snd.stop(); e.currentTarget.setAttribute('aria-pressed', snd.on); e.currentTarget.textContent = snd.on ? 'Sound off' : 'Sound on'; });

  /* ---------- the key beside the page: one cut per story, made as you reach it ---------- */
  (() => {
    const rail = $('#rail'), cv = $('canvas', rail), main = $('#page'); let cuts = [], H = 0, calm = [], spin = 0, bits = [], raf = 0, lift = 0, lastY = scrollY, vel = 0;
    const measure = () => { const m = main.getBoundingClientRect().top; H = main.offsetHeight; const W = rail.offsetWidth; cuts = $$('[data-cut]', main).filter((s) => +s.dataset.cut).map((s) => { const h = $('h2', s), y = (s.id === 'start' ? $('.open__big').getBoundingClientRect().top : s.id === 'station' ? $('.station__in').getBoundingClientRect().top + 90 : h.getBoundingClientRect().top) - m + 24; return { y, d: +s.dataset.cut / 5 * W * 0.4 }; }); calm = $$('[data-calm]', main).map((s) => { const r = s.getBoundingClientRect(); return [r.top - m, r.bottom - m]; }); };
    const edge = (y, W) => { let d = 0; for (const c of cuts) d = Math.max(d, c.d - Math.max(0, Math.abs(y - c.y) - W * 0.13) * 0.8); return Math.max(0, d); };
    const draw = () => {
      raf = 0; const [c, full, h] = fit(cv), W = rail.offsetWidth, y0 = Math.max(0, cv.offsetTop), wy = h * 0.6, x0 = W * 0.36, x1 = W * 0.9, R = W * 0.3; c.clearRect(0, 0, full, h); c.translate(full - W, 0);
      const at = y0 + wy, inCalm = calm.some(([a, b]) => at > a - 40 && at < b + 40), tip = H - W * 0.9; lift += ((inCalm || at > tip ? 1 : 0) - lift) * (still ? 1 : 0.14);
      if (inCalm) bits = []; const prof = (y) => (y < at || still ? edge(y, W) : 0);
      // blade
      const g = c.createLinearGradient(x0, 0, x1, 0); [[0, 'brass-1'], [0.1, 'brass-2'], [0.34, 'brass-3'], [0.4, 'brass-4'], [0.46, 'brass-1'], [0.7, 'brass-2'], [0.76, 'brass-4'], [0.82, 'brass-1'], [1, 'brass-3']].forEach(([o, k]) => g.addColorStop(o, css(k)));
      c.save(); c.beginPath(); const end = Math.min(h + 4, tip + W * 0.6 - y0); let started = false;
      for (let y = -4; y <= end; y += 3) { const Y = y0 + y, t = Math.max(0, (Y - tip) / (W * 0.6)); const x = x0 + prof(Y) + t * (x1 - x0) * 0.55; if (!started) { c.moveTo(x, y); started = true; } else c.lineTo(x, y); }
      c.lineTo(x1 - (end < h ? (x1 - x0) * 0.2 : 0), end); c.lineTo(x1, Math.min(end, end - W * 0.12)); c.lineTo(x1, -4); c.closePath();
      if (started && end > 0) { c.shadowColor = css('shadow'); c.shadowBlur = W * 0.12; c.shadowOffsetX = -W * 0.02; c.shadowOffsetY = W * 0.05; c.fillStyle = g; c.fill(); c.shadowColor = 'transparent'; c.lineWidth = 1.2; c.strokeStyle = css('brass-4'); c.stroke(); c.clip();
        // a slow light runs down the metal with the scroll
        const s = c.createLinearGradient(0, 0, 0, h), p = ((y0 * 0.4) % (h * 1.4)) / h - 0.2; for (const [o, a] of [[p - 0.16, 'shine-soft'], [p, 'shine'], [p + 0.12, 'shine-soft']]) if (o >= 0 && o <= 1) s.addColorStop(o, css(a)); c.globalAlpha = 0.45; c.fillStyle = s; c.fillRect(x0, 0, x1 - x0, h); c.globalAlpha = 1; }
      c.restore();
      // the wheel, which steps back during the stories that are told straight
      if (!still && lift < 0.98) { const wx = x0 + edge(at, W) - R * 1.02 - lift * W * 0.8, n = 26; c.save(); c.globalAlpha = 1 - lift; c.translate(wx, wy); c.rotate(-spin); c.beginPath(); for (let i = 0; i < n; i++) { const a = i / n * TAU; c.lineTo(Math.cos(a) * R * 0.9, Math.sin(a) * R * 0.9); c.lineTo(Math.cos(a + 0.17) * R, Math.sin(a + 0.17) * R); } c.closePath(); const q = c.createConicGradient(spin + 0.6, 0, 0); ['steel-3', 'steel-1', 'steel-3', 'steel-4', 'steel-3', 'steel-1', 'steel-3', 'steel-4', 'steel-3'].forEach((k, i) => q.addColorStop(i / 8, css(k))); c.fillStyle = q; c.shadowColor = css('shadow'); c.shadowBlur = 8; c.shadowOffsetY = 4; c.fill(); c.shadowColor = 'transparent'; c.fillStyle = css('brass-2'); c.beginPath(); for (let i = 0; i < 6; i++) c.lineTo(Math.cos(i / 6 * TAU) * R * 0.32, Math.sin(i / 6 * TAU) * R * 0.32); c.fill(); c.fillStyle = css('brass-4'); c.beginPath(); c.arc(0, 0, R * 0.12, 0, TAU); c.fill(); c.restore();
        if (vel > 1 && lift < 0.1 && edge(at, W) > W * 0.02) for (let i = 0; i < 4; i++) bits.push({ x: wx + R, y: wy, vx: -1 - Math.random() * 3.4, vy: 1 + Math.random() * 3.6, t: 1 }); }
      for (const b of bits) { b.x += b.vx; b.y += b.vy; b.vy += 0.16; b.t -= 0.03; c.strokeStyle = css(b.t > 0.6 ? 'yellow' : 'red-lit'); c.globalAlpha = Math.max(0, b.t); c.lineWidth = 1.6; c.beginPath(); c.moveTo(b.x, b.y); c.lineTo(b.x - b.vx * 2.4, b.y - b.vy * 2.4); c.stroke(); } c.globalAlpha = 1; bits = bits.filter((b) => b.t > 0);
      vel *= 0.86; if (!still && on() && (bits.length || vel > 0.6 || Math.abs((inCalm || at > tip ? 1 : 0) - lift) > 0.01)) { spin += vel * 0.02; raf = requestAnimationFrame(draw); }
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(draw); }, on = near(main, (v) => { if (v) ask(); }, '100px');
    addEventListener('scroll', () => { const d = scrollY - lastY; lastY = scrollY; vel = Math.min(26, vel + Math.abs(d) * 0.35); spin += d * 0.012; if (on()) ask(); }, { passive: true });
    new ResizeObserver(() => { measure(); ask(); }).observe(main); document.fonts.ready.then(() => { measure(); ask(); });
  })();

  /* ---------- what was in the bag ---------- */
  const haul = $('#haul');
  $$('[data-haul]').forEach((b) => b.addEventListener('click', () => { const w = b.dataset.haul; haul.dataset.state = w; $$('[data-haul]').forEach((o) => o.setAttribute('aria-pressed', o === b)); $('#haul-say').textContent = w === 'code' ? 'The machine alone. Not very worrying, the researcher said.' : 'The machine and everything it knows. Another matter altogether, the researcher said.'; if (w === 'weights') for (let i = 0; i < 9; i++) setTimeout(() => ting(1 + Math.random() * 2, 3200), i * 70); }));

  /* ---------- through the keyhole ---------- */
  const peep = $('#peep'), hatch = $('#hatch'), stage = { p: still ? 1 : 0 }; window.Stage = stage;
  const look = () => {
    const r = peep.getBoundingClientRect(), p = stage.p = still ? 1 : clamp(-r.top / Math.max(1, r.height - innerHeight));
    if (!still) { const k = ease(p / 0.56), z = Math.pow(17, k); hatch.style.transform = `scale(${z.toFixed(4)})`; hatch.style.visibility = k > 0.995 ? 'hidden' : 'visible'; $('.peep__h').style.opacity = clamp((p - 0.4) * 6); }
    $('#needle').style.rotate = (still ? 62 : -62 + 124 * ease((p - 0.45) / 0.55)) + 'deg';
  };
  addEventListener('scroll', look, { passive: true }); addEventListener('resize', look); look();

  /* ---------- the padlock: five pins on springs ---------- */
  (() => {
    const box = $('#padlock'), sayIt = $('#lock-say'), ask = $('#ask'), fix = $('#fix'), note = $('#note-t'), rest = [446, 462, 440, 456, 450];
    const springs = $$('.p-spring', box), tops = $$('.p-top', box), pins = $$('.p-pin', box), p = rest.map((y) => ({ y, v: 0, to: y })); let raf = 0, last = 0, job = 0;
    const put = () => p.forEach((q, i) => { const x = 150 + i * 46, t = q.y - 37 - 43; pins[i].setAttribute('transform', `translate(0 ${q.y - 37})`); tops[i].setAttribute('transform', `translate(0 ${t})`); const n = 6, h = (t - 252) / n; springs[i].setAttribute('d', `M${x} 252` + Array.from({ length: n }, (_, k) => `L${x + (k % 2 ? -9 : 9)} ${(252 + h * (k + 0.5)).toFixed(1)}`).join('') + `L${x} ${t}`); });
    const tick = (now) => { raf = 0; const dt = Math.min(0.03, (now - last) / 1000 || 0.016); last = now; let e = 0; for (let s = 0; s < 3; s++) for (const q of p) { q.v += ((q.to - q.y) * 420 - q.v * 13) * dt / 3; q.y = Math.max(330, q.y + q.v * dt / 3); e = Math.max(e, Math.abs(q.v)); } put(); if (e > 2 || p.some((q) => Math.abs(q.to - q.y) > 0.4)) raf = requestAnimationFrame(tick); };
    const move = (f) => { p.forEach((q, i) => { q.to = f(i); if (still) q.y = q.to; }); if (still) put(); else if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    const wait = (ms) => new Promise((r) => setTimeout(r, still ? 0 : ms)), odd = ['Fehler', 'Fehler', 'Fëhlèr', 'F\u0195hl\u01ddr', '\u0191\u0258\u0266\u0197\u0258\u0280', '\u01dd\u0250\u0287\u0287\u0131\u0250'];
    put();
    ask.addEventListener('click', async () => {
      const me = ++job, ok = () => me === job; box.classList.add('is-asking'); ask.disabled = true;
      if (box.dataset.state === 'fixed') { note.textContent = 'Fehler'; sayIt.textContent = 'It answers politely, in German, and stays shut.'; move((i) => rest[i] - 14); await wait(260); move((i) => rest[i]); await wait(1300); if (ok()) { box.classList.remove('is-asking'); ask.disabled = false; } return; }
      box.dataset.state = 'shut'; sayIt.textContent = 'It looks up the German word for error, in a very old alphabet.';
      for (let i = 0; i < odd.length; i++) { if (!ok()) return; note.textContent = odd[i]; if (i > 1) { move((k) => rest[k] - Math.random() * 60); ting(2); } await wait(i < 2 ? 420 : 240); }
      if (!ok()) return; move(() => 424); await wait(520); if (!ok()) return; box.dataset.state = 'open'; ting(9, 1200); sayIt.textContent = 'It gets confused, and it opens. No key was needed.'; await wait(900); if (ok()) { box.classList.remove('is-asking'); ask.disabled = false; }
    });
    fix.addEventListener('click', () => { job++; box.classList.remove('is-asking'); ask.disabled = false; box.dataset.state = 'fixed'; move((i) => rest[i]); ting(7, 1500); sayIt.textContent = 'Patched, and shut. Now ask again.'; });
  })();

  /* ---------- the tape that crawls ---------- */
  (() => {
    const cv = $('#tape canvas'); let raf = 0, t = 0, last = 0, turn = 0, push = 0, life = 0.9, ly = scrollY;
    const reel = (c, x, y, R, a, label, full, k1, k2) => {
      c.save(); c.translate(x, y); c.shadowColor = css('shadow'); c.shadowBlur = 18; c.shadowOffsetY = 10; c.fillStyle = css(k2); c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fill(); c.shadowColor = 'transparent';
      const w = c.createRadialGradient(0, 0, R * 0.3, 0, 0, R * full); w.addColorStop(0, css('dark')); w.addColorStop(0.9, css('wood-2')); w.addColorStop(1, css('wood')); c.save(); c.rotate(a); c.fillStyle = css('steel-1'); c.beginPath(); c.arc(0, 0, R * 0.985, 0, TAU); c.fill();
      c.fillStyle = css(k1); c.beginPath(); c.arc(0, 0, R * 0.95, 0, TAU); for (let i = 0; i < 3; i++) { const q = i / 3 * TAU, h = 0.78; c.moveTo(Math.cos(q - h / 2) * R * 0.36, Math.sin(q - h / 2) * R * 0.36); c.arc(0, 0, R * 0.36, q - h / 2, q + h / 2, false); c.arc(0, 0, R * 0.88, q + h / 2 * 1.1, q - h / 2 * 1.1, true); c.closePath(); } c.fill('evenodd');
      for (let i = 0; i < 3; i++) { const q = i / 3 * TAU, h = 0.78; c.save(); c.beginPath(); c.arc(0, 0, R * 0.36, q - h / 2, q + h / 2, false); c.arc(0, 0, R * 0.88, q + h / 2 * 1.1, q - h / 2 * 1.1, true); c.closePath(); c.fillStyle = css(k2); c.fill(); c.clip(); c.fillStyle = w; c.beginPath(); c.arc(0, 0, R * full, 0, TAU); c.fill(); c.strokeStyle = css('shine-soft'); c.lineWidth = 0.7; for (let r = R * 0.4; r < R * full; r += R * 0.05) { c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); } c.restore(); }
      c.restore(); const sh = c.createConicGradient(-0.9, 0, 0); [['shine-soft', 0], ['shine', 0.06], ['shine-soft', 0.13], ['shine-soft', 0.5], ['shine', 0.56], ['shine-soft', 0.63], ['shine-soft', 1]].forEach(([n, o]) => sh.addColorStop(o, css(n))); c.globalAlpha = 0.55; c.fillStyle = sh; c.beginPath(); c.arc(0, 0, R * 0.95, 0, TAU); c.fill(); c.globalAlpha = 1;
      c.fillStyle = css('cream'); c.beginPath(); c.arc(0, 0, R * 0.31, 0, TAU); c.fill(); c.lineWidth = 2; c.strokeStyle = css(k2); c.stroke(); c.fillStyle = css('color-ink'); c.font = `400 ${R * 0.155}px Chango, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(label, 0, 1); c.restore();
    };
    const draw = () => {
      const [c, W, H] = fit(cv); c.clearRect(0, 0, W, H); const R = Math.min(H * 0.42, W < 500 ? W * 0.155 : W * 0.2), y = H * 0.47, xa = R * 1.2 + W * 0.02, xb = W - R * 1.2 - W * 0.02, A = [xa + R * 0.1, y + R * 0.86], B = [xb - R * 0.1, y + R * 0.86], floor = Math.min(H - 12, y + R * 1.02), n = 160, P = [];
      for (let i = 0; i <= n; i++) { const u = i / n, env = Math.sin(u * Math.PI) ** 0.6, ph = u * 4.4 - t * 0.55, hump = (0.5 + 0.5 * Math.sin(ph * TAU / 2)) ** 2.1; P.push([A[0] + (B[0] - A[0]) * u + Math.cos(ph * TAU / 2) * env * W * 0.016, (A[1] + (floor - A[1]) * Math.min(1, env * 1.4)) - hump * env * H * 0.5 * (0.7 + 0.3 * Math.sin(i * 0.11 + t * 0.4))]); }
      c.fillStyle = css('shadow-soft'); c.beginPath(); c.ellipse(W / 2, floor + 7, (xb - xa) * 0.5, 6, 0, 0, TAU); c.fill();
      c.lineCap = 'round'; c.lineJoin = 'round'; for (const [k, w, dy] of [['dark', H * 0.088, 2], ['wood-2', H * 0.078, 0], ['wood', H * 0.03, -H * 0.02]]) { c.strokeStyle = css(k); c.lineWidth = w; c.beginPath(); P.forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](q[0], q[1] + dy)); c.stroke(); }
      c.strokeStyle = css('dark'); c.globalAlpha = 0.45; c.lineWidth = 1.4; for (let i = 4; i < n - 3; i += 3) { const a = P[i - 1], b = P[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l * H * 0.037, ny = (b[0] - a[0]) / l * H * 0.037; c.beginPath(); c.moveTo(P[i][0] - nx, P[i][1] - ny); c.lineTo(P[i][0] + nx, P[i][1] + ny); c.stroke(); } c.globalAlpha = 1;
      reel(c, xa, y, R, turn, '1988', 0.62, 'orange', 'red-deep'); reel(c, xb, y, R, turn * 0.86 + 0.5, 'Copy', 0.8, 'blue', 'color-ink');
    };
    const tick = (now) => { raf = 0; const dt = Math.min(0.04, (now - last) / 1000 || 0.016); last = now; push *= 0.96; life *= 0.996; const v = life + push; t += dt * v; turn += dt * v * 1.1; draw(); if (on() && !document.hidden && v > 0.03) raf = requestAnimationFrame(tick); };
    const on = near(cv, (v) => { if (v) life = 0.9; if (still) { t = 0.35; document.fonts.ready.then(draw); return; } if (v && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } });
    addEventListener('scroll', () => { push = Math.min(4, push + Math.abs(scrollY - ly) * 0.012); ly = scrollY; if (!still && !raf && on()) { last = performance.now(); raf = requestAnimationFrame(tick); } }, { passive: true }); new ResizeObserver(draw).observe(cv);
  })();

  /* ---------- the door that closes as you scroll ---------- */
  if (!still) { const d = $('#closing'), h = $('.house', d); let q = 0; const f = () => { q = 0; const r = d.getBoundingClientRect(), p = clamp((innerHeight * 0.62 - r.top) / (innerHeight * 0.7)); h.style.setProperty('--open', (0.015 + 0.8 * (1 - ease(p))).toFixed(3)); }; addEventListener('scroll', () => { if (!q) q = requestAnimationFrame(f); }, { passive: true }); f(); }

  /* ---------- the price tag, and the seven keys on hooks ---------- */
  const tag = $('#pricetag'); tag.addEventListener('click', () => { const on = tag.getAttribute('aria-pressed') !== 'true'; tag.setAttribute('aria-pressed', on); $$('.pricetag__side', tag).forEach((s, i) => s.setAttribute('aria-hidden', (i === 0) === on)); });
  if (!still) {
    const rack = $('#rack'), b = $$('.sw', rack).map((el) => ({ el, card: el.closest('.tag'), a: 0, v: 0, m: 0.8 + Math.random() * 0.5, q: !!el.closest('.tag--quiet') })); let raf = 0, last = 0, ly = scrollY;
    const tick = (now) => { raf = 0; const dt = Math.min(0.03, (now - last) / 1000 || 0.016); last = now; let e = 0; for (const p of b) { p.v += (-p.a * 34 * p.m - p.v * 1.5) * dt; p.a += p.v * dt; e = Math.max(e, Math.abs(p.v), Math.abs(p.a)); p.el.style.setProperty('--a', p.a.toFixed(2)); } if (e > 0.15 && on()) raf = requestAnimationFrame(tick); };
    const ask = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }, on = near(rack, (v) => { if (v) { b.forEach((p) => { if (!p.q) p.v += 30 * (Math.random() - 0.3); }); ask(); } });
    addEventListener('scroll', () => { const d = clamp(scrollY - ly, -50, 50); ly = scrollY; if (on()) { b.forEach((p, i) => { if (!p.q) p.v += d * 0.5 * (i % 2 ? 1 : -1) * p.m; }); ask(); } }, { passive: true });
    b.forEach((p) => { if (!p.q) p.card.addEventListener('pointerenter', (e) => { p.v += e.movementX >= 0 ? 70 : -70; ting(3, 2400); ask(); }); });
  }
})();
