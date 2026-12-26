// Friday 25 December 2026, "Look up". Three.js r188 (MIT, licence in ../vendor/three-LICENSE.txt).
// To rebuild film.bundle.js after a change here (needs the npm packages three and esbuild, installed anywhere):
//   npx esbuild src/film.js --bundle --format=iife --minify --target=es2020 --outfile=film.bundle.js
// The pictures in stills/ are frames of this film. They show when a browser has no WebGL or no scripts.
//
// The projectionist. One canvas sits behind the page; every element with data-shot is a window onto it.
// Only windows that are on screen are drawn, and nothing runs while the tab is hidden.
import * as THREE from 'three';
import { createLens } from './post.js';
import { domeShots } from './shots-dome.js';
import { quietShots, lazy } from './shots-quiet.js';
import { starShot } from './shot-star.js';
import { courtShot, vaultShot } from './shots-day.js';
import { webbShot, stormShot } from './shots-space.js';

const canvas = document.getElementById('film');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const low = matchMedia('(pointer: coarse)').matches || innerWidth < 700 || (navigator.hardwareConcurrency || 8) < 4;

const STILL = { flight: 0.985, star: 0.3, end: 1, webb: 0.5, storm: 0.6, court: 0.5, vault: 0.5 }; // the finished frame for readers who prefer no motion
const FOLLOW = { city: 1, forest: 1, speed: 0.88, webb: 0.8, storm: 0.88, court: 0.9, vault: 0.86, wheels: 0.85 }; // how much a picture moves with its window
const PINNED = ['star', 'flight', 'end'];

function start() {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.NoToneMapping; renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.autoClear = true;
  const lens = createLens(renderer, { low });
  let dirty = true, ratio = Math.min(devicePixelRatio || 1, low ? 1.6 : innerWidth > 1700 ? 1.5 : 2), W = 0, H = 0;
  const listeners = {}; const ctx = { renderer, low, still, dirty: () => { dirty = true; }, tell: (n, s) => { const f = window.filmHears; if (f) f(n, s); }, listeners };
  const shots = Object.assign({}, domeShots(ctx), quietShots(ctx), { star: lazy(starShot, ctx), webb: lazy(webbShot, ctx), storm: lazy(stormShot, ctx), court: lazy(courtShot, ctx), vault: lazy(vaultShot, ctx) });
  const wins = [...document.querySelectorAll('[data-shot]')].map((el) => ({ el, name: el.dataset.shot, shot: shots[el.dataset.shot], ready: false })).filter((w) => w.shot);

  function size() { const w = canvas.clientWidth, h = canvas.clientHeight; if (w === W && h === H && renderer.getPixelRatio() === ratio) return; W = w; H = h; renderer.setPixelRatio(ratio); renderer.setSize(w, h, false); lens.size(canvas.width, canvas.height); dirty = true; }
  // Build a scene and compile its shaders before it is needed. Until then its window shows the drawn still.
  let busy = false; const DOME = ['hero', 'flight', 'speed', 'end'];
  const r1 = (w) => w.el.clientWidth / (Math.min(H, innerHeight) || 1);
  function prepare(w) { if (w.ready || w.asked || busy) return; w.asked = busy = true; const t0 = performance.now(); const done = () => { busy = false; try { lens.main.scissorTest = true; lens.main.scissor.set(0, 0, 8, 8); renderer.setRenderTarget(lens.main); renderer.render(w.shot.scene, w.shot.cam); renderer.setRenderTarget(null); } catch { /* the first real frame will do it */ } w.took = [Math.round(t1 - t0), Math.round(performance.now() - t0)]; w.ready = true; if (DOME.includes(w.name)) wins.forEach((q) => { if (DOME.includes(q.name)) q.ready = true; }); dirty = true; };
    let t1 = t0; try { const sc = w.shot.scene, cam = w.shot.cam; t1 = performance.now(); w.shot.frame({ t: clock, dt: 0, p: 0, aspect: r1(w), H, W, shift() {}, el: w.el, warm: true }); renderer.setRenderTarget(lens.main); const c = renderer.compileAsync(sc, cam); renderer.setRenderTarget(null); let over = false; const once = () => { if (!over) { over = true; done(); } }; c.then(once, once); setTimeout(once, w.name === 'hero' ? 6000 : 2500); } catch (e) { busy = false; console.warn('One picture stays still:', w.name, e); } }
  let moved = 0; addEventListener('scroll', () => { moved = performance.now(); }, { passive: true });
  let last = 0, clock = 0, slow = 0, frames = 0, y0 = -1;
  function draw(now) {
    requestAnimationFrame(draw); const raw = (now - last) / 1000; last = now; const dt = Math.min(0.05, raw); size(); if (!W || !H) return;
    if (still) { if (!dirty && scrollY === y0) return; y0 = scrollY; dirty = false; }
    renderer.setRenderTarget(null); renderer.setScissorTest(false); renderer.setClearColor(0x000000, 0); renderer.clear();
    clock += dt; let any = 0, next = null, best = 1e9;
    for (const w of wins) {
      const r = w.el.getBoundingClientRect(); if (!w.ready) { const gap = r.top > H ? r.top - H : r.bottom < 0 ? -r.bottom * 1.5 : 0; if (gap < best) { best = gap; next = w; } }
      const top = Math.max(0, r.top), bot = Math.min(H, r.bottom); if (bot - top < 2 || r.width < 2) { w.on = false; continue; }
      if (!w.ready || any++ > 1) continue;
      const vh = innerHeight; let p = r.height > vh * 1.3 ? Math.min(1, Math.max(0, -r.top / (r.height - vh))) : Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      const s = w.shot; if (still && STILL[w.name] !== undefined) p = STILL[w.name]; const cam = s.cam, cx = r.left + r.width / 2; let sx = 0, sy = 0; const shift = (a, b) => { sx = a; sy = b; };
      const o = s.frame({ t: clock, dt, p, aspect: r.width / Math.min(H, innerHeight), H, W: r.width, shift, el: w.el, first: !w.on });
      cam.aspect = W / H; const vb = Math.min(H, vh), fy = PINNED.includes(w.name) ? -0.85 * (r.top > 0 ? r.top : Math.min(0, r.bottom - vb)) : (FOLLOW[w.name] || 0) * (vb / 2 - (r.top + r.height / 2)); cam.setViewOffset(W, H, W / 2 - cx + sx * r.width, sy * H + fy, W, H); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); if (s.before) s.before(clock, ratio);
      const k = ratio, x0 = Math.max(0, Math.floor(r.left * k)), x1 = Math.min(canvas.width, Math.ceil(r.right * k)), yb = Math.max(0, Math.floor((H - bot) * k)), yt = Math.min(canvas.height, Math.ceil((H - top) * k));
      if (x1 <= x0 || yt <= yb) continue; o.seed = still ? 0 : (clock * 61) % 97; o.frame = [x0, 0, x1 - x0, H * k]; lens.shoot(s.scene, cam, [x0, yb, x1 - x0, yt - yb], o); if (!w.live) { w.live = true; w.el.classList.add('live'); } w.on = true;
    }
    if (any && !document.documentElement.classList.contains('film-on')) { document.documentElement.classList.add('film-on'); }
    // nearest first; the rest wait until the opening shot is over and nobody is scrolling
    if (next && !busy && (best < H * 0.7 || (best < H * 2.6 && now - moved > 160) || (clock > 13 && now - moved > 700))) prepare(next);
    // If the machine struggles, paint fewer pixels instead of dropping frames.
    if (any && !still && !busy && raw < 0.4 && clock > 0.6) { frames++; slow += raw; if (frames >= 28) { const avg = slow / frames; if (avg > 0.0235 && ratio > 0.7) ratio = Math.max(0.7, ratio * Math.max(0.6, Math.sqrt(0.0175 / avg))); frames = slow = 0; } }
  }
  window.FILM = { act(shot, name, v) { shots[shot]?.act?.(name, v); }, get info() { return { took: wins.map((w) => w.name + ':' + w.took), calls: renderer.info.render.calls, tris: renderer.info.render.triangles, ratio, low }; }, shots };
  document.fonts?.ready.then(() => { dirty = true; });
  requestAnimationFrame((n) => { last = n; draw(n); });
}
try { start(); } catch (e) { console.warn('The moving picture could not start, so the drawn stills stay.', e); document.documentElement.classList.add('film-off'); }
