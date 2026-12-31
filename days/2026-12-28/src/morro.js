// The lighthouse of the Morro on its fortress and rocks, the lights of Havana, and Key West 145 km north.
// Metres. The tower stands at 0,0; north is -z, west is -x. The lamp is 44 m above the sea, as on the charts.
import { THREE, Batch, mat, lights, rng, vn, fbm, grid } from './kit.js';

export const LAMP = 44, KEY_WEST = -145000;
const FORT = [[-13, -15], [9, -22], [33, -9], [45, 22], [40, 62], [54, 104], [48, 150], [12, 160], [-7, 124], [-27, 113], [-19, 86], [-7, 72], [-7, 38], [-21, 24]];

function offset(poly, d) { // push a polygon outwards by d
  const n = poly.length; return poly.map((p, i) => { const a = poly[(i + n - 1) % n], b = poly[(i + 1) % n]; const e1 = [p[0] - a[0], p[1] - a[1]], e2 = [b[0] - p[0], b[1] - p[1]]; const l1 = Math.hypot(...e1), l2 = Math.hypot(...e2); const n1 = [e1[1] / l1, -e1[0] / l1], n2 = [e2[1] / l2, -e2[0] / l2]; const m = [n1[0] + n2[0], n1[1] + n2[1]], k = d / Math.max(0.35, (1 + n1[0] * n2[0] + n1[1] * n2[1])); return [p[0] + m[0] * k, p[1] + m[1] * k]; });
}
function along(poly, count) { // even points and smooth outward normals round a polygon
  const n = poly.length, len = poly.map((p, i) => Math.hypot(poly[(i + 1) % n][0] - p[0], poly[(i + 1) % n][1] - p[1])), tot = len.reduce((a, b) => a + b); let pts = [];
  for (let i = 0; i < count; i++) { let d = (i / count) * tot, k = 0; while (d > len[k]) { d -= len[k]; k++; } const a = poly[k], b = poly[(k + 1) % n], t = d / len[k]; pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
  for (let r = 0; r < 14; r++) pts = pts.map((p, i) => { const a = pts[(i + count - 1) % count], b = pts[(i + 1) % count]; return [(a[0] + b[0] + p[0] * 2) / 4, (a[1] + b[1] + p[1] * 2) / 4]; });
  return pts.map((p, i) => { const a = pts[(i + count - 3) % count], b = pts[(i + 3) % count], x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y); return { p, n: [y / l, -x / l] }; });
}

export function buildMorro(setPos) {
  const scene = new THREE.Scene(), g = new THREE.Group(), fx = new THREE.Scene(), fg = new THREE.Group(); scene.add(g); fx.add(fg);
  const flood = { value: [[-24, 11.5, 2, 1], [-22.5, 12, 36, 1.1], [-15, 11.5, 56, 0.9], [-34, 12, 100, 1.2], [-7.6, 21.4, -4.8, 0.95], [-6.8, 21.4, 7, 0.95]].map((a) => new THREE.Vector4(...a)) }, floodCol = { value: new THREE.Vector3(120, 64, 25) };
  const base = { setPos, flood, floodCol };
  const mats = {
    rock: mat({ color: '#8b8172', roughness: 0.95 }, 'rock', base), wall: mat({ color: '#a4937a', roughness: 0.92 }, 'ashlar', { ...base, block: [1.25, 0.55] }), shaft: mat({ color: '#cbbfa8', roughness: 0.85 }, 'ashlar', { ...base, round: 3.9, block: [0.95, 0.48], weather: 0.8 }),
    trim: mat({ color: '#d3c8b4', roughness: 0.8 }, 'plain', base), iron: mat({ color: '#1c2424', roughness: 0.45, metalness: 0.6 }, 'plain', base), dark: mat({ color: '#0b0c0c', roughness: 1 }, 'plain', base),
    dome: mat({ color: '#47322a', roughness: 0.42, metalness: 0.65 }, 'plain', base), lit: new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 2.6, 0.9) }), brass: mat({ color: '#b98b45', roughness: 0.25, metalness: 0.9, emissive: '#7a4a18', emissiveIntensity: 0.6 }, 'plain', base), city: mat({ color: '#6d6a66' }, 'city', { ...base, block: [4.2, 3.6], weather: 0.7 }),
  };
  const b = new Batch(), r = rng(77);

  // rock: a noisy skirt all round, then boulders in the wash
  const ring = along(offset(FORT, 3), 620), N = ring.length;
  const out = (i, y) => { const q = ring[((i % N) + N) % N], t = Math.min(1, Math.max(0, (y + 4) / 15.5)), x = q.p[0], z = q.p[1]; const tip = Math.exp(-((x + 2) ** 2 + (z + 20) ** 2) / 900); const big = fbm(x * 0.06, y * 0.08, z * 0.06, 3) - 0.42, mid = Math.abs(fbm(x * 0.22, y * 0.36, z * 0.22, 3) - 0.44), step = Math.floor(y / 1.9 + big * 5) * 0.8; return 1.5 + (13 + 10 * tip) * (1 - t) ** 1.5 + big * 17 * (1 - t * 0.55) - mid * 13 * (1 - t * 0.4) - step * 0.55 * (1 - t); };
  b.add('rock', grid(N, 34, (u, v) => { const i = Math.round(u * N), y = -4 + v * 15.5, q = ring[i % N], o = out(i, y); return [q.p[0] + q.n[0] * o, y + (fbm(q.p[0] * 0.3, y, q.p[1] * 0.3, 3) - 0.45) * 1.8, q.p[1] + q.n[1] * o]; }, true));
  b.add('rock', grid(N, 4, (u, v) => { const i = Math.round(u * N), q = ring[i % N], o = out(i, 11.5) - v * 9; return [q.p[0] + q.n[0] * o, 11.5 + (fbm(q.p[0] * 0.3, 11.5, q.p[1] * 0.3, 3) - 0.45) * 1.8 + v * 0.8, q.p[1] + q.n[1] * o]; }, true));
  for (let i = 0; i < 170; i++) {
    const west = i < 130, k = west ? Math.floor(N * (0.70 + r() * 0.42)) % N : Math.floor(r() * N), q = ring[k], o = out(k, 0) + r() * r() * 11 - 2.5, s = 0.7 + r() ** 3 * 3.4, geo = new THREE.IcosahedronGeometry(1, 3), p = geo.attributes.position, sd = r() * 90;
    for (let j = 0; j < p.count; j++) { const x = p.getX(j), y = p.getY(j), z = p.getZ(j), f = 0.62 + 0.75 * fbm(x * 1.3 + sd, y * 1.3, z * 1.3, 3); p.setXYZ(j, x * f, y * f * 0.72, z * f); }
    geo.computeVertexNormals(); b.add('rock', geo, { at: [q.p[0] + q.n[0] * o, -0.35 * s + r() * 0.5, q.p[1] + q.n[1] * o], rot: [r(), r() * 6, r()], scale: s });
  }

  // walls with a batter, a string course, a parapet with gun openings and sentry boxes
  const n = FORT.length, lo = offset(FORT, 2.6);
  const quad = (a, c, d, e) => { const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(new Float32Array([...a, ...c, ...d, ...a, ...d, ...e]), 3)); q.computeVertexNormals(); return q; };
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, A = FORT[i], B = FORT[j], a = lo[i], c = lo[j]; const len = Math.hypot(B[0] - A[0], B[1] - A[1]), ang = Math.atan2(B[1] - A[1], B[0] - A[0]);
    b.add('wall', quad([a[0], 6, a[1]], [A[0], 20.2, A[1]], [B[0], 20.2, B[1]], [c[0], 6, c[1]]));
    b.rod('trim', [A[0], 18.7, A[1]], [B[0], 18.7, B[1]], 0.42, { seg: 8 });
    const cnt = Math.max(1, Math.round(len / 6.2)), step = len / cnt, ux = (B[0] - A[0]) / len, uz = (B[1] - A[1]) / len;
    for (let k = 0; k < cnt; k++) { const m = (k + 0.5) * step, w = step - 1.7; b.box('wall', w, 1.7, 1.5, [A[0] + ux * m - uz * 0.75, 21.0, A[1] + uz * m + ux * 0.75], { rot: [0, -ang, 0] }); b.box('wall', step, 0.6, 1.5, [A[0] + ux * m - uz * 0.75, 20.4, A[1] + uz * m + ux * 0.75], { rot: [0, -ang, 0] }); }
  }
  const shape = new THREE.Shape(FORT.map(([x, z]) => new THREE.Vector2(x, -z))); b.add('wall', new THREE.ShapeGeometry(shape), { at: [0, 20.2, 0], rot: [-Math.PI / 2, 0, 0] });
  for (const i of [0, 9, 13, 1, 2, 5, 6]) { const [x, z] = offset(FORT, 0.5)[i]; b.cyl('trim', 0.12, 1.45, 2.4, [x, 19.6, z], { seg: 16 }); b.cyl('wall', 1.35, 1.3, 2.9, [x, 22.2, z], { seg: 18 }); b.cyl('trim', 1.55, 1.55, 0.25, [x, 23.7, z], { seg: 18 }); b.add('wall', new THREE.SphereGeometry(1.38, 18, 9, 0, 6.3, 0, 1.571), { at: [x, 23.8, z], scale: [1, 0.95, 1] }); b.add('trim', new THREE.SphereGeometry(0.24, 10, 8), { at: [x, 25.3, z] }); for (const a of [2.2, 3.14, 4.1]) b.box('dark', 0.12, 0.9, 0.3, [x + Math.cos(a) * 1.33, 22.6, z + Math.sin(a) * 1.33], { rot: [0, -a, 0] }); }
  // upper works behind the parapet
  for (const [x, z, w, d, h] of [[20, 46, 26, 34, 5.6], [24, 92, 30, 42, 7.4], [30, 134, 24, 26, 5], [16, 14, 14, 12, 4.2], [2, 100, 10, 18, 4.6]]) { b.box('wall', w, h, d, [x, 20.2 + h / 2, z]); b.box('wall', w + 0.7, 0.4, d + 0.7, [x, 20.3 + h, z]); b.box('wall', w, 0.8, 0.5, [x, 20.9 + h, z - d / 2]); b.box('wall', 0.5, 0.8, d, [x - w / 2, 20.9 + h, z]); for (let k = 0; k < Math.floor(d / 5); k++) { const zz = z - d / 2 + 2.6 + k * 5; b.box(r() > 0.5 ? 'lit' : 'dark', 0.2, 1.3, 0.8, [x - w / 2 - 0.02, 20.2 + h * 0.55, zz]); b.box('trim', 0.26, 0.16, 1.3, [x - w / 2 - 0.05, 20.2 + h * 0.55 + 0.78, zz]); } }
  b.rod('iron', [18, 27, 60], [18, 41, 60], 0.13); b.rod('iron', [14.5, 37, 60], [21.5, 37, 60], 0.07);

  // the tower
  const prof = [[5.3, 19.6], [5.3, 20.8], [4.95, 21.1], [4.55, 21.2], [4.15, 25], [3.72, 30.5], [3.4, 35.4], [3.24, 38.2]].map((p) => new THREE.Vector2(...p));
  b.add('shaft', new THREE.LatheGeometry(prof, 72)); b.add('trim', new THREE.LatheGeometry([[3.24, 38.1], [3.5, 38.3], [3.5, 38.55], [3.3, 38.7], [3.5, 39.0], [4.05, 39.5], [4.25, 39.6], [4.25, 39.95], [2.0, 39.96]].map((p) => new THREE.Vector2(...p)), 72));
  for (let i = 0; i < 28; i++) { const a = (i / 28) * 6.2832; b.box('trim', 0.5, 0.55, 0.2, [Math.cos(a) * 3.72, 39.2, Math.sin(a) * 3.72], { rot: [0, -a, 0] }); }
  for (const [a, y] of [[2.9, 23.4], [3.35, 28.2], [2.9, 33], [3.35, 36.6], [1.3, 26], [1.6, 32], [5.0, 30]]) { const R = 4.55 - (y - 21.2) * 0.077; b.box('dark', 0.35, 1.25, 0.62, [Math.cos(a) * (R - 0.05), y, Math.sin(a) * (R - 0.05)], { rot: [0, -a, 0] }); b.box('trim', 0.4, 0.2, 1.0, [Math.cos(a) * R, y + 0.74, Math.sin(a) * R], { rot: [0, -a, 0] }); b.box('trim', 0.4, 0.14, 1.0, [Math.cos(a) * R, y - 0.7, Math.sin(a) * R], { rot: [0, -a, 0] }); }
  const railing = (R, y, h, m) => { for (let i = 0; i < m; i++) { const a = (i / m) * 6.2832; b.rod('iron', [Math.cos(a) * R, y, Math.sin(a) * R], [Math.cos(a) * R, y + h, Math.sin(a) * R], i % 4 ? 0.02 : 0.045, { seg: 5 }); } for (const k of [0.35, 0.7, 1]) b.add('iron', new THREE.TorusGeometry(R, k === 1 ? 0.045 : 0.022, 6, 72), { at: [0, y + h * k, 0], rot: [Math.PI / 2, 0, 0] }); };
  railing(4.05, 39.95, 1.15, 56);
  b.add('trim', new THREE.LatheGeometry([[2.25, 39.9], [2.25, 41.5], [2.5, 41.6], [2.5, 41.8], [1.0, 41.81]].map((p) => new THREE.Vector2(...p)), 48)); b.box('iron', 0.1, 1.45, 0.8, [-2.22, 40.7, 0.6], { rot: [0, 0.28, 0] });
  const RL = 1.98, y0 = 41.8, y1 = 45.5; // lantern glass and its diamond bars
  for (const y of [y0, 43.03, 44.27, y1]) b.add('iron', new THREE.TorusGeometry(RL, y === y0 || y === y1 ? 0.075 : 0.034, 6, 56), { at: [0, y, 0], rot: [Math.PI / 2, 0, 0] });
  for (let i = 0; i < 12; i++) for (let k = 0; k < 3; k++) for (const s of [-1, 1]) { const a = (i / 12) * 6.2832, c = a + (s * 6.2832) / 24, h = (y1 - y0) / 3; const top = k % 2 ? a : c, bot = k % 2 ? c : a; b.rod('iron', [Math.cos(bot) * RL, y0 + k * h, Math.sin(bot) * RL], [Math.cos(top) * RL, y0 + (k + 1) * h, Math.sin(top) * RL], 0.026, { seg: 5 }); }
  b.add('dome', new THREE.LatheGeometry([[2.3, 45.4], [2.36, 45.55], [2.15, 45.75], [1.85, 46.25], [1.3, 46.75], [0.62, 47.05], [0.42, 47.2], [0.5, 47.5], [0.3, 47.85], [0.02, 47.95]].map((p) => new THREE.Vector2(...p)), 48)); b.rod('iron', [0, 47.9, 0], [0, 50, 0], 0.04); b.rod('iron', [-0.5, 49, 0], [0.5, 49, 0], 0.025);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.2832; b.rod('dome', [Math.cos(a) * 2.28, 45.6, Math.sin(a) * 2.28], [Math.cos(a) * 0.62, 47.08, Math.sin(a) * 0.62], 0.045, { seg: 5 }); }
  b.into(g, mats); g.getObjectByName('lit').castShadow = false;

  // the lens: rings of glass round a lamp, two bull's eyes a sixth of a turn apart
  const optic = new THREE.Group(); optic.position.y = 43.65; g.add(optic);
  const glass = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.1, 0.9, 0.55), transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
  const op = new Batch(); for (let k = -7; k <= 7; k++) { const y = k * 0.19, R = 0.98 - Math.abs(k) * 0.045; op.add('brass', new THREE.TorusGeometry(R, 0.014, 5, 40), { at: [0, y + 0.09, 0], rot: [Math.PI / 2, 0, 0] }); }
  for (const s of [-1, 1]) { const a = (s * Math.PI) / 6; for (let k = 1; k <= 5; k++) op.add('brass', new THREE.TorusGeometry(0.11 * k, 0.012, 5, 32), { at: [Math.sin(a) * 1.02, 0, -Math.cos(a) * 1.02], rot: [0, -a, 0] }); }
  op.cyl('brass', 0.75, 0.75, 0.12, [0, -1.55, 0]); op.cyl('brass', 0.2, 0.2, 0.5, [0, -1.75, 0]); op.into(optic, mats, false);
  const rings = []; for (let k = -7; k <= 7; k++) { const R = 0.98 - Math.abs(k) * 0.045; rings.push([R - 0.05, k * 0.19 - 0.08], [R + 0.06, k * 0.19], [R - 0.05, k * 0.19 + 0.08]); } const gl = new THREE.Mesh(new THREE.LatheGeometry(rings.map((p) => new THREE.Vector2(...p)), 48), glass); optic.add(gl);
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(60, 52, 36) })); optic.add(core);
  const pl = new THREE.PointLight('#ffd79a', 9, 14, 2); pl.position.set(0, 43.65, 0); g.add(pl);

  // the flash itself, seen from outside: a point that swells when a beam faces the reader
  const star = lights([[0, 43.65, 0, 1, 0.93, 0.74, 3, 1]], { px: 1.4 }); star.userData.u.uCurve.value = 1; star.material.fragmentShader = 'varying vec3 vC; varying float vK; void main(){ float r = length(gl_PointCoord - 0.5)*2.0; gl_FragColor = vec4(vC*vK*exp(-r*r*9.0), 0.0); }'; star.material.depthTest = false; fg.add(star);

  // Havana across the harbour mouth: the long curve of the Malecón
  const city = [], cb = new Batch(), bay = (t) => { const x = -430 - t * 5200; return [x, 330 + 420 * Math.sin(Math.min(1, t * 1.6) * 2.4) + t * 500]; };
  for (let i = 0; i < 230; i++) { const t = r() ** 1.5, [x, z] = bay(t), dz = r() * 420, h = 9 + r() * 16 + (r() > 0.93 ? 45 * r() + 20 : 0); cb.box('city', 16 + r() * 34, h, 16 + r() * 26, [x + (r() - 0.5) * 60, h / 2 + 2, z + 22 + dz], { rot: [0, (r() - 0.5) * 0.3, 0] }); }
  for (let i = 0; i < 60; i++) { const h = 7 + r() * 9; cb.box('city', 14 + r() * 24, h, 14 + r() * 20, [-90 + (r() - 0.5) * 900, h / 2 + 6 + r() * 10, 420 + r() * 700]); }
  cb.add('rock', grid(120, 3, (u, v) => { const [x, z] = bay(u); return [x, [-2, 4.6, 5, 9][Math.round(v * 3)], z + [-3, 0, 60, 700][Math.round(v * 3)]]; }));
  cb.into(g, mats, false);
  for (let i = 0; i < 420; i++) { const [x, z] = bay(i / 420); city.push([x, 8, z + 3, 1, 0.66, 0.3, 1.5, r()]); }
  for (let i = 0; i < 900; i++) { const t = r(), [x, z] = bay(t); const w = r(); city.push([x, 6 + r() * 40, z + 60 + r() * 1500, 1, w > 0.75 ? 0.95 : 0.7, w > 0.75 ? 0.85 : 0.36, 0.8 + r() * 1.6, r()]); }
  const havana = lights(city, { px: 1 }); havana.userData.u.uCurve.value = 1; fg.add(havana);

  // white water at the foot of the rock
  const S = 128, box = [-80, -90, 200, 300], sd = new Uint8Array(S * S), line = Array.from({ length: N }, (_, i) => { const q = ring[i], o = out(i, 0.2); return [q.p[0] + q.n[0] * o, q.p[1] + q.n[1] * o]; });
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const X = box[0] + ((x + 0.5) / S) * box[2], Z = box[1] + ((y + 0.5) / S) * box[3]; let m = 1e9; for (const p of line) { const d = (p[0] - X) ** 2 + (p[1] - Z) ** 2; if (d < m) m = d; } sd[y * S + x] = 255 * Math.max(0, 1 - Math.sqrt(m) / 16); }
  const shore = new THREE.DataTexture(sd, S, S, THREE.RedFormat); shore.magFilter = shore.minFilter = THREE.LinearFilter; shore.needsUpdate = true;

  const moon = new THREE.DirectionalLight('#bfe0de', 0.75); moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048); Object.assign(moon.shadow.camera, { left: -110, right: 110, top: 110, bottom: -110, near: 10, far: 700 }); moon.shadow.bias = -0.0006; moon.shadow.normalBias = 0.25; g.add(moon, moon.target); moon.target.position.set(0, 10, 50);
  scene.add(new THREE.HemisphereLight('#3b6166', '#0c1412', 0.55));
  return { scene, fx, groups: [g, fg], optic, core, star, havana, shore, shoreBox: box, moon, flood, setPos, points: [star, havana] };
}

export function buildKeyWest(setPos) {
  const scene = new THREE.Scene(), g = new THREE.Group(), fx = new THREE.Scene(), fg = new THREE.Group(); scene.add(g); fx.add(fg); const r = rng(5150), b = new Batch();
  const base = { setPos, flood: { value: [[-3.2, 5.2, 24, 1], [3.2, 5.2, 2, 1], [-3.2, 5.2, -20, 1], [-34, 6, -52, 1.6], [30, 6, -54, 1.6], [0, 7, -60, 1.6]].map((a) => new THREE.Vector4(...a)) }, floodCol: { value: new THREE.Vector3(34, 20, 8.6) } };
  const mats = { sand: mat({ color: '#a79673' }, 'grass', base), house: mat({ color: '#c9d2cc' }, 'plain', base), roof: mat({ color: '#6c7a7a', metalness: 0.4, roughness: 0.5 }, 'plain', base), wood: mat({ color: '#8d7a60' }, 'wood', base), city: mat({ color: '#a7a79f' }, 'city', { ...base, block: [4, 3.3], weather: 1.7 }), lit: new THREE.MeshBasicMaterial({ color: new THREE.Color(3.4, 1.9, 0.75) }), palm: mat({ color: '#3f5a38', side: THREE.DoubleSide }, 'plain', base), trunk: mat({ color: '#75654f' }, 'plain', base), hull: mat({ color: '#d5dbdb', roughness: 0.35 }, 'plain', base), iron: mat({ color: '#2a2f30', roughness: 0.6 }, 'plain', base) };
  const pts = [];
  b.add('sand', grid(200, 10, (u, v) => { const x = (u - 0.5) * 7000, z = -46 - v * 900; return [x, v < 0.06 ? -1.5 : 1.7 + vn(x * 0.03, 0, z * 0.03) * 0.9, z + (v < 0.2 ? vn(x * 0.02, 3, 0) * 26 - 13 + Math.abs(x) * 0.02 : 0)]; }));
  b.box('house', 260, 1.7, 1.2, [0, 1.2, -46]);
  // conch houses with porches
  for (let i = 0; i < 46; i++) { const row = i % 3, x = (i / 46 - 0.5) * 620 + (r() - 0.5) * 8, z = -72 - row * 34 - r() * 8, w = 8 + r() * 4, d = 9 + r() * 4, h = 5.4 + r() * 2.4; if (Math.abs(x) < 6 && row === 0) continue; b.box('house', w, h, d, [x, 2 + h / 2, z], { color: ['#fff', '#e8c9b4', '#bfe0d4', '#f3e3b2', '#d6dff0'][i % 5] });
    const rf = new THREE.CylinderGeometry(0.01, 1, 1, 4, 1); b.add('roof', rf, { at: [x, 2 + h + 1.4, z], rot: [0, Math.PI / 4, 0], scale: [w * 0.78, 2.8, d * 0.78] });
    b.box('roof', w + 0.6, 0.18, 2.4, [x, 2 + h * 0.52, z + d / 2 + 1.1]); for (let k = 0; k <= 4; k++) b.box('house', 0.16, h * 0.52, 0.16, [x - w / 2 + (k / 4) * w, 2 + h * 0.26, z + d / 2 + 2.1]);
    for (const [ox, oy] of [[-0.28, 0.26], [0.28, 0.26], [-0.28, 0.76], [0.02, 0.76], [0.3, 0.76]]) if (r() > 0.35) b.box('lit', 0.95, 1.4, 0.1, [x + ox * w, 2 + oy * h, z + d / 2 + 0.04]); pts.push([x, 5, z + d / 2 + 2.6, 1, 0.68, 0.34, 0.5, r()]); }
  for (let i = 0; i < 16; i++) { const h = 11 + r() * 13, x = (r() - 0.5) * 2400; b.box('city', 26 + r() * 46, h, 16, [x, h / 2 + 2, -200 - r() * 260]); }
  // radio mast, pier with lamps, boats
  b.rod('iron', [150, 2, -300], [150, 74, -300], 0.6); for (const y of [30, 52, 74]) pts.push([150, y, -300, 3, 0.18, 0.1, 2.2, r()]);
  for (let z = 34; z > -48; z -= 1) b.box('wood', 5.4, 0.14, 0.86, [0, 2.05 + (r() - 0.5) * 0.03, z], { color: ['#fff', '#d9d2c4', '#bfb6a6'][Math.floor(r() * 3)] });
  for (let z = 33; z > -48; z -= 6) for (const s of [-1, 1]) { b.cyl('wood', 0.2, 0.18, 5.6, [s * 2.55, 0.3, z], { seg: 10 }); b.rod('wood', [s * 2.55, 2.95, z], [s * 2.55, 2.95, z - 6], 0.05); }
  for (const [s, z] of [[-1, 24], [1, 2], [-1, -20], [1, -42]]) { b.rod('iron', [s * 2.6, 2, z], [s * 2.6, 5.6, z], 0.06); b.rod('iron', [s * 2.6, 5.6, z], [s * 1.9, 5.7, z], 0.05); b.add('lit', new THREE.SphereGeometry(0.17, 12, 8), { at: [s * 1.9, 5.55, z] }); pts.push([s * 1.9, 5.5, z, 5, 3.3, 1.5, 0.9, 1]); }
  for (let i = 0; i < 26; i++) { const side = i % 2 ? 1 : -1, x = side * (26 + r() * 150), z = -8 - r() * 34, l = 7 + r() * 6, h = 9 + r() * 7; const hg = new THREE.SphereGeometry(1, 16, 8, 0, 6.3, 1.571, 1.571); b.add('hull', hg, { at: [x, 0.9, z], rot: [0, r() * 0.6 - 0.3, 0], scale: [l / 2, 1.2, 1.4], color: ['#fff', '#c8d4e0', '#2f4454', '#e8e0d0'][i % 4] }); b.box('hull', l * 0.4, 0.7, 1.6, [x, 1.2, z]); b.rod('iron', [x, 1, z], [x, h, z], 0.05); b.rod('iron', [x, 2.4, z], [x + l * 0.4, 2.3, z], 0.05); b.rod('iron', [x, h, z], [x + l * 0.48, 1, z], 0.012, { seg: 3 }); b.rod('iron', [x, h, z], [x - l * 0.48, 1, z], 0.012, { seg: 3 }); pts.push([x, h + 0.2, z, 1.6, 1.6, 1.45, 0.45, r()]); }
  // palms
  const palm = (x, z, h) => { const lean = (r() - 0.3) * 2.2; let p = [x, 1.8, z]; for (let k = 1; k <= 7; k++) { const t = k / 7, q = [x + lean * t * t, 1.8 + h * t, z + lean * 0.3 * t * t]; b.rod('trunk', p, q, 0.19 - 0.08 * t, { seg: 7 }); p = q; } for (let f = 0; f < 13; f++) { const a = (f / 13) * 6.283 + r() * 0.3, L = 3.1 + r() * 1.1, up = 0.6 + r() * 0.9; b.add('palm', grid(8, 2, (u, v) => { const s = u * L, w = Math.sin(Math.min(1, u * 1.08) * 3.0) * 0.52 * (v - 0.5) * 2, y = up * Math.sin(u * 2.4) * 1.1 - u * u * 1.9 - Math.abs(v - 0.5) * 0.5 * u; return [p[0] + Math.cos(a) * s - Math.sin(a) * w, p[1] + y, p[2] + Math.sin(a) * s + Math.cos(a) * w]; })); } };
  for (let i = 0; i < 64; i++) palm((i / 64 - 0.5) * 520 + (r() - 0.5) * 7, -52 - r() * 14, 7 + r() * 5);
  b.into(g, mats, false);
  for (let i = 0; i < 130; i++) pts.push([(i / 130 - 0.5) * 1500, 6.4, -56 + Math.abs(i - 65) * 0.2, 2.6, 1.5, 0.62, 1.0, r()]);
  for (let i = 0; i < 1100; i++) { const w = r(); pts.push([(r() + r() + r() - 1.5) * 7600, 3 + r() * r() * 26, -60 - r() * 2600, w > 0.7 ? 1.2 : 1.5, w > 0.7 ? 1.25 : 0.95, w > 0.7 ? 1.2 : 0.45, 1.2 + r() * 1.8, r()]); }
  const town = lights(pts, { px: 1.15 }); fg.add(town);
  scene.add(new THREE.HemisphereLight('#4b6f74', '#11150f', 0.5)); const m = new THREE.DirectionalLight('#bfe0de', 0.5); m.position.set(-300, 420, 200); g.add(m);
  return { scene, fx, groups: [g, fg], points: [town], town, setPos };
}
