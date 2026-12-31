// Early evening on the Derwent: one yacht has caught a breeze, the one behind it has not.
import { THREE, Batch, mat, rng, vn, fbm, grid } from './kit.js';

const L = 30;
function hullPoint(u, v) { // u stern to bow, v port rail round the keel to starboard
  const half = 3.7 * (u < 0.5 ? 0.9 + 0.1 * Math.sin(u * Math.PI) : Math.pow(Math.max(0, 1 - Math.pow((u - 0.5) / 0.5, 2.3)), 0.72)), a = (v - 0.5) * Math.PI, c = Math.cos(a), s = Math.sin(a), top = 1.75 + 0.55 * u * u;
  return [-L * 0.46 + u * L, top - (top + 0.55 - 0.35 * u) * Math.pow(Math.max(0, c), 0.62), half * Math.sign(s) * Math.pow(Math.abs(s), 0.55)];
}
function sail(kind) { const nu = 18, nv = 30, g = grid(nu, nv, () => [0, 0, 0]); g.userData = { nu, nv, kind }; const n = (nu + 1) * (nv + 1), c = new Float32Array(n * 3).fill(1); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g; }
export function setSail(g, wind, t, side = 1) { // wind 0 hangs in folds, 1 is full
  const { nu, nv, kind } = g.userData, p = g.attributes.position; let i = 0;
  for (let b = 0; b <= nv; b++) for (let a = 0; a <= nu; a++, i++) {
    const s = a / nu, h = b / nv; let x, y, chord;
    if (kind === 'main') { chord = 12.6 * Math.pow(1 - h * 0.86, 0.82); x = 0.4 - s * chord; y = 3.6 + h * 40 - s * (1 - h) * 0.4; } else { const lx = 14.6 - 13.6 * h, ly = 2.6 + 37 * h; chord = 14.2 * (1 - h) + 0.25; x = lx - s * chord; y = ly + s * (1 - h) * 0.9; }
    const belly = Math.sin(Math.PI * Math.pow(s, 0.72)) * chord * 0.125 * (0.35 + 0.65 * Math.sin(Math.PI * (0.12 + h * 0.76)));
    const fold = (Math.sin(s * 9 + h * 5 + t * 0.7) * 0.22 + Math.sin(s * 17 - h * 11 + t * 1.1) * 0.10) * (1 - wind) * s * (1.2 - h * 0.6);
    const flick = Math.sin(t * 7 + h * 14) * 0.05 * wind * s * s; const z = side * (belly * (0.18 + 0.82 * wind) + s * chord * (0.10 + 0.20 * h) * wind) + fold + flick; p.setXYZ(i, x, y, z);
  }
  p.needsUpdate = true; g.computeVertexNormals();
}
function yacht(mats, tone, base) {
  const g = new THREE.Group(), b = new Batch(), r = rng(tone.seed);
  b.add('hull', grid(60, 28, (u, v) => hullPoint(u, v), true), { color: tone.hull }); b.add('deck', grid(40, 6, (u, v) => { const a = hullPoint(u, 0), c = hullPoint(u, 1); return [a[0], a[1] - 0.12 + 0.12 * Math.sin(v * Math.PI), a[2] + (c[2] - a[2]) * v]; }, true), { color: tone.deck });
  b.add('hull', grid(1, 10, (u, v) => { const q = hullPoint(0, v); return u < 0.5 ? q : [q[0], 1.7, q[2] * 0.02]; }), { color: tone.hull });
  b.add('deck', new THREE.SphereGeometry(1, 20, 8, 0, 6.3, 0, 1.571), { at: [1.8, 1.8, 0], scale: [4.6, 0.75, 1.5], color: tone.deck }); b.box('dark', 3.4, 0.24, 2.1, [2.5, 2.2, 0]);
  b.rod('spar', [0.7, 1.8, 0], [0.45, 45, 0], 0.17, { seg: 10 }); b.rod('spar', [0.4, 3.35, 0], [-12.6, 3.2, 0], 0.16, { seg: 8 }); for (const y of [13, 23, 33]) b.rod('spar', [0.55, y, -2.3 + y * 0.035], [0.55, y, 2.3 - y * 0.035], 0.05);
  for (const s of [-1, 1]) { b.rod('spar', [0.2, 1.9, s * 3.5], [0.55, 13, s * 1.85], 0.018); b.rod('spar', [0.55, 13, s * 1.85], [0.55, 23, s * 1.5], 0.016); b.rod('spar', [0.55, 23, s * 1.5], [0.5, 44, 0], 0.014); b.rod('spar', [-13.4, 1.8, s * 2.6], [0.45, 45, 0], 0.013); for (let i = 0; i < 11; i++) { const u = 0.03 + i * 0.09, q = hullPoint(u, s < 0 ? 0 : 1); b.rod('spar', [q[0], q[1], q[2]], [q[0], q[1] + 0.75, q[2]], 0.016); const n = hullPoint(u + 0.09, s < 0 ? 0 : 1); b.rod('spar', [q[0], q[1] + 0.73, q[2]], [n[0], n[1] + 0.73, n[2]], 0.009, { seg: 4 }); } }
  b.rod('spar', [14.7, 2.4, 0], [0.45, 41, 0], 0.02); b.rod('spar', [15.6, 2.35, 0], [13, 2.2, 0], 0.09);
  for (let i = 0; i < 17; i++) { const x = -12.5 + r() * 12, z = tone.lean * (1.1 + r() * 1.9), sit = r() > 0.5 ? 0 : 0.42; b.add('crew', new THREE.CapsuleGeometry(0.21, 0.55, 4, 10), { at: [x, 2.35 + sit, z], rot: [r() * 0.3, 0, r() * 0.3], color: tone.crew[i % tone.crew.length] }); b.add('crew', new THREE.SphereGeometry(0.135, 10, 8), { at: [x + 0.03, 2.93 + sit, z], color: i % 3 ? '#c99a78' : '#f2efe6' }); }
  for (const s of [-1, 1]) b.add('spar', new THREE.TorusGeometry(0.75, 0.03, 6, 24), { at: [-10.4, 2.7, s * 1.7], rot: [0, Math.PI / 2, 0] });
  b.into(g, mats); const main = new THREE.Mesh(sail('main'), tone.sail), jib = new THREE.Mesh(sail('jib'), tone.sail); main.castShadow = jib.castShadow = true; g.add(main, jib); g.userData = { main, jib }; return g;
}
export function buildHobart(setPos) {
  const scene = new THREE.Scene(), g = new THREE.Group(); scene.add(g); const base = { setPos };
  const mats = { hull: mat({ roughness: 0.22 }, 'plain', base), deck: mat({ roughness: 0.7 }, 'plain', base), dark: mat({ color: '#10161a', roughness: 0.2 }, 'plain', base), spar: mat({ color: '#1a1e20', roughness: 0.4 }, 'plain', base), crew: mat({ roughness: 0.8 }, 'plain', base), land: mat({ color: '#5b6248', roughness: 1 }, 'grass', base), house: mat({ roughness: 0.9 }, 'plain', base) };
  const sails = (c, k) => mat({ color: c, side: THREE.DoubleSide, roughness: 0.7 }, 'sail', { ...base, through: k });
  const a = yacht(mats, { seed: 3, hull: '#8e1f1c', deck: '#d8d4c9', sail: sails('#59606a', 0.34), crew: ['#c23a2c', '#23282c', '#d8d4c9'], lean: -1 }), b = yacht(mats, { seed: 8, hull: '#e9ecec', deck: '#b9c3c6', sail: sails('#f1e7d3', 0.4), crew: ['#1f5c86', '#e9ecec', '#1f5c86'], lean: 1 }); g.add(a, b);
  const bt = new Batch(), r = rng(19), hill = (x, z) => { const d = -z - 900; const m = 1180 * Math.exp(-(((x + 1500) / 2500) ** 2) - (((d - 6800) / 2300) ** 2)); return Math.max(-4, (fbm(x * 0.0011, 1, z * 0.0011, 5) - 0.28) * 620 * Math.min(1, d / 2600) + m * (0.82 + 0.4 * fbm(x * 0.0022, 7, z * 0.0022, 4)) + Math.min(d, 60) * 0.15); };
  bt.add('land', grid(260, 90, (u, v) => { const x = (u - 0.5) * 17000, z = -900 - v * v * 9000; return [x, hill(x, z), z + (v === 0 ? 0 : 0)]; }));
  for (let i = 0; i < 1500; i++) { const x = (r() + r() - 1) * 3800, d = r() * r() * 1500, z = -930 - d, w = 6 + r() * 9, h = 4 + r() * 5 + (r() > 0.96 ? 18 : 0); bt.box('house', w, h, 6 + r() * 7, [x, hill(x, z) + h / 2 - 1, z], { color: ['#efe6d4', '#d8c3a4', '#c9d0cf', '#b77f5f', '#e8ddc8'][i % 5], rot: [0, r(), 0] }); }
  bt.into(g, mats, false);
  const buoy = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.3, 2.9, 24), mat({ color: '#e8641c', roughness: 0.5 }, 'plain', base)); buoy.geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(buoy.geometry.attributes.position.count * 3).fill(1), 3)); buoy.position.set(44, 1.0, 14); g.add(buoy);
  const sun = new THREE.DirectionalLight('#ffd9a0', 3.0); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -90, right: 90, top: 90, bottom: -60, near: 10, far: 700 }); sun.shadow.bias = -0.001; sun.shadow.normalBias = 0.2; sun.target.position.set(0, 10, -20); g.add(sun, sun.target);
  scene.add(new THREE.HemisphereLight('#a9c4d6', '#6f6248', 1.15));
  return { scene, groups: [g], setPos, sun, live: true, a, b, buoy };
}
