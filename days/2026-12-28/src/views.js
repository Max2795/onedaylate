// The hours of the watch: for each one its sky, its water, its things, and where the reader stands.
import { THREE, lin, clamp, mix, ease } from './kit.js';
import { buildHobart, setSail } from './hobart.js';
import { buildGate, buildCoast, buildPoles, buildDish, stepNoodle, ripple, resetNoodle, POLES } from './places.js';
import { buildMorro, buildKeyWest, LAMP, KEY_WEST } from './morro.js';

const lazy = (f) => { let x; return () => (x ??= f()); };
const L3 = (a, b, k) => a.map((v, i) => mix(v, b[i], k));
/** Move through camera stops: each stop is { at, pos, look, fov, sx, sy }. */
export function track(stops, p) {
  let i = 0; while (i < stops.length - 2 && p > stops[i + 1].at) i++;
  const a = stops[i], b = stops[i + 1] ?? a, k = b === a ? 0 : ease(a.at, b.at, p);
  return { pos: L3(a.pos, b.pos, k), look: L3(a.look, b.look, k), fov: mix(a.fov, b.fov, k), sx: mix(a.sx ?? 0, b.sx ?? 0, k), sy: mix(a.sy ?? 0, b.sy ?? 0, k) };
}

// two white flashes every 15 seconds: one turn of a lens with two beams a sixth of a turn apart
export function turnLamp(st, dt) {
  const l = st.lamp; if (l.held > 0) l.held -= l.grab ? 0 : dt; else if (!st.still) { l.v = mix(l.v ?? 0, (Math.PI * 2) / 15, 1 - Math.exp(-dt * 1.5)); l.a += l.v * dt; } else if (!l.set) { l.a = 0.42; l.set = true; }
  return l.a;
}

const R2 = 1.4866e7; // twice the Earth's radius, a little more for the way air bends light
const dipClear = (h, y, d) => { const horizon = Math.sqrt(R2 * h); if (d < horizon) return 1; return clamp(((y - h) / d - d / R2 + 2 * Math.sqrt(h / R2)) * 900 + 0.5); };

export function makeViews(state) {
  const views = {}, V3 = THREE.Vector3;
  views.ahead = () => [kw];
  const morro = lazy(() => buildMorro({ value: new V3() })), kw = lazy(() => buildKeyWest({ value: new V3() }));
  const night = { zen: lin('#030d13'), hor: lin('#123338'), sunCol: lin('#e4f3ea', 1.5), spec: 0.3, glowCol: lin('#6fa9a4'), glow: [420, 0.5, 9, 0.11], fall: 4.6, stars: 0.8, disc: 0.0135, discOn: 2, cloud: [0.56, 0.34, 0.052, 0.0011], cloudLit: lin('#4f7f80', 0.42), cloudDark: lin('#07161b') };
  const nightWater = { deep: lin('#020c0f'), scat: lin('#0a3333'), foam: lin('#7fa3a0', 0.5), rough: 0.03, fine: 0.0022, fog: 0.00016, fogObj: 0.00035, reflect: true, glint: 4, foamK: 0.9, sea: { hs: 1.15, tp: 5.4, dir: 2.6, spread: 0.7, swell: 0.6, swellDir: 2.2, swellT: 9, chop: 1.2, foamAt: 0.34 } };

  // ---- the Morro: first screen, the climb up the tower, and the crossing
  const wide = [
    { at: 0, pos: [-196, 6.5, -86], look: [0, 30, 0], fov: 25, sx: 0.36, sy: 0.16 },
    { at: 0.16, pos: [-150, 9, -78], look: [0, 31, 4], fov: 26, sx: 0.5, sy: 0.12 },
    { at: 0.45, pos: [-74, 21, -46], look: [0, 32, 2], fov: 30, sx: 0.6, sy: 0.05 },
    { at: 0.74, pos: [-22, 40, -22], look: [0, 42.4, 0], fov: 32, sx: 0.62, sy: 0.05 },
    { at: 1, pos: [-3.4, 45.2, -9.4], look: [0, 43.6, 0], fov: 36, sx: 0.42, sy: 0.02 }];
  const tall = [
    { at: 0, pos: [-214, 6.5, -92], look: [0, 25, 0], fov: 41, sx: 0.32, sy: -0.52 },
    { at: 0.2, pos: [-150, 9, -78], look: [0, 31, 4], fov: 30, sx: 0.2, sy: 0.1 },
    { at: 0.6, pos: [-60, 26, -46], look: [0, 34, 2], fov: 36, sx: 0.1, sy: 0.05 },
    { at: 1, pos: [-4.4, 45.4, -12.5], look: [0, 43.6, 0], fov: 40, sx: 0, sy: 0.02 }];
  const D0 = 9.4, DEND = 144941;
  const north = (p) => { if (p <= 0) return D0; if (p < 0.07) return D0 + 260 * ease(-0.07, 0.07, p) * (p / 0.07) ** 1.3; if (p < 0.46) return 269.4 * Math.pow(48280 / 269.4, Math.pow((p - 0.07) / 0.39, 0.86)); if (p < 0.6) return 48280 + 30000 * ((p - 0.46) / 0.14); const R0 = 145000 - 78280, R1 = 145000 - DEND; return 145000 - R0 * Math.pow(R1 / R0, Math.min(1, ease(0.2, 1, (p - 0.6) / 0.4) * 0.55 + ((p - 0.6) / 0.4) * 0.45)); };
  const crossing = (p, tallQ) => {
    const D = north(p), s = ease(0, 0.12, p), dark = ease(0.47, 0.62, p), land = ease(0.8, 1, p);
    const h = mix(mix(mix(45.2, 52, ease(0, 0.06, p)), 34, ease(0.06, 0.3, p)), 3.4, land), yaw = Math.PI * (1 - dark); // pi looks back south, 0 looks north; the turn goes by way of the east, past the moon
    const x = mix(-3.4, 0, s) + 7.5 * land; const lookBack = [0, mix(43.6, 40, s), 0];
    const fov = mix(mix(tallQ ? 40 : 36, tallQ ? 52 : 40, s), tallQ ? 50 : 36, land), dist = 1000; let look = [x + Math.sin(yaw) * dist, h - 6, -D - Math.cos(yaw) * dist];
    if (p < 0.14) { const k = ease(0.04, 0.14, p), d = Math.max(D, 1); look = L3([0, lookBack[1], 0], [0, h - (6 * d) / 1000, 0], k); }
    if (land > 0) look = L3(look, [x - 150, mix(h - 6, 40, land), -D - dist], land);
    const w = 1400 * p * p + 900 * p; return { pos: [x, h, -D], look, fov, sx: mix(tallQ ? 0 : 0.42, 0, s), sy: mix(mix(0.02, 0.16, s), 0.02, land), D, h, water: [x, -Math.min(D, 0) - (D < 270 ? D : 269.4 + w - 0)], far: 220000, near: D < 14 ? 0.3 : 1, dark, land };
  };
  const phase = (c) => { // where the reader is: on the story (0..1) or in the crossing
    const el = document.getElementById('crossing'); if (!el || c.force != null) return c.force != null ? { cross: c.force } : { climb: c.p };
    const flying = document.documentElement.classList.contains('flying'); const total = c.box.height, h = flying ? el.offsetHeight : 0, top = total - h - c.H, y = c.p * c.span; if (!flying || y < top) return { climb: clamp(y / Math.max(1, top)) }; return { cross: clamp((y - top - c.H * 0.62) / (h - c.H * 0.72)) };
  };
  let cur;
  views.morro = {
    key: 'morro', set: () => (cur.cross > 0.6 ? kw() : morro()),
    cam(c) { cur = phase(c); this.now = cur; if (cur.cross != null) { cur.c = crossing(cur.cross, c.tall); state.cross = { p: cur.cross, km: cur.c.D / 1000 }; } else { cur.c = track(c.tall ? tall : wide, cur.climb); state.cross = null; if (!state.still) { cur.c.pos[1] += Math.sin(c.t * 0.5) * 0.18 * (1 - cur.climb); } }
      const k = cur.c; if (cur.cross > 0.6) { k.pos = [k.pos[0], k.pos[1], k.pos[2] - KEY_WEST]; k.look = [k.look[0], k.look[1], k.look[2] - KEY_WEST]; } return k; },
    sky() { const D = cur.c.D ?? 0, x = cur.cross ?? 0, km = D / 1000; const back = Math.exp(-km / 26) * clamp(km / 3); const kwr = 145 - km; return { ...night, sun: [88, mix(25, 13.5, ease(0.05, 0.4, x))], stars: mix(0.8, 2.3, ease(0.1, 0.5, x)) * (1 - 0.4 * ease(0.8, 1, x)), cloud: [mix(0.5, 0.36, x), 0.34, 0.052, 0.0011], looms: [{ dir: [-0.5, 1], k: 0.05 + 0.5 * back, fall: 17, col: lin('#ff9a4a', 0.34) }, { dir: [0, -1], k: x > 0.3 ? 0.6 * Math.exp(-Math.max(0, kwr - 2) / 34) : 0, fall: 13, col: lin('#ffb060', 0.42) }] }; },
    water() { const x = cur.cross ?? 0; return { ...nightWater, fog: mix(0.00016, 0.00004, ease(0.05, 0.3, x)), fogObj: x > 0.6 ? 0.00016 : 0.00035, reflect: cur.c.pos[1] < 60, near: cur.c.pos[1] * 0.8 }; },
    finish: () => ({ exp: 1.5, bloom: 0.05, haze: 1, vig: 0.24, tint: [1, 1, 0.98], lift: [0.006, 0.016, 0.018] }),
    lamp(c) { const D = cur.c.D ?? 0, x = cur.cross ?? 0; if (!state.still) for (const g of [0.17, 0.33]) if ((this.last ?? 0) < g && x >= g && x < g + 0.06) state.lamp.a = -Math.PI / 6 - 0.45; this.last = x; const a = turnLamp(state, c.dt); if (cur.cross > 0.6) return null; const seen = dipClear(cur.c.pos[1], LAMP, D); const m = morro(); m.optic.rotation.y = -a;
      const to = Math.atan2(cur.c.pos[0], -cur.c.pos[2]), g = (o) => Math.exp(-(1 - Math.cos(a + o - to)) * 260); const fl = g(Math.PI / 6) + g(-Math.PI / 6), near = Math.hypot(cur.c.pos[0], cur.c.pos[2]);
      const s = m.star.userData.u; s.uK.value = seen * (near < 30 ? 0 : 1) * (mix(2.2, 9, ease(800, 5000, D)) + 60 * fl * (1 + 2.5 * ease(1500, 9000, D))); s.uMinD.value = 1.4 + (3.4 + 4 * ease(1500, 9000, D)) * Math.min(1, fl) + 0.8 * ease(800, 5000, D); m.star.position.set(0, 0, 0); m.havana.userData.u.uK.value = cur.cross ? 1.6 : 0.9; this.flash = fl * seen;
      return { pos: [0, 43.65, 0], a, water: [5200, 4900, 3900].map((v) => v * seen * (1 + Math.pow(D / 850, 1.7))), air: [0.5, 0.48, 0.38].map((v) => v * seen * mix(1, 4, ease(300, 6000, D))), len: 620 + D * 0.5 }; },
  };
  const at = () => ({ value: new V3() }), pick = (c, a, b) => (c.tall ? b : a);

  // ---- Hobart: golden evening, one breeze between two yachts
  const hob = lazy(() => { const s = buildHobart(at()); setSail(s.a.userData.main.geometry, 1, 0, 1); setSail(s.a.userData.jib.geometry, 1, 0, 1); setSail(s.b.userData.main.geometry, 0, 0, -1); setSail(s.b.userData.jib.geometry, 0, 0, -1); return s; });
  const hb = { puff: 0, bx: -46, v: 0 };
  views.hobart = {
    key: 'hobart', set: hob,
    cam: (c) => { const k = c.p; return c.tall ? track([{ at: 0, pos: [22, 5, 214], look: [-16, 20, 0], fov: 46, sx: 0.0, sy: -0.14 }, { at: 1, pos: [-6, 5, 190], look: [-18, 20, 0], fov: 46, sx: 0, sy: -0.14 }], k) : track([{ at: 0, pos: [26, 3.2, 84], look: [-13, 18, 0], fov: 40, sx: 0, sy: -0.06 }, { at: 1, pos: [-24, 3.0, 78], look: [-16, 18, 0], fov: 40, sx: -0.1, sy: -0.06 }], k); },
    sky: () => ({ zen: lin('#3f6f92', 0.95), hor: lin('#f5bd7c', 0.86), sun: [-26, 15], sunCol: lin('#ffd08a', 5), spec: 0.5, glowCol: lin('#ffb45e'), glow: [260, 1.5, 7, 0.26], fall: 3.0, discOn: 1, disc: 0.011, cloud: [0.52, 0.42, 0.05, 0.0016], cloudLit: lin('#ffdcae', 1.0), cloudDark: lin('#a87f7c', 0.8) }),
    water: () => ({ deep: lin('#12353a'), scat: lin('#3f8a80'), foam: lin('#fff0d8', 0.95), rough: 0.022, fine: 0.0016, fog: 0.00007, fogObj: 0.00007, reflect: true, glint: 4, small: 0.34, foamK: 0.2, gust: [hb.gx ?? 30, 10, 34, 1], wakes: [[hb.ax ?? 14, -4, 0, 0], [hb.bx, 9, 0, 0]], wakeS: [0.9, clamp(hb.v * 0.6)], sea: { hs: 0.17, tp: 2.6, dir: 0.3, spread: 0.6, chop: 1.0, foamAt: 0.1 } }),
    finish: () => ({ exp: 0.84, bloom: 0.04, vig: 0.18, lift: [0.004, 0.006, 0.014] }),
    update(c) { const s = hob(), t = c.t, d = state.still ? 0 : c.dt; hb.ax = 12 + Math.sin(t * 0.08) * 7; if (state.play.breeze) { state.play.breeze = false; hb.puff = 1; } hb.puff = Math.max(0, hb.puff - d / 8); const push = hb.puff > 0 ? Math.sin(Math.min(1, (1 - hb.puff) * 1.15) * Math.PI) : 0; hb.fill = mix(hb.fill ?? 0, push, 1 - Math.exp(-d * 2.2)); hb.v = mix(hb.v, hb.fill * 3.4, 1 - Math.exp(-d * 1.1)); hb.bx += hb.v * d; if (hb.fill < 0.04) hb.bx = mix(hb.bx, -46, 1 - Math.exp(-d * 0.25)); hb.gx = mix(24 + Math.sin(t * 0.13) * 12, hb.bx + 6, Math.min(1, hb.puff * 4));
      s.a.position.set(hb.ax, Math.sin(t * 0.7) * 0.06, -4); s.a.rotation.set(0.17 + Math.sin(t * 0.5) * 0.015, 0, Math.sin(t * 0.6) * 0.006); s.b.position.set(hb.bx, Math.sin(t * 0.6 + 2) * 0.05, 9); s.b.rotation.set(-0.015 - hb.fill * 0.13 + Math.sin(t * 0.4) * 0.01, 0, 0);
      setSail(s.a.userData.main.geometry, 1, t, 1); setSail(s.a.userData.jib.geometry, 1, t + 3, 1); setSail(s.b.userData.main.geometry, hb.fill, t, -1); setSail(s.b.userData.jib.geometry, hb.fill, t + 2, -1); s.buoy.position.y = 0.9 + Math.sin(t * 0.9) * 0.08; s.buoy.rotation.z = Math.sin(t * 0.8) * 0.05; },
  };

  // ---- Petrapole: the one hour without any sea
  views.gate = {
    key: 'gate', set: lazy(() => buildGate(at())),
    cam: (c) => track(pick(c, [{ at: 0, pos: [-1.2, 1.7, 13.5], look: [0, 2.35, 0], fov: 34, sy: 0.05 }, { at: 1, pos: [0.3, 1.65, 8.2], look: [0, 2.2, 0], fov: 34, sy: 0.05 }], [{ at: 0, pos: [-1, 1.7, 17], look: [0, 2.6, 0], fov: 42, sy: 0.0 }, { at: 1, pos: [0.3, 1.65, 11], look: [0, 2.3, 0], fov: 42, sy: 0 }]), c.p),
    sky: () => ({ zen: lin('#a9b2a8'), hor: lin('#f1dfb8', 1.05), sun: [-16, 24], sunCol: lin('#ffe2ac', 3), spec: 0, glowCol: lin('#ffe0a6'), glow: [90, 0.5, 5, 0.34], fall: 2.2, discOn: 0 }),
    water: () => ({ none: true, fog: 0.006, fogObj: 0.0058 }), finish: () => ({ exp: 0.62, bloom: 0.04, vig: 0.18, sat: 0.92, lift: [0.012, 0.01, 0.008] }),
  };

  // ---- the storm off the American coast; the lights go out as the page moves
  views.storm = {
    key: 'storm', set: lazy(() => buildCoast(at())),
    cam: (c) => { const t = state.still ? 4 : c.t, h = 14.5 + Math.sin(t * 0.52) * 2.2 + Math.sin(t * 0.31 + 1) * 1.3; const k = pick(c, { sx: 0.3, sy: 0.18, fov: 30 }, { sx: 0, sy: 0.2, fov: 44 }); return { pos: [Math.sin(t * 0.2) * 3, h, 0], look: [Math.sin(t * 0.17) * 26, h - 6 + Math.sin(t * 0.43) * 10, -1000], roll: Math.sin(t * 0.37) * 0.03, water: [t * 2.2, -t * 3], ...k }; },
    sky: () => ({ zen: lin('#2b363c'), hor: lin('#6f7e82', 0.62), sun: [40, 30], sunCol: lin('#aebcc0', 0.5), spec: 0.1, glowCol: lin('#7d8b8f'), glow: [40, 0.0, 3, 0.1], fall: 3, cloud: [0.95, 0.55, 0.075, 0.006], cloudLit: lin('#77868b', 0.62), cloudDark: lin('#1d272c') }),
    water: () => ({ deep: lin('#101f23'), scat: lin('#4a8580', 1.1), foam: lin('#c4d0d2', 0.75), rough: 0.05, fine: 0.004, fog: 0.00036, fogObj: 0.00019, glint: 3, foamK: 1.45, even: 0.85, near: 20, sea: { hs: 9.5, tp: 9.6, dir: 1.9, spread: 0.62, swell: 3.6, swellDir: 1.4, swellT: 12, chop: 1.3, foamAt: 0.74, linger: 0.82, amp: [1, 0.9, 0.6] } }),
    finish: () => ({ exp: 1.0, bloom: 0.045, vig: 0.26, rain: 0.34, rainCol: [0.20, 0.23, 0.245], sat: 0.9 }),
    update(c) { const s = this.set(), u = s.lamps.userData.u; u.uOut.value = state.still ? 0.34 : clamp((c.p - 0.06) / 0.8) * 1.02; u.uK.value = 1.7; state.dark = u.uOut.value; },
  };

  // ---- grey water for the short hard news
  views.plain = { key: 'plain', set: () => null, cam: (c) => ({ pos: [0, 5, 0], look: [0, 4.4, -100], fov: pick(c, 30, 44), sy: 0.1 }),
    sky: () => ({ zen: lin('#aeb9bd'), hor: lin('#dfe4e3', 0.94), sun: [20, 26], sunCol: lin('#f4f4ee', 0.8), spec: 0.12, glowCol: lin('#ffffff'), glow: [40, 0.06, 3, 0.08], fall: 3, cloud: [0.8, 0.7, 0.05, 0.001], cloudLit: lin('#e6eae8', 0.95), cloudDark: lin('#a3afb4') }),
    water: () => ({ deep: lin('#3c4d52'), scat: lin('#6b8583'), foam: lin('#e6ecec', 0.8), rough: 0.02, fine: 0.0012, fog: 0.0012, glint: 3, small: 0.55, foamK: 0, sea: { hs: 0.32, tp: 4, dir: 0.4, spread: 0.6, swell: 0.3, swellDir: 1.2, swellT: 9 } }), finish: () => ({ exp: 0.86, vig: 0.1, bloom: 0.03 }) };

  // ---- Florida from above: shallow water, sand and channels
  views.keys = { key: 'keys', set: () => null, cam: (c) => ({ pos: [c.p * 160 - 80, 235, 120 - c.p * 120], look: [c.p * 160 - 40, 0, -190 - c.p * 120], fov: pick(c, 40, 56), sy: 0, reach: 6000 }),
    sky: () => ({ zen: lin('#4f9fce'), hor: lin('#cfe9ee'), sun: [30, 48], sunCol: lin('#fff2d6', 4), spec: 0.2, glowCol: lin('#ffffff'), glow: [200, 0.2, 4, 0.1], fall: 3 }),
    water: () => ({ deep: lin('#0d5f78', 0.9), scat: lin('#2aa0a0'), shoal: lin('#4fc4b8', 0.9), shoals: 1, foam: lin('#ffffff', 0.9), rough: 0.02, fine: 0.004, fog: 0.00003, glint: 3, foamK: 0.6, near: 4, sea: { hs: 0.5, tp: 3.2, dir: 0.9, spread: 0.7, foamAt: 0.2 } }), finish: () => ({ exp: 0.95, vig: 0.14, bloom: 0.03, sat: 1.05 }) };

  // ---- Wall Street: four tide poles, marked in per cent
  const poles = lazy(() => buildPoles(at())); let zoom = 0;
  views.tide = {
    key: 'tide', set: poles,
    cam: (c) => { const go = state.play.zoom ? 1 : 0; zoom = state.still ? go : mix(zoom, go, 1 - Math.exp(-c.dt * 2.4)); const z = zoom * zoom * (3 - 2 * zoom), a = c.tall ? { pos: [0.6, 2.8, 38], look: [0, 1.5, 0], fov: 50, sy: -0.06 } : { pos: [-1.6 + c.p * 3, 2.0, 15.2], look: [0, 1.55, 0], fov: 32, sy: -0.13, sx: 0 }, X = POLES[0].x, b = { pos: [X + 0.12, 0.2, 1.55], look: [X, 0.06, 0], fov: c.tall ? 40 : 25, sy: -0.02, sx: c.tall ? 0 : 0.3 }; const r = { pos: L3(a.pos, b.pos, z), look: L3(a.look, b.look, z), fov: mix(a.fov, b.fov, z), sx: mix(0, b.sx, z), sy: mix(a.sy, b.sy, z), near: 0.1 }; state.zoomed = z; return r; },
    sky: () => ({ zen: lin('#6f93b8'), hor: lin('#f4b99c', 0.95), sun: [-118, 13], sunCol: lin('#ffd2a2', 3), spec: 0.4, glowCol: lin('#ff9f7a'), glow: [60, 0.4, 3, 0.16], fall: 3.0, cloud: [0.5, 0.5, 0.045, 0.0012], cloudLit: lin('#ffd9c4', 1.0), cloudDark: lin('#a99ab0') }),
    water: () => ({ deep: lin('#1c4350'), scat: lin('#4d8f92'), foam: lin('#ffffff', 0.8), rough: 0.012, fine: 0.0009, fog: 0.0004, fogObj: 0.0011, reflect: true, glint: 3, small: 0.5, foamK: 0, near: 0.5, sea: { hs: mix(0.03, 0.006, state.zoomed ?? 0), tp: 1.7, dir: 0.5, spread: 0.4, chop: 0.8 } }),
    finish: () => ({ exp: 0.82, bloom: 0.035, vig: 0.12, sat: 1.12 }),
    update(c, k, cam) { const v = new V3(); state.labels = poles().tops.map((q) => { v.set(q[0] - k.pos[0], q[1], q[2] - k.pos[2]).project(cam); return [(v.x * 0.5 + 0.5) * c.W, (0.5 - v.y * 0.5) * c.H]; }); state.onLabels?.(state.labels, state.zoomed); },
  };

  // ---- the smallest sea of the day: a glass dish
  const dish = lazy(() => { const d = buildDish(at()); d.water.tN.value = d.noodle.mesh.material.userData.u.tNoiseA.value; return d; });
  views.dish = {
    key: 'dish', set: dish,
    cam: (c) => c.tall ? { pos: [0, 41, 25], look: [0, 0, 0], fov: 36, sy: 0, near: 1 } : { pos: [1, 20, 15], look: [0, 0, 0], fov: 32, sx: 0.44, sy: 0, near: 1 },
    sky: () => ({ zen: lin('#fff1cf'), hor: lin('#fff1cf'), sun: [-52, 50], sunCol: lin('#fff0d0', 1), spec: 0, glowCol: lin('#000000'), glow: [1, 0, 1, 0], fall: 1 }),
    water: () => ({ none: true, fog: 0, fogObj: 0 }), finish: () => ({ exp: 0.74, bloom: 0.03, vig: 0.1 }),
    update(c, k, cam) { const d = dish(); d.water.uT.value = c.t; const g = state.play.dish ??= {}; if (g.reset) { g.reset = false; resetNoodle(d); } if (g.point) { const v = new V3(g.point[0] * 2 - 1, 1 - g.point[1] * 2, 0.5).unproject(cam), o = cam.position, T = (0.45 - o.y) / (v.y - o.y), x = o.x + (v.x - o.x) * T + k.pos[0], z = o.z + (v.z - o.z) * T + k.pos[2]; if (g.down) { g.down = false; let bi = 0, bd = 9; d.noodle.p.forEach((q, i) => { const e = Math.hypot(q.x - x, q.z - z); if (e < bd) { bd = e; bi = i; } }); if (bd < 1.5 && d.noodle.state === 'free') g.grab = { i: bi, x, z }; if (Math.hypot(x, z) < 6.3) ripple(d, x, z, c.t, 0.8); g.hit = Math.hypot(x, z) < 6.7; } if (g.grab) { g.grab.x = x; g.grab.z = z; if (Math.hypot(x - (g.lx ?? x), z - (g.lz ?? z)) > 1.1) { ripple(d, x, z, c.t, 0.3); g.lx = x; g.lz = z; } g.lx ??= x; g.lz ??= z; } }
      if (state.still && !d.posed) { d.posed = true; g.auto = true; for (let i = 0; i < 260; i++) stepNoodle(d, 0.016, c.t, g); d.lampU.value = 1; d.clockU.value = 0.3; d.glow.intensity = 9; } else if (!state.still) stepNoodle(d, c.dt, c.t, g); if (d.noodle.state === 'wait' && c.t - d.noodle.t > 1.6) resetNoodle(d); },
  };

  // ---- late: the sea through the radio room window
  views.radio = { key: 'radio', set: () => null, cam: (c) => { const t = state.still ? 3 : c.t; return { pos: [0, 9, 0], look: [6, 8.4 + Math.sin(t * 0.4) * 0.5, -100], fov: pick(c, 34, 50), sy: pick(c, 0.3, 0.42), roll: Math.sin(t * 0.33) * 0.018, water: [t * 1.6, -t * 0.4] }; },
    sky: () => ({ ...night, sun: [24, 21], discOn: 2, glow: [420, 0.6, 9, 0.12], cloud: [0.6, 0.4, 0.06, 0.002], looms: [{ dir: [-0.6, -1], k: 0.5, fall: 16, col: lin('#ffab5a', 0.35) }] }),
    water: () => ({ ...nightWater, reflect: false, sea: { ...nightWater.sea, hs: 1.5 } }), finish: () => ({ exp: 1.6, bloom: 0.05, vig: 0.1, lift: [0.006, 0.014, 0.018] }) };

  // ---- midnight: the Morro again from a long way out, and hardly a breath of wind
  views.midnight = {
    key: 'midnight', set: morro, cam: (c) => { const k = c.p; return c.tall ? { pos: [-330, 7, -560 - k * 260], look: [10, 24, 0], fov: 26, sx: 0.1, sy: 0.12 } : { pos: [-330, 7, -520 - k * 300], look: [10, 24, 0], fov: 20, sx: 0.5, sy: 0.02 }; },
    sky: () => ({ ...night, zen: lin('#02080d'), hor: lin('#0d262c'), sun: [150, 34], glow: [420, 0.3, 9, 0.05], stars: 1.6, discOn: 0, cloud: [0.36, 0.34, 0.05, 0.0006], looms: [{ dir: [-0.9, 1], k: 0.55, fall: 20, col: lin('#ff9a4a', 0.32) }] }),
    water: () => ({ ...nightWater, small: 0.55, foamK: 0, rough: 0.014, sea: { hs: 0.22, tp: 3.6, dir: 2.6, spread: 0.6, swell: 0.3, swellDir: 2.2, swellT: 10 } }), finish: () => ({ exp: 1.6, bloom: 0.05, vig: 0.22, haze: 0.9, lift: [0.006, 0.014, 0.018] }),
    lamp(c, k) { const a = turnLamp(state, c.dt), m = morro(); m.optic.rotation.y = -a; const to = Math.atan2(k.pos[0], -k.pos[2]), g = (o) => Math.exp(-(1 - Math.cos(a + o - to)) * 260), fl = g(Math.PI / 6) + g(-Math.PI / 6); const s = m.star.userData.u; s.uK.value = 2 + 60 * fl; s.uMinD.value = 1.4 + 3 * Math.min(1, fl); m.havana.userData.u.uK.value = 1.4; return { pos: [0, 43.65, 0], a, water: [5200, 4900, 3900], air: [0.9, 0.86, 0.68], len: 700 }; },
  };
  return views;
}
