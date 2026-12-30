/* shop.js: the key cutter's kiosk. Several hundred keys hang on real pendulums; the machine copies one of them tooth by tooth. */
(() => {
  'use strict';
  const F = window.Forge, box = document.getElementById('shop'), canvas = document.getElementById('shop-gl');
  if (!F || !box || !canvas) return;
  const { lin, T, S, RX, RY, RZ, mul, at } = F, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ease = (t) => { t = clamp(t); return t * t * (3 - 2 * t); }, mix3 = (a, b, t) => a.map((v, i) => mix(v, b[i], t));
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const pick = (a) => a[Math.floor(rnd() * a.length)];

  /* materials */
  const BRASS = [0.93, 0.62, 0.22], PALE = [0.95, 0.76, 0.42], NICKEL = [0.78, 0.77, 0.74], STEEL = [0.56, 0.57, 0.6], COPPER = [0.9, 0.47, 0.3];
  const RED = lin(0xd3131f), PINK = lin(0xf07f9c), CREAM = lin(0xfff1dd), INK = lin(0x2a1a38), TEAL = lin(0x0f8f8c), YELL = lin(0xffc21f), BLUE = lin(0x2b57d6), GREEN = lin(0x2f9e55), BLACK = [0.02, 0.018, 0.024];
  const BITS = [0.09, 0.23, 0.14, 0.27, 0.06];
  const HERO = { a: BRASS, am: 1, ar: 0.17, br: 0.15, pattern: 1, bits: BITS };

  let g, hang = [], hero, sparks = [], chips = [], cam, batches = {}, W = 0, H = 0, raf = 0, last = 0, clock = 0, seen = true, play = null, pile = 0, wake = 3;
  const COL = 0.95, ROW = 2.02, HOOK0 = 8.35;
  const M = { x: 1.9, y: 0, z: 2.35, yaw: -0.5 };           // where the machine stands, turned so its wheel shows
  const m0 = mul(T(M.x, M.y, M.z), RY(M.yaw));
  const CUT = { trace: -1.32, wheel: 1.42, y: 2.02, z: 0.72 }; // where tracer and wheel touch, inside the machine
  const HOOK = { x: -2.85, y: 5.72 }, HS = 1.2;                      // the hook of the one key that matters
  const rest = [[-2.35, 3.0, 0.4], [-4.1, 2.75, -0.45], [-3.2, 2.0, 0.9], [-2.0, 2.0, -0.3], [-4.6, 1.8, 0.35], [-3.5, 3.25, 1.6], [-2.6, 2.4, -1.0], [-4.9, 3.05, 0.1]];

  function build() {
    g = F.forge(canvas, { shadow: innerWidth < 700 ? 1536 : 2048 });
    if (!g) return false;
    const one = (solid, m, look, n = 1) => { const b = g.batch(solid, n); b.set(0, m, look); return b; };

    /* printed things: the numbers under the hooks */
    const pc = document.createElement('canvas'); pc.width = 1024; pc.height = 1024; const c = pc.getContext('2d');
    c.fillStyle = '#fff4e2'; c.fillRect(0, 0, 1024, 1024); c.fillStyle = '#2a1a38'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '700 74px Figtree, Arial, sans-serif';
    for (let i = 0; i < 64; i++) c.fillText(String(101 + i * 3), (i % 8) * 128 + 64, Math.floor(i / 8) * 64 + 34);
    c.fillStyle = '#e0262f'; c.fillRect(0, 512, 1024, 512); c.fillStyle = '#fff4e2'; c.font = '700 150px Chango, Arial, sans-serif'; c.fillText('Spare keys', 512, 640); c.font = '600 64px Figtree, Arial, sans-serif'; c.fillText('cut while you wait', 512, 770);
    c.font = '700 130px Figtree, Arial, sans-serif'; c.fillText('The original', 512, 932);
    g.picture(pc);

    /* wall, counter, rails */
    one(F.box(90, 14, 0.3, 0.1), T(0, 6, -0.15), { a: PINK, ar: 0.42, pattern: 2 });
    one(F.box(90, 0.5, 9.5, 0.1, 0.09), T(0, -0.25, 4.2), { a: lin(0xfbeee0), ar: 0.16, pattern: 3 });
    one(F.box(90, 0.34, 0.16, 0.05, 0.05), T(0, 0.17, 0.1), { a: RED, ar: 0.25 });

    /* hooks and the keys on them */
    const shapes = { round: F.key('round'), clover: F.key('clover'), oval: F.key('oval'), square: F.key('square'), hex: F.key('hex'), cap: F.key('square', { thick: 0.2, bladeThick: 0.08, slot: true }), dot: F.key('round', { thick: 0.19, bladeThick: 0.08 }), old: F.oldKey() };
    const metals = [[BRASS, 0.2], [BRASS, 0.26], [PALE, 0.22], [NICKEL, 0.16], [NICKEL, 0.22], [COPPER, 0.24]], caps = [TEAL, YELL, BLUE, GREEN, RED, CREAM, INK, lin(0xff7a2f)];
    const r0 = canvas.getBoundingClientRect(), wide = innerWidth < 700 ? 12 : Math.min(26, Math.max(17, Math.ceil(r0.width / Math.max(1, r0.height) * 4.6 + 3))), list = [];
    for (let r = 0; r < 4; r++) for (let q = -wide; q <= wide; q++) {
      const x = q * COL + (r % 2 ? COL / 2 : 0), y = HOOK0 - r * ROW;
      if (Math.abs(x - HOOK.x) < 0.9 && y < HOOK.y + 1.1 && y > HOOK.y - 1.4 || Math.abs(x - HOOK.x) < 0.5 && y > HOOK.y - 2.7) continue; // the painted place of the original
      const fam = pick(['round', 'clover', 'oval', 'square', 'hex', 'round', 'oval', 'cap', 'dot', 'cap', 'old', 'clover']), [met, ro] = pick(metals), cap = pick(caps), n = 1 + Math.floor(rnd() * 3);
      const bits = Array.from({ length: 5 }, () => 0.04 + rnd() * 0.24), blank = rnd() < 0.3;
      for (let k = 0; k < n; k++) list.push({ x, y, k, fam, look: fam === 'cap' || fam === 'dot' ? { a: cap, am: 0, ar: 0.24, b: met, bm: 1, br: ro, pattern: 1, bits } : { a: met, am: 1, ar: ro, br: ro * 0.9, pattern: 1, bits: blank ? [0, 0, 0, 0, 0] : bits }, row: r, q });
    }
    const hooks = g.batch(F.tube(F.spline([[0, 0.02, 0], [0, 0, 0.3], [0, 0, 0.62], [0, 0.06, 0.74], [0, 0.17, 0.78]], 5), 0.036, 8), 400), plates = g.batch(F.plate(0.4, 0.2), 400), backs = g.batch(F.box(0.46, 0.26, 0.03, 0.05, 0.012), 400);
    const spots = new Map(); list.forEach((k) => spots.set(k.x + ',' + k.y, k)); let i = 0;
    for (const k of spots.values()) {
      hooks.set(i, T(k.x, k.y - 0.075, 0), { a: NICKEL, am: 1, ar: 0.2 }); backs.set(i, T(k.x, k.y + 0.24, 0.012), { a: CREAM, ar: 0.4 });
      const n = (i * 7) % 64; plates.set(i, T(k.x, k.y + 0.24, 0.032), { a: [(n % 8) / 8, Math.floor(n / 8) / 16, 1 / 8], am: 1 / 16, ar: 0.5, pattern: 6 }); i++;
    }
    plates.shadow = false;
    for (const f in shapes) batches[f] = { b: g.batch(shapes[f], 260), n: 0 };
    list.forEach((k) => {
      const b = batches[k.fam], s = 0.8, L = 1.45 * s;
      const p = { ...k, s, L, id: b.n++, b: b.b, a: (rnd() - 0.5) * 0.04, v: 0, t: 0.02 + rnd() * 0.03, w: 0, bend: 0.05 + rnd() * 0.05, z: 0.14 + k.k * 0.19, yaw: (rnd() - 0.5) * 0.24, look: k.look };
      p.b.set(p.id, T(0, 0, 0), p.look); hang.push(p);
    });
    hang.sort((a, b) => a.row - b.row || a.k - b.k || a.q - b.q);

    /* the one key: a painted outline on the board, its own hook, and the key itself */
    const src = F.key('clover');
    one(F.extrude(F.keyShape('clover', 0.1), [], 0.02, 0.004), mul(T(HOOK.x, HOOK.y, 0.012), S(HS)), { a: CREAM, ar: 0.5 });
    one(F.box(1.5, 0.42, 0.04, 0.06, 0.015), T(HOOK.x, HOOK.y + 0.62, 0.02), { a: RED, ar: 0.3 }).set(0, T(HOOK.x, HOOK.y + 0.62, 0.02), { a: RED, ar: 0.3 });
    const lab = g.batch(F.plate(1.44, 0.36), 1); lab.shadow = false; lab.set(0, T(HOOK.x, HOOK.y + 0.62, 0.044), { a: [0, 0.8125, 1], am: 0.1875, ar: 0.4, pattern: 6 });
    hooks.set(i, mul(T(HOOK.x, HOOK.y - 0.1, 0), S(1.25)), { a: BRASS, am: 1, ar: 0.16 });
    hero = { b: g.batch(src, 12), home: { a: 0, v: 0, t: 0.03, w: 0 } };

    /* ---- the machine ---- */
    const put = (solid, m, look, n) => one(solid, mul(m0, m), look, n);
    const EN = { a: RED, ar: 0.2, pattern: 4 }, ST = { a: STEEL, am: 1, ar: 0.24 }, CH = { a: NICKEL, am: 1, ar: 0.1 }, DK = { a: BLACK, ar: 0.35 };
    put(F.box(6.5, 0.62, 3.5, 0.2, 0.12), T(0, 0.45, -0.25), EN);
    const feet = put(F.cyl(0.26, 0.16, 0.03, 24), T(-2.8, 0.08, 1.1), DK, 4); [[2.8, 1.1], [-2.8, -1.6], [2.8, -1.6]].forEach(([x, z], k) => feet.set(k + 1, mul(m0, T(x, 0.08, z)), DK));
    put(F.box(6.0, 2.0, 1.35, 0.34, 0.14), T(0, 1.7, -1.05), EN);                    // the body behind
    put(F.box(6.1, 0.14, 1.42, 0.06, 0.05), T(0, 0.86, -1.05), CH);                    // trim
    put(F.box(1.3, 0.7, 1.0, 0.24, 0.1), T(CUT.trace, 2.75, -0.35), EN);               // tracer arm
    put(F.box(1.0, 0.62, 1.0, 0.2, 0.1), T(CUT.wheel - 0.72, 2.72, -0.3), EN);          // bearing arm
    put(F.cyl(0.115, 1.5, 0.02, 24), mul(T(CUT.wheel - 0.45, CUT.y + 0.64, CUT.z), RZ(Math.PI / 2)), ST);
    put(F.box(0.62, 0.62, 0.75, 0.14, 0.06), T(CUT.wheel - 0.72, CUT.y + 0.66, CUT.z - 0.28), EN);
    const motor = mul(T(3.0, 1.95, -1.0), RZ(-Math.PI / 2));
    put(F.lathe([[0.0001, -0.3], [0.66, -0.3], [0.66, 0.72], [0.6, 0.86], [0.42, 0.93], [0.0001, 0.93]], 48, 0.7), motor, ST);
    for (const y of [0.22, 0.4, 0.58]) put(F.cyl(0.675, 0.07, 0.01, 48), mul(motor, T(0, y, 0)), DK);
    put(F.cyl(0.13, 0.1, 0.02, 20), mul(motor, T(0, 0.95, 0)), { a: BRASS, am: 1, ar: 0.2 });
    // tracer finger
    put(F.extrude([[-0.08, 0], [0.08, 0], [0.2, 0.3], [0.2, 0.85], [-0.2, 0.85], [-0.2, 0.3]], [], 0.18, 0.02), T(CUT.trace, CUT.y + 0.015, CUT.z), CH);
    put(F.box(0.52, 0.42, 1.1, 0.08, 0.05), T(CUT.trace, CUT.y + 0.95, CUT.z - 0.42), ST);
    put(F.gear(0.2, 0.175, 22, 0.24, 0.02), mul(T(CUT.trace, CUT.y + 0.95, CUT.z + 0.24)), { a: BRASS, am: 1, ar: 0.2 });
    // wheel, hub and red half-guard
    batches.wheel = put(F.gear(0.64, 0.585, 46, 0.1, 0.02, 0.1), T(0, 0, 0), { a: [0.6, 0.61, 0.64], am: 1, ar: 0.3, pattern: 9 });
    batches.hub = put(F.gear(0.24, 0.2, 6, 0.3, 0.03), T(0, 0, 0), { a: BRASS, am: 1, ar: 0.18 });
    const arc = []; for (let k = 0; k <= 22; k++) { const a = 0.18 + k / 22 * (Math.PI - 0.3); arc.push([Math.cos(a) * 0.84, Math.sin(a) * 0.84]); } for (let k = 22; k >= 0; k--) { const a = 0.18 + k / 22 * (Math.PI - 0.3); arc.push([Math.cos(a) * 0.71, Math.sin(a) * 0.71]); }
    put(F.extrude(arc, [], 0.42, 0.04), mul(T(CUT.wheel - 0.1, CUT.y + 0.64, CUT.z), RY(Math.PI / 2)), EN);
    // rails under the carriage
    for (const z of [0.42, 1.02]) put(F.cyl(0.075, 6.3, 0.02, 20), mul(T(0, 1.02, z), RZ(Math.PI / 2)), CH);
    for (const x of [-3.1, 3.1]) put(F.box(0.24, 0.62, 1.0, 0.08, 0.05), T(x, 0.98, 0.72), EN);
    // switch, plate, lever, bulb
    put(F.box(0.62, 0.3, 0.1, 0.06, 0.02), T(2.35, 0.46, 1.52), DK); batches.lamp = put(F.box(0.24, 0.2, 0.08, 0.04, 0.03), T(2.2, 0.46, 1.58), { a: [0.1, 0.9, 0.35], ar: 0.3, glow: 1.6 }); put(F.box(0.24, 0.2, 0.06, 0.04, 0.02), T(2.5, 0.46, 1.57), { a: CREAM, ar: 0.3 });
    const sign = put(F.plate(2.3, 0.575), T(-0.6, 1.62, -0.36), { a: [0, 0.5, 1], am: 0.375, ar: 0.35, pattern: 6 }); sign.set(0, mul(m0, T(0.05, 1.7, -0.362)), { a: [0.02, 0.51, 0.96], am: 0.33, ar: 0.35, pattern: 6 });
    // carriage: two vices on one block, so both keys always make the same move
    batches.car = [];
    const part = (solid, m, look) => batches.car.push({ b: g.batch(solid, 1), m, look });
    part(F.box(4.3, 0.34, 1.0, 0.08, 0.05), T(0.05, 1.12, 0.72), ST);
    for (const x of [CUT.trace, CUT.wheel]) {
      part(F.box(1.02, 0.5, 0.42, 0.05, 0.035), T(x + 0.02, 1.52, 0.43), ST);
      part(F.box(1.02, 0.44, 0.3, 0.05, 0.035), T(x + 0.02, 1.49, 0.94), CH);
      part(F.cyl(0.085, 0.36, 0.02, 16), mul(T(x + 0.02, 1.42, 1.22), RX(Math.PI / 2)), CH);
      part(F.extrude([[-0.42, -0.07], [-0.12, -0.13], [0.12, -0.13], [0.42, -0.07], [0.47, 0], [0.42, 0.07], [0.12, 0.13], [-0.12, 0.13], [-0.42, 0.07], [-0.47, 0]], [], 0.13, 0.04), mul(T(x + 0.02, 1.42, 1.42), RZ(x < 0 ? 0.5 : -0.35)), { a: BRASS, am: 1, ar: 0.17 });
    }
    part(F.tube(F.spline([[2.1, 1.12, 0.95], [2.5, 1.14, 1.35], [2.95, 1.3, 1.62]], 6), 0.075, 10), T(0, 0, 0), CH);
    part(F.lathe([[0.0001, -0.2], [0.1, -0.18], [0.19, -0.08], [0.2, 0.02], [0.17, 0.13], [0.08, 0.2], [0.0001, 0.21]], 24, 0.2), T(3.02, 1.34, 1.66), DK);

    /* on the counter: lamp, bell, a tin of keys, paint tins of tags */
    const LX = -7.4, neck = F.spline([[LX, 0.1, 2.0], [LX - 0.25, 1.6, 1.8], [LX - 0.05, 3.1, 1.9], [LX + 0.8, 3.75, 2.3], [LX + 1.55, 3.55, 2.7]], 9);
    one(F.lathe([[0.0001, 0], [0.75, 0], [0.8, 0.05], [0.78, 0.14], [0.3, 0.24], [0.12, 0.34], [0.0001, 0.34]], 40, 0.7), T(LX, 0, 2.0), { a: TEAL, ar: 0.2 });
    one(F.tube(neck, 0.07, 10), T(0, 0, 0), { a: NICKEL, am: 1, ar: 0.14 });
    const shade = mul(T(LX + 1.72, 3.3, 2.8), RZ(0.55), RX(-0.35));
    one(F.lathe([[0.16, 0.42], [0.2, 0.3], [0.36, 0.2], [0.68, -0.28], [0.7, -0.32], [0.66, -0.31], [0.34, 0.14], [0.0001, 0.2]], 40, 0.8), shade, { a: TEAL, ar: 0.18 });
    one(F.lathe([[0.0001, -0.3], [0.14, -0.26], [0.2, -0.14], [0.15, 0.02], [0.0001, 0.06]], 20, 0.1), shade, { a: [1, 0.86, 0.58], ar: 0.5, glow: 3.2 });
    // bell
    const bx = -5.7, bz = 3.9; one(F.lathe([[0.0001, 0], [0.62, 0], [0.66, 0.04], [0.64, 0.12], [0.5, 0.16], [0.0001, 0.17]], 40, 0.8), T(bx, 0, bz), DK);
    one(F.lathe([[0.55, 0.19], [0.57, 0.2], [0.55, 0.36], [0.46, 0.52], [0.3, 0.63], [0.1, 0.68], [0.0001, 0.68]], 44, 0.4), T(bx, 0, bz), { a: BRASS, am: 1, ar: 0.09 }); one(F.cyl(0.075, 0.22, 0.03, 20), T(bx, 0.76, bz), CH);
    // a tin full of keys, and coloured tag rings beside it
    const tx = 7.4, tz = 1.9; one(F.lathe([[0.0001, 0], [0.78, 0], [0.8, 0.03], [0.8, 1.5], [0.84, 1.54], [0.8, 1.58], [0.74, 1.5], [0.74, 0.4], [0.0001, 0.35]], 44, 0.7), T(tx, 0, tz), { a: YELL, ar: 0.25 });
    [['round', 0], ['old', 0], ['oval', 1], ['hex', 2], ['clover', 0], ['cap', 1], ['square', 2], ['dot', 1]].forEach(([f, ty], k) => {
      const a = k / 8 * Math.PI * 2, r = 0.44, b = batches[f], [met, ro] = metals[(k * 2 + 1) % 6], cap = caps[k % 8];
      b.b.set(b.n++, mul(T(tx + Math.cos(a) * r, 2.05 + ty * 0.16, tz + Math.sin(a) * r), RZ(-Math.cos(a) * 0.26), RX(Math.sin(a) * 0.26), RY(a * 1.7)), f === 'cap' || f === 'dot' ? { a: cap, am: 0, ar: 0.24, b: met, bm: 1, br: ro, pattern: 1, bits: BITS } : { a: met, am: 1, ar: ro, pattern: 1, bits: BITS });
    });
    const tags = g.batch(F.extrude(F.circle(0, 0, 0.34, 30), [F.circle(0, 0.2, 0.07, 14, true)], 0.07, 0.025), 14);
    for (let k = 0; k < 14; k++) { const a = rnd() * 6.3, l = k < 6 ? 0 : k < 11 ? 0.08 : 0.16; tags.set(k, mul(T(9.3 + Math.cos(a) * 0.55 * (l ? 0.6 : 1), 0.045 + l, 3.0 + Math.sin(a) * 0.5), RX(-Math.PI / 2 + (l ? 0.08 : 0)), RZ(rnd() * 6)), { a: caps[k % 8], ar: 0.22 }); }
    // brass chips that stay on the counter
    batches.chips = g.batch(F.extrude([[-0.05, -0.012], [0.05, -0.02], [0.03, 0.02], [-0.04, 0.014]], [], 0.01, 0.002), 320); batches.chips.n = 0;
    return true;
  }

  /* ---------- where the camera stands ---------- */
  const frame = () => {
    const asp = W / H, wide = clamp((asp - 0.9) / 1.6);
    const k = asp < 1.7 ? mix(1.0, 1, wide) : 1;
    const half = Math.tan(0.23), far = { eye: [0.55, 8, 18.5], to: [mix(-0.35, 0.35, wide), mix(3.1, 2.95, wide), 0], fov: 2 * Math.atan(half * (asp < 2 ? clamp(2 / asp, 1, 1.62) : 1)), focus: 16, lens: 3 };
    if (asp < 1.7) { far.to[1] = 3.6; far.fov = 2 * Math.atan(half * clamp(1.5 / asp, 1, 1.62)); }
    const near = { eye: [M.x + mix(1.3, 1.9, wide), mix(4.8, 4.3, wide), M.z + 9.4], to: [M.x + mix(0.4, -0.1, wide), 2.0, M.z + 0.7], fov: asp < 1.7 ? 2 * Math.atan(0.2 * clamp(1.7 / asp, 1, 1.8)) : 0.36, focus: 8.2, lens: 11 };
    return { far, near };
  };

  /* ---------- the copying, as one timeline in seconds ---------- */
  const END = 10.2, T1 = 1.25, T2 = 1.75, T3 = 5.9, T4 = 6.5;
  const inVice = (x, car, up) => mul(m0, T(x + car, up, CUT.z), RZ(Math.PI / 2));
  const carOf = (t) => -(0.86 + t);
  const settle = (p, dt) => { p.v += (-7.4 * Math.sin(p.a) - 0.55 * p.v) * dt; p.a += p.v * dt; p.w += (-14 * (p.t - (p.bend || 0.03)) - 1.6 * p.w) * dt; p.t += p.w * dt; };
  let car = { x: carOf(1.42), y: -0.35 }, spin = 0, speed = 0, copies = [], shake = 0;

  const say = (what) => box.dispatchEvent(new CustomEvent('shop', { detail: what }));
  const pose = (t) => { // everything that follows from the time alone
    const s = { home: true, orig: null, copy: null, cutX: 9, cam: 0, contact: false, bladeT: 1.42 };
    if (t == null) return s;
    s.cam = ease(t / 1.7) * (1 - ease((t - T4 - 0.15) / 1.5));
    const bt = t < T2 ? mix(1.42, 1.3, ease((t - T1) / 0.5)) : t < T3 ? mix(1.3, 0.02, (t - T2) / (T3 - T2)) : mix(0.02, 1.42, ease((t - T3) / 0.8));
    s.bladeT = bt; s.contact = t >= T2 && t < T3;
    const off = t < T2 ? mix(0.3, 0, ease((t - T1) / (T2 - T1))) : t < T3 ? 0 : 0.3 * ease((t - T3) / 0.3);
    car.x = carOf(bt); car.y = CUT.y - 0.17 + F.cutDepth(BITS, bt) * (t >= T2 - 0.2 && t < T3 + 0.05 ? 1 : 0) - off;
    s.cutX = t < T2 ? 9 : t < T3 ? bt : -1;
    s.home = t >= T4 + 1.35;
    return s;
  };
  const path = (a, b, t, lift) => { const e = ease(t); return [mix(a[0], b[0], e), mix(a[1], b[1], e) + Math.sin(e * Math.PI) * lift, mix(a[2], b[2], e) + Math.sin(e * Math.PI) * 1.6]; };

  const place = (dt) => {
    const t = play ? play.t : null, s = pose(t);
    if (t == null) { car.x += (carOf(1.42) - car.x) * Math.min(1, dt * 6); car.y += (CUT.y - 0.17 - 0.3 - car.y) * Math.min(1, dt * 6); }
    const jit = s.contact ? (rnd() - 0.5) * 0.012 : 0, cm = mul(m0, T(car.x + 1.52, car.y - (CUT.y - 0.17) + jit, 0));
    for (const p of batches.car) p.b.set(0, mul(cm, p.m), p.look);
    const vice = (x) => inVice(x, car.x, car.y + jit), hk = [HOOK.x, HOOK.y, 0.5];
    // the original: on its hook, in the air, or in the left vice
    const hangM = mul(T(HOOK.x, HOOK.y + 0.02, 0.46), RZ(hero.home.a), RX(hero.home.t), S(HS));
    let om = hangM;
    if (t != null && t < T4 + 1.35) {
      const v = vice(CUT.trace), vp = [v[3], v[7], v[11]];
      if (t < T1) { const p = path(hk, vp, t / T1, 0.7), e = ease(t / T1); om = mul(T(...p), RY(M.yaw * e + Math.sin(e * Math.PI) * 0.8), RZ(e * Math.PI / 2 + hero.home.a * (1 - e)), S(mix(HS, 1, e))); }
      else if (t < T4) om = v;
      else { const q = (t - T4) / 1.35, p = path(vp, hk, q, 0.9), e = ease(q); om = mul(T(...p), RY(M.yaw * (1 - e) - Math.sin(e * Math.PI) * 0.9), RZ((1 - e) * Math.PI / 2 - 0.32 * ease((q - 0.6) / 0.4)), S(mix(1, HS, e))); }
    }
    hero.b.set(0, om, { ...HERO, cutX: -1 });
    // the copies: one in the right vice (or flying out of it), the rest on the counter
    let n = 1;
    copies.forEach((c) => { hero.b.set(n++, c.m, { ...HERO, cutX: -1 }); });
    const bm = vice(CUT.wheel);
    if (play && play.out) { hero.b.set(n++, play.out.m, { ...HERO, cutX: -1 }); if (t > T4 + 2.3) hero.b.set(n++, mul(T(0, 0, (1 - ease((t - T4 - 2.3) / 0.8)) * 0), bm), { ...HERO, cutX: 9 }); }
    else hero.b.set(n++, bm, { ...HERO, cutX: t == null ? 9 : s.cutX });
    hero.b.n = n;
    const wm = mul(m0, T(CUT.wheel, CUT.y + 0.64, CUT.z));
    batches.wheel.set(0, mul(wm, RY(Math.PI / 2), RZ(spin))); batches.hub.set(0, mul(wm, T(0.1, 0, 0), RY(Math.PI / 2), RZ(spin)));
    hang.forEach((p) => p.b.set(p.id, mul(T(p.x, p.y, p.z), RY(p.yaw), RZ(p.a), RX(p.t), S(p.s))));
    return s;
  };

  /* ---------- the physics ---------- */
  const clink = (hit, x) => { if (hit > 0.5) box.dispatchEvent(new CustomEvent('clink', { detail: { hit, x } })); };
  const swing = (dt) => {
    let e = 0;
    for (const p of hang) { settle(p, dt); e = Math.max(e, Math.abs(p.v), Math.abs(p.a)); }
    for (let i = 1; i < hang.length; i++) { // neighbours on the same row and depth knock into each other
      const a = hang[i - 1], b = hang[i]; if (a.row !== b.row || a.k !== b.k || Math.abs(b.x - a.x) > COL * 1.1) continue;
      const gap = 0.2, over = a.a - b.a - gap; // a swings right (positive), b left
      if (over > 0) { a.a -= over / 2; b.a += over / 2; const rel = a.v - b.v; if (rel > 0) { const j = rel * 0.78; a.v -= j; b.v += j; a.w += j * 0.5; b.w -= j * 0.4; clink(rel, a.x); } }
    }
    for (let i = 0; i < hang.length; i++) { const p = hang[i]; if (p.k) continue; } // keys on one hook drag each other a little
    const byHook = swing.by || (swing.by = hang.reduce((m, p) => { const k = p.x + ',' + p.y; (m[k] = m[k] || []).push(p); return m; }, {}));
    for (const k in byHook) { const h = byHook[k]; for (let i = 1; i < h.length; i++) { const d = (h[i].v - h[i - 1].v) * 0.9 * dt; h[i].v -= d; h[i - 1].v += d; } }
    settle(hero.home, dt);
    return e;
  };
  const push = (x, y, vx, vy, r = 1.1) => {
    for (const p of hang) { const dx = p.x - x, dy = p.y - 1.0 - y, d = Math.hypot(dx, dy * 0.8); if (d < r) { const f = (1 - d / r); p.v += clamp(vx, -16, 16) * f * 0.42; p.w += clamp(Math.abs(vx) + Math.abs(vy), 0, 14) * f * 0.12 * (rnd() - 0.3); } }
    if (Math.hypot(HOOK.x - x, HOOK.y - 1.1 - y) < r) hero.home.v += clamp(vx, -14, 14) * 0.2; wake = 4;
  };
  const gust = (x, f) => { for (const p of hang) { const d = Math.abs(p.x - x); if (d < 5) p.v += (p.x < x ? -1 : 1) * f * (1 - d / 5) * (0.6 + rnd() * 0.8); } wake = 4; };

  const grind = (dt, s) => {
    if (s.contact) {
      const deep = F.cutDepth(BITS, s.bladeT), rate = 320 + deep * 2200;
      const at0 = at(m0, [CUT.wheel, CUT.y + 0.02, CUT.z + 0.03]);
      for (let k = rate * dt + rnd(); k > 1; k--) {
        const f = rnd(), a = M.yaw + (rnd() - 0.5) * 0.8, v = 4 + f * f * 11;
        sparks.push({ x: at0[0] + (rnd() - 0.5) * 0.08, y: at0[1] - deep * 0.3, z: at0[2] + rnd() * 0.05, vx: Math.sin(a) * v * 0.7 + (rnd() - 0.5) * 1.6, vy: (rnd() - 0.12) * v * 0.42, vz: Math.cos(a) * v * 0.95, h: 1, d: 0.55 + rnd() * 1.1, s: 0.006 + rnd() * 0.013 });
      }
    }
    for (const p of sparks) {
      p.vy -= 13 * dt; const k = 1 - 0.9 * dt; p.vx *= k; p.vz *= k; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.h -= dt / p.d;
      if (p.y < 0.02 && p.vy < 0 && p.z < 9) { p.y = 0.02; p.vy *= -0.42; p.vx *= 0.7; p.vz *= 0.7; if (rnd() < 0.1 && chips.length < 320 && p.z < 8.4) { const i = chips.length; chips.push(1); batches.chips.set(i, mul(T(p.x, 0.012, p.z), RY(rnd() * 6), RX(-Math.PI / 2 + (rnd() - 0.5) * 0.4), S(0.5 + rnd() * 0.8)), { a: BRASS, am: 1, ar: 0.25 }); } }
    }
    sparks = sparks.filter((p) => p.h > 0);
    if (sparks.length > 880) sparks.splice(0, sparks.length - 880);
  };

  const flyOut = (dt) => { // the copy leaves the vice, turns in the air and lands with a hop
    const o = play.out; o.t += dt; const [x, z, yaw] = rest[pile % rest.length], D = 1.15, q = Math.min(1, o.t / D);
    const p = [mix(o.a[0], x, q), 0, mix(o.a[2], z, q)]; p[1] = mix(o.a[1], 0.05, q) + 4 * q * (1 - q) * 1.9;
    let tip = (1 - q) * 1, turn = 0; const b = o.t - D;
    if (b > 0) { const h = b < 0.34 ? 1 - ((b - 0.17) / 0.17) ** 2 : b < 0.5 ? (1 - ((b - 0.42) / 0.08) ** 2) * 0.25 : 0; p[1] = 0.05 + h * 0.24; tip = 0; turn = h * 0.22; if (!o.hit) { o.hit = 1; clink(3, x); } }
    o.m = mul(T(...p), RY(-yaw + tip * 5.4), RX(-Math.PI / 2 * ease(q * 1.2) + turn + tip * 6.28 * 0), RZ(Math.PI / 2), T(0, 0.95 * ease(q * 1.5), 0));
    return b > 0.55;
  };

  const step = (dt) => {
    let s;
    if (play) {
      const a = play.t; play.t += dt; const b = play.t, pass = (x) => a < x && b >= x;
      if (pass(0.02)) { say('lift'); hero.home.v = 0; } if (pass(T1)) { clink(4, M.x); } if (pass(T2)) say('cut'); if (pass(T3)) say('done');
      if (pass(T4)) { const v = inVice(CUT.wheel, car.x, car.y); play.out = { t: -0.35, a: [v[3], v[7], v[11]], m: v }; }
      if (pass(T4 + 1.35)) { hero.home.a = -0.32; hero.home.v = -1.6; hero.home.t = 0.1; gust(HOOK.x, 1.9); clink(5, HOOK.x); say('back'); }
      if (play.out) { if (play.out.t < 0) { play.out.t += dt; play.out.m = inVice(CUT.wheel, car.x, car.y); if (play.out.t >= 0) { const v = play.out.m; play.out.a = [v[3], v[7], v[11]]; play.out.t = 0.001; } } else if (flyOut(dt) && !play.kept) { play.kept = true; say('copy'); } }
      const want = b > T1 && b < T3 + 0.1 ? 1 : 0; speed += (want - speed) * Math.min(1, dt * (want ? 5 : 2)); wake = 3;
      if (b >= END) { copies.push({ m: play.out.m }); if (copies.length > rest.length) copies.shift(); pile++; play = null; say('ready'); }
    } else speed += (0 - speed) * Math.min(1, dt * 2);
    spin -= speed * 34 * dt;
    const n = Math.max(1, Math.ceil(dt / 0.009)); let e = 0; for (let i = 0; i < n; i++) e = swing(dt / n);
    s = place(dt); grind(dt, s);
    if (e < 0.012 && !play && !sparks.length) wake -= dt; else wake = Math.max(wake, 0.5);
    return s;
  };

  const SUN = F.norm([-0.42, 0.78, 0.74]);
  let look = [0, 0], lookTo = [0, 0];
  const paint = (s) => {
    const { far, near } = frame(), k = s.cam; look = look.map((v, i) => v + (lookTo[i] - v) * 0.06);
    const drift = play && s.contact ? Math.sin(clock * 0.7) * 0.12 : 0;
    cam = { eye: mix3(far.eye, near.eye, k), to: mix3(far.to, near.to, k), fov: mix(far.fov, near.fov, k) }; cam.eye[0] += look[0] * 0.5 * (1 - k * 0.5) + drift; cam.eye[1] += look[1] * 0.25;
    const heat = s.contact ? 0.75 + rnd() * 0.5 : 0;
    g.draw({ cam, sun: SUN, sunCol: [1.75, 1.62, 1.42], lamp: [-5.6, 3.0, 3.0], lampCol: [5, 3.4, 1.7], spark: at(m0, [CUT.wheel, CUT.y + 0.05, CUT.z + 0.7]), sparkCol: [26 * heat, 12 * heat, 3.5 * heat], box: { at: [0.4, 3.6, 2], w: W / H > 2.1 ? 16.5 : 13, h: 8.4 }, lens: mix(far.lens, near.lens, k), focus: mix(far.focus, near.focus, k), vig: mix(0.35, 0.7, k), sparks, time: clock, near: 3, far: 60, exp: 0.8, glow: mix(0.22, 0.4, k) });
  };

  let calm = 1, late = 0; // on a slow machine the picture gets a little softer, never slower
  const fit = () => { const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1) * calm; W = Math.max(2, Math.round(r.width * d)); H = Math.max(2, Math.round(r.height * d)); g.size(W, H); wake = Math.max(wake, 0.3); };
  const tick = (now) => {
    raf = 0; const dt = Math.min(0.034, (now - last) / 1000 || 0.016); last = now; clock += dt;
    late = Math.max(0, late + (dt > 0.027 ? 1 : -0.5)); if (late > 45 && calm > 0.5) { calm *= 0.75; late = 0; fit(); }
    paint(step(dt)); ask();
  };
  const ask = () => { if (!still && !raf && seen && !document.hidden && (play || wake > 0)) raf = requestAnimationFrame(tick); };
  const run = (secs, fps = 60) => { let s; for (let i = 0; i < secs * fps; i++) { clock += 1 / fps; s = step(1 / fps); } return s; };

  // the first screen keeps a place for the controls until it is known whether the scene can be drawn
  const freeRoom = () => document.documentElement.classList.remove('shop-wait');
  const start = () => {
    try { if (!build()) { freeRoom(); return; } } catch (e) { freeRoom(); console.warn('The shop scene could not be drawn, so the still picture stays.', e); return; }
    fit(); new ResizeObserver(() => { fit(); if (still || !raf) paint(place(0)); ask(); }).observe(canvas);
    const api = window.Shop = {
      busy: () => !!play, copies: () => pile,
      cut() { if (play) return; play = { t: 0 }; last = performance.now(); ask(); },
      // draw one moment and hold it (used for the still picture, reduced motion and the share cards)
      hold(t) { play = { t: 0 }; run(t); paint(place(0)); },
      finish() { if (!play) return; run(END + 0.5 - play.t); sparks = []; paint(place(0)); },
      push, gust: (f) => { gust(-1, f); ask(); },
    };
    box.classList.add('is-live');
    if (still) { const q = new URLSearchParams(location.search).get('hold'); q ? api.hold(+q) : api.hold(box.dataset.hold ? +box.dataset.hold : 4.2); box.dispatchEvent(new CustomEvent('shop', { detail: 'still' })); return; }
    for (const p of hang) { p.v = (rnd() - 0.4) * 1.6; } // somebody has just been here
    let px = null;
    const to = (e) => { const r = canvas.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, q = g.ray(cam, x, y), k = (0.35 - q.o[2]) / q.d[2]; return { x: q.o[0] + q.d[0] * k, y: q.o[1] + q.d[1] * k, t: e.timeStamp, sx: x, sy: y }; };
    box.addEventListener('pointermove', (e) => { if (!cam) return; const p = to(e); lookTo = [p.sx * 2 - 1, 1 - p.sy * 2]; if (px) { const dt = Math.max(8, p.t - px.t) / 1000, n = Math.min(6, Math.ceil(Math.hypot(p.x - px.x, p.y - px.y) / 0.6)); for (let i = 1; i <= n; i++) push(mix(px.x, p.x, i / n), mix(px.y, p.y, i / n), (p.x - px.x) / dt / 1.6 / Math.sqrt(n), (p.y - px.y) / dt / 2 / n); } px = p; wake = 3; ask(); }, { passive: true });
    box.addEventListener('pointerleave', () => { px = null; lookTo = [0, 0]; });
    let sy = scrollY; addEventListener('scroll', () => { const d = scrollY - sy; sy = scrollY; if (seen && Math.abs(d) > 2) { for (const p of hang) { p.w += clamp(d, -60, 60) * 0.008 * rnd(); p.v += clamp(d, -60, 60) * 0.006 * (rnd() - 0.5); } wake = 3; ask(); } }, { passive: true });
    new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; if (seen) { last = performance.now(); wake = Math.max(wake, 1); ask(); } }).observe(canvas);
    document.addEventListener('visibilitychange', () => { last = performance.now(); ask(); });
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); box.classList.remove('is-live'); seen = false; });
    last = performance.now(); ask(); say('ready'); freeRoom();
  };
  // the words come first: build the scene once the page has been painted
  const soon = () => (still ? start() : (window.requestIdleCallback || setTimeout)(start, { timeout: 600 }));
  if (document.readyState === 'complete') soon(); else addEventListener('load', soon);
})();
