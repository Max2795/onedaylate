// The room round the globe: wall, shelf, bench, tools. Everything is turned on a lathe or cut from boxes, in code.
import * as THREE from 'three';
import { ok, rng, RAD } from './util.js';

const V = (x, y) => new THREE.Vector2(x, y);
export const FLOOR = -1.66; // the bench top, with the middle of the globe at 0

export const paint = (c, rough = 0.6, extra = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: rough, ...extra });
export const brass = () => paint(ok(0.85, 0.125, 86), 0.22, { metalness: 0.62, envMapIntensity: 2 });
const canvas = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
export const lathe = (raw, mat, seg = 48) => { const pts = raw[0][1] > raw[raw.length - 1][1] ? [...raw].reverse() : raw, m = new THREE.Mesh(new THREE.LatheGeometry(pts.map((p) => V(...p)), seg), mat); m.castShadow = m.receiveShadow = true; return m; };
export const box = (w, h, d, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; };
export const rod = (r, len, mat, r2 = r, seg = 20) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r2, r, len, seg), mat); m.castShadow = m.receiveShadow = true; return m; };

/** Brass ring and red stand. The ring tilts with the globe and slides through the fork. */
export function makeStand() {
  const g = new THREE.Group(), b = brass(), red = paint(ok(0.53, 0.19, 30), 0.3);
  const fork = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.032, 16, 90, Math.PI), b); fork.rotation.z = Math.PI; fork.castShadow = true; g.add(fork);
  for (const s of [-1, 1]) { const k = rod(0.05, 0.15, b, 0.05, 24); k.rotation.z = Math.PI / 2; k.position.x = s * 1.165; g.add(k); const q = new THREE.Mesh(new THREE.SphereGeometry(0.062, 24, 16), red); q.position.x = s * 1.26; q.castShadow = true; g.add(q); }
  g.add(lathe([[0, -1.17], [0.075, -1.17], [0.08, -1.2], [0.05, -1.22], [0.05, -1.25]], b));
  const post = lathe([[0, -1.25], [0.06, -1.25], [0.1, -1.29], [0.1, -1.32], [0.055, -1.36], [0.05, -1.42], [0.09, -1.48], [0.2, -1.52], [0.42, -1.555], [0.6, -1.58], [0.645, -1.6], [0.655, -1.63], [0.64, FLOOR], [0, FLOOR]], red, 72); g.add(post);
  g.add(lathe([[0.655, -1.612], [0.668, -1.622], [0.668, -1.64], [0.655, -1.648]], b, 72));
  return g;
}
export function makeRing() {
  const t = canvas(2048, 64, (g, w, h) => { g.fillStyle = 'oklch(83% 0.125 86)'; g.fillRect(0, 0, w, h); g.fillStyle = 'oklch(30% 0.06 70)'; for (let i = 0; i < 360; i++) { const x = i / 360 * w, l = i % 10 === 0 ? 0.62 : i % 5 === 0 ? 0.42 : 0.24; g.fillRect(x, 0, i % 10 ? 1.4 : 2.6, h * l); } g.fillRect(0, h * 0.66, w, 2); });
  t.wrapS = THREE.RepeatWrapping;
  const s = new THREE.Shape(); s.absarc(0, 0, 1.135, 0, Math.PI * 2); const hole = new THREE.Path(); hole.absarc(0, 0, 1.055, 0, Math.PI * 2, true); s.holes.push(hole);
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.004, bevelSegments: 2, curveSegments: 120 }); geo.translate(0, 0, -0.015);
  const p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, Math.atan2(p.getY(i), p.getX(i)) / (Math.PI * 2) + 0.5, (Math.hypot(p.getX(i), p.getY(i)) - 1.055) / 0.08);
  const m = new THREE.Mesh(geo, paint(new THREE.Color(1, 1, 1), 0.3, { metalness: 0.3, map: t, envMapIntensity: 1.5 })); m.castShadow = true;
  const g = new THREE.Group(); g.add(m);
  for (const s2 of [-1, 1]) { const c = rod(0.02, 0.12, brass()); c.position.y = s2 * 1.07; g.add(c); const k = new THREE.Mesh(new THREE.SphereGeometry(0.036, 20, 14), brass()); k.position.y = s2 * 1.165; g.add(k); }
  return g;
}

/** Bench with its tools, in the same light as the globe. */
export function makeBench() {
  const g = new THREE.Group(), R = rng(3);
  const lino = canvas(1024, 1024, (c, w, h) => { c.fillStyle = 'oklch(75% 0.072 170)'; c.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { c.fillStyle = `oklch(${68 + R() * 14}% 0.066 ${166 + R() * 14} / 0.3)`; const r = 1 + R() * 5; c.fillRect(R() * w, R() * h, r * 3, r * 0.7); } c.strokeStyle = 'oklch(80% 0.04 172 / 0.3)'; for (let i = 0; i < 46; i++) { c.lineWidth = 0.6 + R(); c.beginPath(); const x = R() * w, y = R() * h; c.moveTo(x, y); c.lineTo(x + (R() - 0.5) * 300, y + (R() - 0.5) * 120); c.stroke(); } for (let i = 0; i < 16; i++) { const x = R() * w, y = R() * h, r = 3 + R() * 13; c.fillStyle = R() > 0.5 ? 'oklch(46% 0.09 240 / 0.3)' : 'oklch(60% 0.15 32 / 0.26)'; c.beginPath(); c.ellipse(x, y, r, r * 0.8, 0, 0, 7); c.fill(); } });
  lino.wrapS = lino.wrapT = THREE.RepeatWrapping; lino.repeat.set(7.3, 1.45);
  const top = box(44, 0.16, 7.8, paint(new THREE.Color(1, 1, 1), 0.62, { map: lino }), 0, FLOOR - 0.08, 2.1); g.add(top);
  const birch = paint(ok(0.83, 0.07, 78), 0.55); g.add(box(44, 0.5, 0.14, birch, 0, FLOOR - 0.23, 6.05)); g.add(box(44, 0.14, 0.1, birch, 0, FLOOR - 0.03, -1.82));
  // paste bucket and its brush
  const enamel = paint(ok(0.95, 0.012, 220), 0.22), blue = paint(ok(0.47, 0.12, 250), 0.25), glue = paint(ok(0.95, 0.03, 95), 0.35);
  const tools = new THREE.Group(); g.add(tools);
  const pot = new THREE.Group(); pot.add(lathe([[0, 0], [0.34, 0], [0.37, 0.03], [0.44, 0.62], [0.47, 0.64], [0.45, 0.66], [0.42, 0.62], [0.355, 0.1], [0, 0.1]], enamel)); pot.add(lathe([[0.44, 0.615], [0.478, 0.64], [0.455, 0.668], [0.43, 0.65]], blue)); pot.add(lathe([[0, 0.5], [0.405, 0.5]], glue));
  const brush = (len, col, w = 0.1) => { const q = new THREE.Group(); const h = lathe([[0, 0], [0.028, 0.01], [0.032, len * 0.3], [0.05, len * 0.72], [0.03, len * 0.95], [0, len]], paint(col, 0.35), 20); q.add(h); const f = box(w * 1.5, 0.16, w * 0.7, paint(ok(0.84, 0.01, 240), 0.3, { metalness: 0.9 }), 0, -0.07, 0); q.add(f); const hair = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.72, w * 0.5, 0.26, 16), paint(ok(0.45, 0.06, 60), 0.9)); hair.scale.z = 0.55; hair.position.y = -0.26; hair.castShadow = true; q.add(hair); return q; };
  const bb = brush(1.0, ok(0.56, 0.19, 30), 0.13); bb.position.set(0.12, 0.66, 0.05); bb.rotation.set(0.12, 0.4, -0.38); pot.add(bb); pot.position.set(1.3, FLOOR, 0.5); pot.scale.setScalar(0.8); tools.add(pot);
  // ink bottles
  [[ok(0.34, 0.1, 245), 1.72, -0.95, 0.9], [ok(0.55, 0.2, 28), 2.2, -1.25, 1], [ok(0.8, 0.14, 88), 2.25, 0.35, 0.85]].forEach(([c, x, z, s]) => { const b = new THREE.Group(); b.add(lathe([[0, 0], [0.19, 0], [0.21, 0.03], [0.21, 0.26], [0.17, 0.33], [0.1, 0.36], [0.095, 0.44], [0, 0.44]], paint(c, 0.12))); b.add(lathe([[0, 0.43], [0.125, 0.43], [0.125, 0.55], [0.1, 0.57], [0, 0.57]], paint(ok(0.3, 0.03, 240), 0.4))); const l = new THREE.Mesh(new THREE.CylinderGeometry(0.213, 0.213, 0.14, 30, 1, true, -0.8, 1.6), paint(ok(0.96, 0.02, 95), 0.8)); l.position.y = 0.14; b.add(l); b.position.set(x, FLOOR, z); b.scale.setScalar(s); tools.add(b); });
  // jar of brushes
  const jar = new THREE.Group(); jar.add(lathe([[0, 0], [0.24, 0], [0.26, 0.04], [0.25, 0.56], [0.27, 0.6], [0.235, 0.6], [0.225, 0.08], [0, 0.08]], paint(ok(0.72, 0.12, 62), 0.4)));
  [[0.1, 0.18, ok(0.47, 0.12, 250)], [-0.12, -0.2, ok(0.84, 0.13, 92)], [0.02, 0.05, ok(0.56, 0.19, 30)], [-0.05, 0.28, ok(0.62, 0.1, 165)]].forEach(([x, r, c], i) => { const q = brush(0.95, c, 0.055); q.rotation.set(0.1 * (i - 1.5), i, r); q.scale.y = -1; q.position.set(x, 1.16 + i * 0.05, (i - 1.5) * 0.06); q.children.forEach((m) => { m.material.side = THREE.DoubleSide; }); jar.add(q); }); jar.position.set(2.75, FLOOR, -0.35); tools.add(jar);
  // rolled sheets and a ruler
  const paper = paint(ok(0.965, 0.018, 95), 0.8); [[3.6, 0.13, -0.9, 0.35], [3.75, 0.13, -0.58, 0.3], [3.68, 0.34, -0.74, 0.32]].forEach(([x, y, z, r]) => { const q = rod(0.13, 2.0, paper); q.rotation.set(0, r, Math.PI / 2); q.position.set(x, FLOOR + y, z); tools.add(q); });
  const rule = canvas(1024, 64, (c, w, h) => { c.fillStyle = 'oklch(87% 0.1 90)'; c.fillRect(0, 0, w, h); c.fillStyle = 'oklch(30% 0.04 60)'; for (let i = 0; i <= 60; i++) c.fillRect(8 + i * 16.8, 0, 1.6, i % 10 === 0 ? 36 : i % 5 === 0 ? 27 : 17); });
  const rl = box(2.5, 0.03, 0.17, paint(new THREE.Color(1, 1, 1), 0.5, { map: rule }), 3.9, FLOOR + 0.015, 0.75); rl.rotation.y = 0.42; tools.add(rl);
  return { group: g, tools };
}

/** Wall, shelf, finished globes, strips drying on a string. Drawn into its own picture, so it can fall out of focus. */
export function makeWall(mapTexture, L) {
  const g = new THREE.Group(), R = rng(11), small = new THREE.Group();
  const add = (o, p = g) => { p.add(o); return o; };
  const wallT = canvas(1024, 1024, (c, w, h) => { c.fillStyle = 'oklch(93.5% 0.088 103)'; c.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { const x = R() * w, y = R() * h, r = 30 + R() * 120, q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, R() > 0.5 ? 'oklch(94% 0.08 104 / 0.14)' : 'oklch(87% 0.09 100 / 0.12)'); q.addColorStop(1, 'oklch(91% 0.088 103 / 0)'); c.fillStyle = q; c.fillRect(x - r, y - r, r * 2, r * 2); } });
  wallT.wrapS = wallT.wrapT = THREE.RepeatWrapping; wallT.repeat.set(4, 2);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(40, 20), paint(new THREE.Color(1, 1, 1), 0.95, { map: wallT })); wall.position.set(0, 2, -3.6); wall.receiveShadow = true; g.add(wall);
  const birch = paint(ok(0.84, 0.068, 78), 0.55), red = paint(ok(0.54, 0.19, 30), 0.35), navy = paint(ok(0.36, 0.08, 240), 0.4), b = brass();
  const shelf = new THREE.Group(); g.add(shelf);
  const plank = (y, x, w) => { add(box(w, 0.1, 0.85, birch, x, y, -3.1), shelf); for (const s of [-0.42, 0.42]) { add(box(0.07, 0.42, 0.07, birch, x + s * w, y - 0.25, -3.45), shelf); const d = add(box(0.06, 0.06, 0.72, birch, x + s * w, y - 0.24, -3.18), shelf); d.rotation.x = 0.62; } };
  const globeMat = (c) => paint(c, 0.45, { map: mapTexture });
  const mini = (x, y, r, c, rot, kind = 0) => { const q = new THREE.Group(); const s = add(new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), globeMat(c)), q); s.castShadow = s.receiveShadow = true; s.rotation.set(0.25, rot, 0.38, 'ZXY'); const ring = add(new THREE.Mesh(new THREE.TorusGeometry(r * 1.1, r * 0.035, 10, 60, Math.PI * 1.15), b), q); ring.rotation.z = -1.25; add(lathe([[0, -r * 1.1], [r * 0.07, -r * 1.1], [r * 0.06, -r * 1.35], [r * 0.14, -r * 1.42], [r * 0.5, -r * 1.58], [r * 0.52, -r * 1.64], [0, -r * 1.64]], kind ? navy : red, 40), q); q.position.set(x, y + 0.05 + r * 1.64, -3.08); add(q, shelf); return q; };
  const wide = L === 'wide';
  if (wide) {
    plank(1.28, 3.55, 6.6); plank(3.0, 4.2, 5.2);
    mini(0.82, 1.28, 0.36, ok(1, 0, 0), 1.2); mini(2.02, 1.28, 0.47, ok(0.95, 0.06, 60), -1.1, 1); mini(4.95, 1.28, 0.4, ok(0.93, 0.05, 210), 2.6); mini(2.5, 3.0, 0.5, ok(0.97, 0.03, 90), 0.2, 1); mini(5.9, 3.0, 0.42, ok(1, 0, 0), 4.2);
    // plaster balls waiting, books, a pot of rolled maps
    for (const [x, r] of [[3.05, 0.27], [3.56, 0.22], [3.95, 0.17]]) { const q = add(new THREE.Mesh(new THREE.SphereGeometry(r, 40, 28), paint(ok(0.965, 0.008, 90), 0.85)), shelf); q.position.set(x, 1.33 + r, -3.05); q.castShadow = q.receiveShadow = true; }
    let bx = 5.7; [[0.13, 0.78, navy], [0.16, 0.7, red], [0.1, 0.82, paint(ok(0.68, 0.1, 165), 0.6)], [0.18, 0.66, paint(ok(0.82, 0.13, 90), 0.6)], [0.12, 0.74, paint(ok(0.9, 0.02, 90), 0.7)]].forEach(([w, h, m]) => { add(box(w, h, 0.55, m, bx, 1.33 + h / 2, -3.1), shelf); bx += w + 0.015; });
    const pot = add(lathe([[0, 0], [0.24, 0], [0.3, 0.5], [0.33, 0.52], [0.28, 0.52], [0, 0.45]], paint(ok(0.63, 0.085, 180), 0.35)), shelf); pot.position.set(4.3, 3.05, -3.05); [[-0.1, 0.1], [0.08, -0.12], [0.02, 0.2]].forEach(([x, r], i) => { const q = add(rod(0.065, 1.15, paint(ok(0.96, 0.02, 95), 0.8)), shelf); q.position.set(4.3 + x, 3.7, -3.05 + i * 0.05); q.rotation.z = r; });
  } else {
    plank(0.05, 0, 7); mini(-2.12, 0.05, 0.33, ok(1, 0, 0), 1.2); mini(2.05, 0.05, 0.38, ok(0.95, 0.06, 60), -1.1, 1); mini(3.1, 0.05, 0.3, ok(0.93, 0.05, 210), 2.6); mini(-3.2, 0.05, 0.36, ok(0.97, 0.03, 90), 0.2, 1);
    for (const [x, r] of [[-1.5, 0.15], [-2.66, 0.14]]) { const q = add(new THREE.Mesh(new THREE.SphereGeometry(r, 40, 28), paint(ok(0.965, 0.008, 90), 0.85)), shelf); q.position.set(x, 0.1 + r, -3.05); q.castShadow = q.receiveShadow = true; }
    let bx = 1.18; [[0.11, 0.55, navy], [0.14, 0.5, red], [0.09, 0.6, paint(ok(0.68, 0.1, 165), 0.6)], [0.15, 0.48, paint(ok(0.82, 0.13, 90), 0.6)]].forEach(([w, h, m]) => { add(box(w, h, 0.5, m, bx, 0.1 + h / 2, -3.1), shelf); bx += w + 0.012; });
  }
  // the window is out of frame: only its light is here
  const frame = new THREE.Group(), dark = paint(ok(0.2, 0, 0), 1, { colorWrite: false, depthWrite: false }); const big = [[-6.5, 0, 9, 12], [6.5, 0, 9, 12], [0, 5.4, 4.4, 6], [0, -5.4, 4.4, 6]]; for (const [x, y, w, h] of big) frame.add(box(w, h, 0.05, dark, x, y, 0));
  for (const x of [-0.68, 0.68]) frame.add(box(0.09, 5, 0.05, dark, x, 0, 0)); for (const y of [-0.85, 0.85]) frame.add(box(4.2, 0.09, 0.05, dark, 0, y, 0));
  g.add(frame);
  g.traverse((o) => o.layers.set(1));
  return { group: g, frame, shelf };
}
