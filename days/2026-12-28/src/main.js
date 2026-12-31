// One canvas behind the whole page. Each part of the page is a window onto the same sea at another hour.
import { THREE, SKY, ENV, clamp, mix, ease, noiseTex } from './kit.js';
import { Waves, Ocean } from './sea.js';
import { Sky } from './sky.js';
import { Post } from './post.js';
import { makeViews } from './views.js';

const root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const phone = Math.min(screen.width, innerWidth) < 700 || matchMedia('(pointer: coarse)').matches;

function start() {
  const canvas = document.getElementById('sea'); let r;
  try { r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: still }); } catch { return; }
  if (!r.extensions.has('EXT_color_buffer_float') && !r.extensions.has('EXT_color_buffer_half_float')) return;
  r.autoClear = false; r.outputColorSpace = THREE.LinearSRGBColorSpace; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = false; r.debug.checkShaderErrors = !!window.SEA_DEBUG;
  const N = phone ? 128 : 256, waves = new Waves(r, { N }), banks = [waves.bank(), waves.bank()], ocean = new Ocean(phone ? { rings: 210, spokes: 190, texN: N } : { rings: 440, spokes: 400, texN: N });
  const sky = new Sky(SKY), post = new Post(r, noiseTex(), phone ? 2 : 4), cam = new THREE.PerspectiveCamera(), mcam = new THREE.PerspectiveCamera(); Object.assign(ocean.u, SKY);
  cam.matrixAutoUpdate = true; let refl; const clip = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.05);
  const state = { still, phone, pointer: { x: 0, y: 0 }, lamp: { a: 0.42, held: 0, free: true }, play: {} };
  const views = makeViews(state), wraps = [...document.querySelectorAll('[data-scene]')].map((el, i) => ({ el, key: el.dataset.scene, i, decks: [...el.querySelectorAll('.deck')] }));
  let W = 0, H = 0, scale = 1, limit = phone ? 1.25 : 1.6;
  function fit() { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; const k = Math.min(devicePixelRatio || 1, still ? 2 : limit) * scale; W = w; H = h; const pw = Math.floor(w * k), ph = Math.floor(h * k); if (canvas.width !== pw || canvas.height !== ph) { r.setDrawingBufferSize(w, h, k); post.size(canvas.width, canvas.height); refl?.dispose(); refl = new THREE.WebGLRenderTarget(canvas.width >> 1, canvas.height >> 1, { type: THREE.HalfFloatType }); } }

  const setV = (u, a) => u.value.set(...a);
  function shoot(view, ctx, y0, y1) {
    const c = view.cam(ctx), s = view.sky(ctx), w = view.water(ctx), f = view.finish(ctx), set = view.set(), u = ocean.u, asp = W / H;
    // camera sits at 0,y,0 and the world is moved instead: 145 km would not fit in the numbers otherwise
    const tanY = Math.tan((c.fov * Math.PI) / 360), tanX = tanY * asp; cam.fov = c.fov; cam.aspect = asp; cam.near = c.near ?? 0.5; cam.far = c.far ?? 90000; cam.updateProjectionMatrix();
    cam.projectionMatrix.elements[8] = -(c.sx ?? 0); cam.projectionMatrix.elements[9] = -(c.sy ?? 0); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    cam.position.set(0, c.pos[1], 0); cam.up.set(c.roll ?? 0, 1, 0); cam.lookAt(c.look[0] - c.pos[0], c.look[1], c.look[2] - c.pos[2]); cam.updateMatrixWorld();
    if (set) { set.setPos.value.set(-c.pos[0], 0, -c.pos[2]); set.groups.forEach((g) => g.position.copy(set.setPos.value)); set.points?.forEach((p) => { p.userData.u.uPx.value = post.h / (2 * tanY); }); }
    const az = (s.sun[0] * Math.PI) / 180, al = (s.sun[1] * Math.PI) / 180, dir = SKY.uSunDir.value.set(Math.sin(az) * Math.cos(al), Math.sin(al), -Math.cos(az) * Math.cos(al));
    setV(SKY.uZen, s.zen.toArray()); setV(SKY.uHor, s.hor.toArray()); setV(SKY.uSunCol, s.sunCol.toArray()); SKY.uSunSpec.value = s.spec ?? 1; setV(SKY.uGlowCol, s.glowCol.toArray()); setV(SKY.uGlow, s.glow); SKY.uFall.value = s.fall ?? 4;
    [0, 1].forEach((i) => { const l = s.looms?.[i]; if (l) { const a = Math.hypot(l.dir[0], l.dir[1]) || 1; SKY['uLoom' + i].value.set(l.dir[0] / a, l.dir[1] / a, l.fall ?? 14, l.k); setV(SKY['uLoomC' + i], l.col.toArray()); } else SKY['uLoom' + i].value.set(1, 0, 1, 0); });
    sky.u.uTime.value = ctx.t; sky.u.uStars.value = s.stars ?? 0; sky.u.uDisc.value = s.disc ?? 0.0125; sky.u.uDiscOn.value = s.discOn ?? 0; setV(sky.u.uCloud, s.cloud ?? [0, 0, 0, 0]); if (s.cloudLit) { setV(sky.u.uCloudLit, s.cloudLit.toArray()); setV(sky.u.uCloudDark, s.cloudDark.toArray()); }
    ENV.uFogK.value = w.fogObj ?? w.fog; ENV.uTime.value = ctx.t;
    const key = set?.moon ?? set?.sun; if (key) { key.position.copy(key.target.position).addScaledVector(dir, 320); }
    const lamp = view.lamp?.(ctx, c), P = post.u;
    if (lamp) { const b0 = [Math.sin(lamp.a - Math.PI / 6), -Math.cos(lamp.a - Math.PI / 6)], b1 = [Math.sin(lamp.a + Math.PI / 6), -Math.cos(lamp.a + Math.PI / 6)]; u.uLamp.value.set(lamp.pos[0] - c.pos[0], lamp.pos[1] - c.pos[1], lamp.pos[2] - c.pos[2]); P.uLamp.value.copy(u.uLamp.value); setV(u.uBeam0, b0); setV(u.uBeam1, b1); setV(P.uBeam0, b0); setV(P.uBeam1, b1); setV(u.uLampCol, lamp.water); setV(P.uLampCol, lamp.air); P.uBeamLen.value = lamp.len ?? 900; } else { setV(u.uLampCol, [0, 0, 0]); setV(P.uLampCol, [0, 0, 0]); }
    view.update?.(ctx, c, cam);

    if (!w.none) {
      const bank = banks[ctx.i % 2]; if (bank.owner !== view.key) { bank.owner = view.key; for (let k = still ? 14 : 10; k > 0; k--) waves.update(bank, w.sea, ctx.t - k * 0.12, 0.93); }
      waves.update(bank, w.sea, ctx.t, Math.pow(w.sea.linger ?? 0.55, Math.max(ctx.dt, 0.004)));
      ocean.bind(bank, new THREE.Vector3(...c.pos), c.water ?? [c.pos[0], c.pos[2]]); if (c.water) { u.uCam.value.x = c.water[0]; u.uCam.value.z = c.water[1]; }
      setV(u.uDeep, w.deep.toArray()); setV(u.uScat, w.scat.toArray()); setV(u.uFoamCol, w.foam.toArray()); u.uRough.value = w.rough; u.uFine.value = w.fine ?? 0.002; u.uFoam.value = w.foamK ?? 1; u.uFoamEven.value = w.even ?? 0.25; u.uFog.value = w.fog; u.uGlint.value = w.glint ?? 4; u.uTime.value = ctx.t; u.uSmall.value = w.small ?? 1; u.uPix.value = (2 * tanY) / post.h; u.uShoals.value = w.shoals ?? 0; if (w.shoal) setV(u.uShoal, w.shoal.toArray());
      setV(u.uGust, w.gust ?? [0, 0, 1, 0]); setV(u.uWakeA, w.wakes?.[0] ?? [0, 0, 0, 0]); setV(u.uWakeB, w.wakes?.[1] ?? [0, 0, 0, 0]); setV(u.uWakeS, w.wakeS ?? [0, 0]);
      const fw = new THREE.Vector3(); cam.getWorldDirection(fw); const down = Math.asin(-fw.y); u.uYaw.value = Math.atan2(fw.x, -fw.z) - Math.atan(tanX * (c.sx ?? 0)); u.uSpan.value = down > 0.5 ? Math.PI * 2 : Math.min(Math.PI * 2, 2 * Math.atan(tanX * 1.12 * (1 + Math.abs(c.sx ?? 0) * 0.6)) + 0.25 + Math.max(0, down) * 1.6);
      u.uR0.value = Math.max(0.4, c.pos[1] * 0.35); u.uR1.value = c.reach ?? 60000; u.uNear.value = w.near ?? Math.max(2, c.pos[1] * 0.8);
      u.uHasShore.value = set?.shore && !c.water ? 1 : 0; if (set?.shore) { u.tShore.value = set.shore; setV(u.uShoreBox, set.shoreBox); }
      u.uHasRefl.value = w.reflect && set ? 1 : 0; u.tRefl.value = refl.texture;
      if (w.reflect && set) {
        mcam.copy(cam); const up = new THREE.Vector3(0, 1, 0), fwd = fw.clone(); mcam.position.set(0, -c.pos[1], 0); up.set(0, -1, 0); // the mirrored eye
        const tgt = new THREE.Vector3(fwd.x, -c.pos[1] - fwd.y, fwd.z); mcam.up.copy(up); mcam.lookAt(tgt); mcam.updateMatrixWorld(); mcam.projectionMatrix.copy(cam.projectionMatrix); mcam.projectionMatrix.elements[8] *= -1; mcam.projectionMatrixInverse.copy(mcam.projectionMatrix).invert();
        u.uReflM.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(mcam.projectionMatrix).multiply(mcam.matrixWorldInverse);
        r.clippingPlanes = [clip]; r.setRenderTarget(refl); r.setClearColor(0, 0); r.clear(); if (set.dirty !== false) { r.shadowMap.needsUpdate = true; set.dirty = set.live ? true : false; } r.render(set.scene, mcam); if (set.fx) r.render(set.fx, mcam); r.clippingPlanes = [];
      }
    }
    r.setRenderTarget(post.hdr); const k = post.h / H, sc = [0, Math.max(0, Math.floor(post.h - y1 * k) - 8), post.w, Math.ceil((y1 - y0) * k) + 16];
    post.hdr.scissorTest = true; post.hdr.scissor.set(...sc); r.setRenderTarget(post.hdr); r.setClearColor(0, 1); r.clear();
    r.render(sky.scene, cam); if (set) { if (set.dirty !== false) { r.shadowMap.needsUpdate = true; set.dirty = set.live ? true : false; } r.render(set.scene, cam); } if (!w.none) r.render(ocean.scene, cam); if (set?.fx) r.render(set.fx, cam);
    const m = cam.matrixWorld.elements; P.uX.value.set(m[0], m[1], m[2]); P.uY.value.set(m[4], m[5], m[6]); P.uZ.value.set(m[8], m[9], m[10]); P.uTan.value.set(tanX, tanY); P.uShift.value.set(c.sx ?? 0, c.sy ?? 0); P.uClip.value.set(cam.near, cam.far); P.uTime.value = ctx.t; P.uBloom.value = f.bloom ?? 0.05; P.uExp.value = f.exp ?? 1; P.uHaze.value = f.haze ?? 1; P.uRain.value = f.rain ?? 0; setV(P.uRainCol, f.rainCol ?? [0.2, 0.22, 0.24]); P.uVig.value = f.vig ?? 0.22; P.uSat.value = f.sat ?? 1; setV(P.uTint, f.tint ?? [1, 1, 1]); setV(P.uLift, f.lift ?? [0, 0, 0]); setV(P.uFade, f.fade ?? [0, 0, 0]); P.uFadeK.value = f.fadeK ?? 0;
    const cy = canvas.height, a = Math.max(0, Math.floor(cy - y1 * k)), b = Math.min(cy, Math.ceil(cy - y0 * k)); post.finish([0, a, canvas.width, b - a]);
  }

  // which part of the screen shows which hour
  const warm = new Set(), tiny = new THREE.WebGLRenderTarget(8, 8, { type: THREE.HalfFloatType, samples: phone ? 2 : 4 }); let warmAt = 0;
  let t = still ? 11 : 6, last = 0, slow = 0, seen = 0, quiet = false, eased = new Map();
  function frame(now) {
    if (!still || state.play.busy) requestAnimationFrame(frame); if (document.hidden) { last = now; return; }
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016); const real = now - last; last = now; if (!still) t += dt; fit(); if (!W) return; let drawn = 0;
    for (const w of wraps) {
      const b = w.el.getBoundingClientRect(); if (b.bottom < 0 || b.top > H) continue; let y0 = Math.max(0, b.top), y1 = Math.min(H, b.bottom); if (y1 - y0 < 2) continue;
      for (const d of w.decks) if (d.offsetWidth > W * 0.97) { const q = d.getBoundingClientRect(), T = q.top + 114, B = q.bottom - 114; if (T <= y0 && B > y0) y0 = Math.min(B, y1); if (B >= y1 && T < y1) y1 = Math.max(T, y0); }
      if (y1 - y0 < 2) continue; const view = views[w.key]; if (!view) continue;
      const span = b.height - H, goal = span > 0 ? clamp(-b.top / span, -0.2, 1.2) : 0.5; let e = eased.get(w) ?? { p: goal }; const jump = Math.abs(goal - e.p) * span > H * 2.5; e.p = still || jump || !eased.has(w) ? goal : e.p + (goal - e.p) * (1 - Math.exp(-dt * 7)); eased.set(w, e);
      shoot(view, { p: still ? (w.key === 'morro' ? 0 : 0.35) : e.p, pRaw: goal, t, dt, i: w.i, W, H, asp: W / H, tall: W / H < 0.95, el: w.el, box: b, state, span, still }, y0, y1); drawn++;
    }
    if (drawn && ++seen === 1) { root.classList.add('gl'); dispatchEvent(new Event('sea-ready')); }
    // build the next places before the reader gets there, one at a time, while the screen is quiet
    if (!still && seen > 20 && now - warmAt > 700) { warmAt = now; const next = wraps.filter((w) => { const b = w.el.getBoundingClientRect(); return b.top > -b.height && b.top < H * 5; }).map((w) => views[w.key]?.set).concat(state.cross || wraps[0].el.getBoundingClientRect().top < -H * 1.2 ? views.ahead() : []).find((f, i) => f && !warm.has(f)); if (next) { warm.add(next); (window.requestIdleCallback ?? setTimeout)(() => { const s = next(); if (!s || s.warm) return; s.warm = true; const c = new THREE.PerspectiveCamera(60, 1, 0.5, 5000); c.position.set(0, 8, 90); c.lookAt(0, 8, 0); c.updateMatrixWorld(); s.scene.traverse((o) => { if (o.isMesh) { o.userData.fc = o.frustumCulled; o.frustumCulled = false; } }); r.shadowMap.needsUpdate = true; for (const sc of [s.scene, s.fx]) if (sc) { r.setRenderTarget(tiny); r.render(sc, c); } s.scene.traverse((o) => { if (o.isMesh) o.frustumCulled = o.userData.fc; }); r.setRenderTarget(null); }); } }
    if (!still && drawn === 1 && real < 400) { slow = slow * 0.96 + real * 0.04; if (seen > 60 && slow > 24 && scale > 0.55) { scale *= 0.85; slow = 14; seen = 2; } }
  }
  const kick = () => requestAnimationFrame(frame); if (still) { let q = 0; const go = () => { cancelAnimationFrame(q); q = requestAnimationFrame(frame); }; addEventListener('scroll', go, { passive: true }); addEventListener('resize', go); state.redraw = go; }
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); root.classList.remove('gl', 'flying'); });
  window.SEA = { state, views, wraps, setTime: (x) => { t = x; }, get info() { return { scale, W, H, slow, calls: r.info.render.calls }; } };
  kick();
}
if (document.readyState === 'complete') start(); else addEventListener('load', () => setTimeout(start, 30));
