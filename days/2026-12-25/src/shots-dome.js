// Four shots of the telescope: the opening, the flight through the slit, the real-speed turn, and sunrise.
import * as THREE from 'three';
import { smooth, lerp, clamp, DEG } from './util.js';
import { createObservatory } from './observatory.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const SPIN = 0.9; // on a phone the galaxy stands over the dome
const inOut = (t) => t * t * t * (t * (6 * t - 15) + 10);

export function domeShots(ctx) {
  let ob = null; const get = () => (ob ||= createObservatory(ctx));
  const cam = new THREE.PerspectiveCamera(34, 1, 0.3, 14000), look = V(0, 0, 0), pos = V(0, 0, 0);
  const state = { yaw: 24 * DEG, spin: 0, turn: null, doors: 1, doorTo: 1, endDoors: 1, endTo: 1, speed: 'test', turned: 0, secs: 0 };

  const hero = {
    get scene() { return get().scene; }, cam, start: null,
    act(name, v) {
      if (name === 'turn') { if (ctx.still) { state.yaw += Math.PI / 2; ctx.dirty(); return; } state.turn = { t: 0, from: state.yaw, to: state.yaw + Math.PI * 2, d: 17 }; state.spin = 0; }
      if (name === 'drag') { state.turn = null; state.yaw += v; state.spin = v * 26; ctx.dirty(); }
    },
    frame({ t, dt, aspect, shift, p, warm, el }) {
      const o = get(); if (hero.start === null && !warm) hero.start = t; const s = ctx.still ? 99 : warm || window.FILM_HOLD ? 0 : t - hero.start;
      o.glow === undefined || (hero.lit !== 1 && (o.glow(-0.78, -0.62), hero.lit = 1));
      const open = ctx.still ? 1 : smooth(0.5, 6.5, s) * (1 - 0) ; const intro = ctx.still ? 1 : inOut(clamp(s / 11));
      if (state.turn) { const k = state.turn; k.t += dt; state.yaw = lerp(k.from, k.to, inOut(clamp(k.t / k.d))); if (k.t > k.d) state.turn = null; }
      else if (Math.abs(state.spin) > 1e-4) { state.yaw += state.spin * dt; state.spin *= Math.exp(-dt * 1.1); }
      else if (!ctx.still && s > 11) state.yaw += dt * 0.004;
      o.hour('dusk'); const words = el?.querySelector('.hero__teaser'); if (words) o.sky.quiet(words.getBoundingClientRect()); o.dome.rotation.y = state.yaw - (1 - intro) * 1.25; o.doors(0.015 + open * 0.985); o.pieces(1); o.sky.trail(0, 0);
      const tall = clamp((1.15 - aspect) / 0.6), pull = 1 - intro; o.sky.turn((ctx.still ? 0 : t * 0.0012) + tall * SPIN);
      const d = aspect < 0.66 ? 385 : lerp(250, 350, tall); cam.fov = 34; pos.set(lerp(-6, 0, tall) + pull * 10, 6.5 - pull * 3.6, d - pull * lerp(72, 58, tall)); cam.position.copy(pos);
      look.set(pos.x, pos.y + pull * 7, 0); cam.up.set(0, 1, 0); cam.lookAt(look);
      // a level camera with a shifted lens keeps the walls upright
      const sx = lerp(-0.195, 0, tall) * (1 + pull * 0.42), sy = -lerp(0.262, aspect < 0.66 ? 0.215 : 0.285, tall) * (1 - pull * 0.2); shift(sx, sy - p * 0.05);
      return { exposure: 1.12, bloom: 0.17, vignette: 0.42, grain: 0.035, aperture: 0 };
    },
  };

  // The flight. Each key: scroll position, where the camera is, what it looks at, field of view.
  const K = [
    [0.0, [38, 1.5, 62], [2, 36, 8], 58], [0.10, [36, 4, 66], [0, 42, 8], 58], [0.22, [30, 30, 108], [0, 44, 6], 50], [0.34, [8, 54, 96], [0, 38, 0], 48], [0.44, [0, 55, 58], [0, 27, -4], 58], [0.53, [-6, 47, 25], [1, 23, -5], 66],
    [0.63, [-15, 38, 6], [3, 24, -7], 70], [0.71, [-8, 29.5, -12], [6, 50, 24], 74], [0.79, [6, 38, 0], [2, 84, 50], 70], [0.88, [9, 62, 30], [-4, 130, 150], 62], [1.0, [9, 90, 66], [-10, 200, 260], 60],
  ];
  const curveP = new THREE.CatmullRomCurve3(K.map((k) => V(...k[1])), false, 'centripetal'), curveL = new THREE.CatmullRomCurve3(K.map((k) => V(...k[2])), false, 'centripetal');
  const flight = {
    get scene() { return get().scene; }, cam, q: null,
    frame({ t, dt, aspect, shift, p }) {
      const o = get(); flight.q = flight.q === null || ctx.still || Math.abs(flight.q - p) > 0.3 ? p : lerp(flight.q, p, 1 - Math.exp(-dt * 7)); const q = flight.q;
      let i = 0; while (i < K.length - 2 && q > K[i + 1][0]) i++; const f = clamp((q - K[i][0]) / (K[i + 1][0] - K[i][0])), u = (i + f) / (K.length - 1);
      curveP.getPoint(u, cam.position); curveL.getPoint(u, look); const fov = lerp(K[i][3], K[i + 1][3], f); cam.fov = aspect < 0.8 ? Math.min(88, fov * lerp(1.24, 1, clamp((aspect - 0.45) / 0.35))) : fov;
      const sway = ctx.still ? 0 : 1; cam.position.x += Math.sin(t * 0.5) * 0.12 * sway; cam.position.y += Math.sin(t * 0.37) * 0.09 * sway; cam.up.set(0, 1, 0); cam.lookAt(look); cam.rotateZ(Math.sin(smooth(0.4, 0.8, q) * Math.PI) * -0.1);
      const cut = 0.865, wide = q > cut; let ex = 1;
      if (wide) { // cut: from behind, the dome follows the sky
        const w = (q - cut) / (1 - cut), tall = clamp((1.1 - aspect) / 0.6); cam.fov = lerp(50, 62, tall); const d = lerp(196, 300, tall) + w * 22; cam.position.set(26, 9, -d); look.set(26 - d * 0.115, 9 + d * lerp(0.31, 0.27, tall), 0); cam.up.set(0, 1, 0); cam.lookAt(look);
        o.hour('night'); o.dome.rotation.y = (22 - w * 44) * DEG; o.doors(1); o.sky.turn(w * 0.75); o.sky.trail(0.06 + w * 0.95, 1.25); ex = 0.25 + 0.75 * smooth(0, 0.1, w);
      } else { o.hour('dusk', 'night', smooth(0.1, 0.4, q)); o.dome.rotation.y = 0; o.doors(lerp(0.05, 1, smooth(0.05, 0.36, q))); o.sky.turn(0); o.sky.trail(0, 0); if (q > 0.3) o.reflect(); ex = 1 - smooth(cut - 0.014, cut, q); }
      o.pieces(ctx.still ? 1 : smooth(0.36, 0.66, q)); shift(0, 0); const inn = smooth(0.4, 0.5, q) * (1 - smooth(0.74, 0.84, q));
      return { exposure: ex * (wide ? 1.5 : lerp(1.15, 0.86, inn)), bloom: lerp(0.15, 0.12, inn), vignette: 0.45, grain: 0.04 };
    },
  };

  // Real speed: a half-turn in 100 minutes, or in 90 seconds.
  const RATE = { test: 180 / 6000, ready: 180 / 90, rush: 180 / 9 };
  const speed = {
    get scene() { return get().scene; }, cam, yaw: -30 * DEG,
    act(name, v) { if (name === 'speed') { state.speed = v; state.turned = 0; state.secs = 0; ctx.dirty(); } },
    frame({ t, dt, aspect, shift }) {
      const o = get(), deg = ctx.still ? 0 : dt * RATE[state.speed]; if (state.turned < 180) { state.turned = Math.min(180, state.turned + deg); state.secs += ctx.still ? 0 : dt; speed.yaw += deg * DEG; }
      ctx.tell('speed', state); o.hour('night'); o.dome.rotation.y = speed.yaw; o.doors(1); o.pieces(1); o.sky.turn(t * 0.0012); o.sky.trail(0, 0);
      const tall = clamp((1.1 - aspect) / 0.6); cam.fov = 30; const a = 0.55; const d = lerp(265, 400, tall); cam.position.set(Math.sin(a) * d, 74, Math.cos(a) * d); cam.up.set(0, 1, 0); cam.lookAt(0, 38, 0); shift(lerp(-0.19, 0, tall), lerp(0, 0.17, tall));
      return { exposure: 1.85, bloom: 0.16, vignette: 0.45, grain: 0.035 };
    },
  };

  // The 36 wheel sets seen from the gallery: they stay, the track above them moves.
  const wheels = {
    get scene() { return get().scene; }, cam, yaw: 0.35,
    frame({ dt, aspect, shift, warm }) {
      const o = get(); if (warm) { o.hour('dusk'); o.dome.rotation.y = 0; o.doors(1); o.reflect(); } if (!ctx.still) wheels.yaw += dt * RATE.ready * DEG; o.hour('dusk'); o.dome.rotation.y = wheels.yaw; o.roll(wheels.yaw); o.doors(1); o.pieces(1); o.sky.turn(0); o.sky.trail(0, 0);
      const tall = clamp((1.15 - aspect) / 0.65), P = (a, r, y) => V(Math.sin(a) * r, y, Math.cos(a) * r); cam.fov = lerp(40, 52, tall); cam.position.copy(P(0.21, 50.4, 11.75)); cam.up.set(0, 1, 0); cam.lookAt(P(lerp(-0.035, 0.0, tall), 41.6, 11.5)); shift(0, 0);
      return { exposure: 1.5, bloom: 0.13, vignette: 0.42, grain: 0.035, focus: 10.5, aperture: 2.6 };
    },
  };

  const end = {
    get scene() { return get().scene; }, cam,
    act(name) { if (name === 'close') { state.endTo = state.endTo ? 0 : 1; ctx.tell('end', state); if (ctx.still) state.endDoors = state.endTo; ctx.dirty(); } },
    frame({ t, dt, aspect, shift, p }) {
      const o = get(); state.endDoors += (state.endTo - state.endDoors) * (1 - Math.exp(-dt * 0.9)); const k = ctx.still ? 1 : smooth(0, 0.75, p);
      o.hour('predawn', 'sunrise', k);  o.dome.rotation.y = (180 + 24) * DEG - 1.9 + k * 1.2; o.doors(0.01 + state.endDoors * 0.99); o.pieces(1); o.sky.turn(0); o.sky.trail(0, 0);
      const tall = clamp((1.15 - aspect) / 0.6); o.sky.sunAt(V(lerp(0.37, 0.05, tall), lerp(lerp(-0.02, 0.098, k), lerp(0.0, 0.172, k), tall), -0.95)); cam.fov = 32; const d = lerp(300, 430, tall); cam.position.set(-20, 34, d); cam.up.set(0, 1, 0); cam.lookAt(-20, 34, 0); shift(lerp(0.13, 0.02, tall), -0.2);
      return { exposure: 0.92, bloom: 0.13, vignette: 0.28, grain: 0.03 };
    },
  };
  // the sun glow for the last shot sits behind the dome
  const wrap = (s, x, z) => { const f = s.frame; s.frame = (a) => { const o = get(); if (domeShots.dir !== x) { o.glow(x, z); domeShots.dir = x; } return f(a); }; };
  hero.lit = 1; wrap(hero, -0.78, -0.62); wrap(flight, -0.781, -0.62); wrap(speed, -0.782, -0.62); wrap(end, 0.4, -0.92); wrap(wheels, -0.783, -0.62);
  for (const s of [hero, flight, speed, end, wheels]) s.before = (t, px) => get().beforeShoot(cam, t, px);
  return { hero, flight, speed, end, wheels };
}
