/* twins.js: two keys, one of them the original. Guess, and they change places too fast to follow. */
(() => {
  'use strict';
  const F = window.Forge, canvas = document.getElementById('twins-gl'); if (!F || !canvas) return;
  const pic = canvas.parentElement, say = document.getElementById('twins-say'), ask = document.getElementById('twins-ask'), { lin, T, S, RX, RY, RZ, mul } = F, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const BRASS = [0.93, 0.62, 0.22], LOOK = { a: BRASS, am: 1, ar: 0.17, br: 0.15, pattern: 1, bits: [0.09, 0.23, 0.14, 0.27, 0.06] }, X = 0.98, Y = 5.75;
  let g, keys, k = [{ a: 0, v: 0.3 }, { a: 0, v: -0.25 }], W = 0, H = 0, raf = 0, on = false, last = 0, t = 0, mixT = -1, guess = 0;
  const build = () => {
    g = F.forge(canvas, { shadow: 1024 }); if (!g) return false; const one = (s, m, l, n = 1) => { const b = g.batch(s, n); b.set(0, m, l); return b; };
    one(F.box(20, 14, 0.3, 0.1), T(0, 6, -0.15), { a: lin(0xf07f9c), ar: 0.42, pattern: 2 });
    const hooks = g.batch(F.tube(F.spline([[0, 0.02, 0], [0, 0, 0.3], [0, 0, 0.62], [0, 0.06, 0.74], [0, 0.17, 0.78]], 5), 0.05, 10), 2); [-X, X].forEach((x, i) => hooks.set(i, T(x, Y - 0.1, 0), { a: [0.78, 0.77, 0.74], am: 1, ar: 0.15 }));
    keys = g.batch(F.key('clover'), 2); return true;
  };
  const paint = () => {
    const D = 2.6, q = mixT < 0 ? 0 : Math.min(1, mixT / D), e = q * q * (3 - 2 * q), turn = e * Math.PI * 5, lift = Math.sin(q * Math.PI) * 0.9;
    k.forEach((p, i) => { const s = i ? 1 : -1, home = q >= 1 || q === 0, a = turn + (i ? 0 : Math.PI), x = home ? s * X : Math.cos(a) * X, z = home ? 0.42 : 0.42 + lift * 1.6 + Math.sin(a) * lift * 1.3; keys.set(i, mul(T(x, Y - lift * 0.35, z), RZ(p.a), RY(home ? 0.12 * Math.sin(t * 0.6 + i) : Math.sin(turn * 2) * 0.7), RX(0.03), S(1.12)), LOOK); });
    g.draw({ cam: { eye: [0.35, 5.3, 12], to: [0, 4.72, 0], fov: 0.33 }, sun: F.norm([-0.42, 0.78, 0.74]), sunCol: [1.75, 1.62, 1.42], box: { at: [0, 5, 0], w: 4.5, h: 4.5 }, lens: 3, focus: 11.4, vig: 0.4, exp: 0.82, glow: 0.25, time: t, near: 3, far: 40 });
  };
  const fit = () => { const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = Math.round(r.width * d); H = Math.round(r.height * d); g.size(Math.max(2, W), Math.max(2, H)); };
  const tick = (now) => { raf = 0; const dt = Math.min(0.03, (now - last) / 1000 || 0.016); last = now; t += dt; k.forEach((p) => { p.v += (-6 * Math.sin(p.a) - 0.35 * p.v) * dt; p.a += p.v * dt; }); if (mixT >= 0) { mixT += dt; if (mixT > 2.6) { mixT = -1; k[0].v = 1.1; k[1].v = -1; say.textContent = guess > 1 ? 'Still no way to tell. The lock cannot do it either.' : 'Perhaps it was. Now they have changed places, and nobody can tell.'; ask.hidden = false; } } paint(); if (on && !document.hidden) raf = requestAnimationFrame(tick); };
  const start = () => { if (g !== undefined) return; try { if (!build()) { g = null; return; } } catch (e) { g = null; console.warn('The two keys could not be drawn, so the still picture stays.', e); return; } fit(); new ResizeObserver(() => { fit(); paint(); }).observe(canvas); paint(); pic.classList.add('is-live'); };
  ask.hidden = false;
  ask.addEventListener('click', (e) => { if (!e.target.closest('[data-twin]') || mixT >= 0) return; guess++; if (!g || still) { say.textContent = 'Perhaps. Nobody can tell, and the lock cannot either.'; return; } say.textContent = 'Watch closely.'; mixT = 0; if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } });
  new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) start(); }, { rootMargin: '900px' }).observe(canvas);
  new IntersectionObserver((es) => { on = es[es.length - 1].isIntersecting && !still; if (on && !g) start(); on = on && !!g; if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }).observe(canvas);
})();
