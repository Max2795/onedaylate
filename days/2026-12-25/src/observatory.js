// The telescope dome, its mountain and what is inside. Units are metres: the dome is 80 m high and 93 m across, a person is 1.75 m.
import * as THREE from 'three';
import { arch, beam, box, cyl, merge, instances, mat4, plated, rng, noise2, fbm2, ridge2, smooth, clamp, lerp, DEG, GLSL_NOISE } from './util.js';
import { createSky } from './sky.js';

const R = 46.5, CY = 33.5, SLIT = 21.5, V0 = -8 * DEG, V1 = 104 * DEG, FLOOR = 11.5, RB = Math.sqrt(R * R - (CY - FLOOR) ** 2);

export function groundHeight(x, z) {
  const r = Math.hypot(x, z), a = Math.atan2(z, x), edge = 104 + 26 * (fbm2(Math.cos(a) * 2.2 + 9, Math.sin(a) * 2.2 + 4, 3) - 0.5) * 2, t = Math.max(0, r - edge);
  if (t === 0) return 0;
  let h = -300 * (1 - Math.exp(-t / 330)) - 0.02 * Math.min(t, 1500);
  h += smooth(0, 260, t) * 120 * (ridge2(x / 420 + 3, z / 420 + 7, 6) - 0.36) + smooth(0, 60, t) * 9 * (fbm2(x / 34, z / 34, 4) - 0.5);
  h += smooth(1300, 5200, r) * 620 * Math.pow(ridge2(x / 2300 + 1.3, z / 2300 + 5.1, 6), 1.6);
  return h;
}

function terrain(low) {
  const NA = low ? 220 : 420, NR = low ? 130 : 230, pos = [], idx = [], col = [];
  for (let j = 0; j <= NR; j++) { const f = j / NR, r = f < 0.3 ? lerp(0, 150, f / 0.3) : 150 * Math.pow(9000 / 150, (f - 0.3) / 0.7);
    for (let i = 0; i < NA; i++) { const a = (i / NA) * 6.28318, x = Math.cos(a) * r, z = Math.sin(a) * r, h = groundHeight(x, z); pos.push(x, h, z); const v = 0.8 + 0.4 * fbm2(x / 160, z / 160, 4), k = fbm2(x / 900 + 5, z / 900, 3); col.push(0.40 * v + 0.04 * k, 0.262 * v, 0.175 * v - 0.03 * k); } }
  for (let j = 0; j < NR; j++) for (let i = 0; i < NA; i++) { const a = j * NA + i, b = j * NA + ((i + 1) % NA), c = a + NA, d = b + NA; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, metalness: 0, envMapIntensity: 0.7 });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW; ${GLSL_NOISE}
      float gr(vec2 p){ return ${low ? 'n2(p * .5) * .6 + n2(p * 2.1) * .3' : 'fbm2(p * .32) * .9 + n2(p * 2.6) * .22 + pow(n2(p * 1.15 + 40.), 7.) * .9'}; }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float rr = length(vW.xz); float ro = smoothstep(.45, .8, fbm2(vW.xz * .045)); diffuseColor.rgb *= .72 + .62 * ro; diffuseColor.rgb *= .84 + .32 * n2(vW.xz * 3.1);
        float lot = smoothstep(80., 74., rr + 4. * n2(vW.xz * .12)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.30, .245, .20) * (.82 + .3 * n2(vW.xz * .7)), lot * .8);
        float tr = abs(rr - 62.) ; float ruts = smoothstep(.5, .1, abs(tr - 1.1)) * lot; diffuseColor.rgb *= 1. - .3 * ruts * n2(vW.xz * .4);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { float dist = length(vViewPosition); float k = 1. / (1. + dist * .004); float e = .12 + dist * .0012; float h0 = gr(vW.xz), hx = gr(vW.xz + vec2(e, 0.)), hz = gr(vW.xz + vec2(0., e)); float rough = mix(1., .22, smoothstep(84., 70., length(vW.xz)));
          normal = normalize(normal + (viewMatrix * vec4(-(hx - h0) / e, 0., -(hz - h0) / e, 0.)).xyz * k * rough * .9); }`);
  };
  const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true; return mesh;
}

// A sphere cut like an orange along the slit, so every seam runs the way the doors run.
function shell(rad, inner) {
  const xs = [], vs = [], pos = [], uv = [], nor = [];
  for (let i = 0; i <= 13; i++) xs.push(-90 + (i / 13) * (90 - Math.asin(SLIT / rad) / DEG)); for (let i = 1; i <= 14; i++) xs.push(lerp(-Math.asin(SLIT / rad) / DEG, Math.asin(SLIT / rad) / DEG, i / 14)); for (let i = 1; i <= 13; i++) xs.push(lerp(Math.asin(SLIT / rad) / DEG, 90, i / 13));
  for (let i = 0; i <= 14; i++) vs.push(lerp(-90, -8, i / 14)); for (let i = 1; i <= 44; i++) vs.push(lerp(-8, 104, i / 44)); for (let i = 1; i <= 40; i++) vs.push(lerp(104, 270, i / 40));
  const P = (a, v) => { let x = rad * Math.sin(a * DEG), rr = rad * Math.cos(a * DEG), y = CY + rr * Math.sin(v * DEG), z = rr * Math.cos(v * DEG); if (y < FLOOR) { const h = Math.hypot(x, z) || 1, rb = Math.sqrt(rad * rad - (CY - FLOOR) ** 2); if (h < rb) { x *= rb / h; z *= rb / h; } y = FLOOR; } return [x, y, z]; };
  for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < vs.length - 1; j++) {
    const am = (xs[i] + xs[i + 1]) / 2, vm = (vs[j] + vs[j + 1]) / 2; if (Math.abs(rad * Math.sin(am * DEG)) < SLIT && vm > -8 && vm < 104) continue;
    const c = [[xs[i], vs[j]], [xs[i + 1], vs[j]], [xs[i + 1], vs[j + 1]], [xs[i], vs[j + 1]]], p = c.map(([a, v]) => P(a, v));
    if (p.every((q) => q[1] <= FLOOR + 1e-6)) continue;
    const order = inner ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3];
    for (const k of order) { const q = p[k], n = [q[0], q[1] - CY, q[2]].map((t) => (t / rad) * (inner ? -1 : 1)); pos.push(...q); nor.push(...n); uv.push(c[k][0] * DEG * rad, c[k][1] * DEG * rad); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); return g;
}

const shellY = (r, y) => Math.sqrt(Math.max(0, r * r - (y - CY) ** 2));

export function createObservatory(ctx) {
  const { renderer, low } = ctx;
  const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0x000000, 0.00022);
  const sky = createSky({ renderer, low, still: ctx.still, dry: ctx.dirty, stars: low ? 12000 : 30000, galaxy: { at: [-0.42, 0.42, -1], tilt: 0.98 }, pole: [-0.12, 0.44, 1] }); scene.add(sky.root);
  scene.add(terrain(low));

  const silver = plated({ color: 0xc9ccd0, metalness: 0.55, roughness: 0.42, envMapIntensity: 1.25 }, { panel: [2.6, 5.2], seam: 0.05, tone: 0.16, dust: 0.22 });
  const doorM = plated({ color: 0xd6d8da, metalness: 0.5, roughness: 0.4, envMapIntensity: 1.25 }, { panel: [3.6, 6.0], seam: 0.06, tone: 0.1, dust: 0.2 });
  const inside = plated({ color: 0x6d6a68, metalness: 0.35, roughness: 0.66, envMapIntensity: 0.35 }, { panel: [2.6, 2.6], seam: 0.09, tone: 0.3, dust: 0.1 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x8d9196, metalness: 0.7, roughness: 0.45, envMapIntensity: 0.9 });
  const darkSteel = new THREE.MeshStandardMaterial({ color: 0x35373a, metalness: 0.6, roughness: 0.55, envMapIntensity: 0.6 });
  const redSteel = new THREE.MeshStandardMaterial({ color: 0xa3161a, metalness: 0.25, roughness: 0.5, envMapIntensity: 0.7 });
  const white = new THREE.MeshStandardMaterial({ color: 0xdcdad4, metalness: 0.15, roughness: 0.5 });
  const concrete = plated({ color: 0x9a948c, metalness: 0, roughness: 0.92, envMapIntensity: 0.8 }, { panel: [4.4, 3.4], seam: 0.04, tone: 0.16, dust: 0.5 });
  const lampW = new THREE.MeshBasicMaterial({ color: new THREE.Color(9, 5.4, 2.4) }), lampR = new THREE.MeshBasicMaterial({ color: new THREE.Color(10, 0.5, 0.25) }), lampC = new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 4.6, 4) });
  const add = (parent, geo, mat, cast = true, rec = true) => { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = rec; parent.add(m); return m; };

  // ---------- the part that stands still ----------
  const base = new THREE.Group(); scene.add(base);
  { const ring = new THREE.CylinderGeometry(43.6, 44.2, 9.4, 96, 1, true); { const u = ring.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 275, u.getY(i) * 9.4); } ring.translate(0, 4.7, 0); add(base, ring, concrete);
    const cap = new THREE.RingGeometry(39.5, 47.2, 96); cap.rotateX(-Math.PI / 2); cap.translate(0, 9.9, 0); add(base, merge([cap, new THREE.CylinderGeometry(47.2, 47.2, 0.5, 96, 1, true).translate(0, 9.65, 0), new THREE.RingGeometry(43.6, 47.2, 96).rotateX(Math.PI / 2).translate(0, 9.4, 0)]), concrete);
    const pil = [], win = [], red = [], rail = [], bracket = []; for (let i = 0; i < 48; i++) { const a = (i / 48) * 6.28318; pil.push(mat4(Math.sin(a) * 44, 4.7, Math.cos(a) * 44, 0, a)); bracket.push(mat4(Math.sin(a) * 45.4, 8.6, Math.cos(a) * 45.4, 0, a)); }
    base.add(Object.assign(instances(box(0.9, 9.4, 0.9), concrete, pil), { castShadow: true, receiveShadow: true })); base.add(instances(box(0.35, 1.5, 3), concrete, bracket));
    for (let i = 0; i < 48; i++) { const a = ((i + 0.5) / 48) * 6.28318; if (i % 3 !== 1 && !(a > 0.2 && a < 0.62)) win.push(mat4(Math.sin(a) * 43.85, 6.2, Math.cos(a) * 43.85, 0, a)); if (i % 4 === 0) red.push(mat4(Math.sin(a) * 47.1, 10.9, Math.cos(a) * 47.1, 0, a)); }
    base.add(instances(box(1.7, 1.1, 0.25), lampW, win.filter((_, i) => i % 5 < 2))); base.add(instances(box(1.7, 1.1, 0.25), darkSteel, win.filter((_, i) => i % 5 >= 2)));
    base.add(instances(new THREE.SphereGeometry(0.16, 8, 6), lampR, red));
    for (let i = 0; i < 150; i++) { const a = (i / 150) * 6.28318; rail.push(mat4(Math.sin(a) * 47, 10.5, Math.cos(a) * 47, 0, a)); } base.add(instances(box(0.07, 1.2, 0.07), steel, rail));
    for (const y of [10.55, 11.1]) { const t = new THREE.TorusGeometry(47, 0.04, 5, 160); t.rotateX(Math.PI / 2); t.translate(0, y, 0); add(base, t, steel, false, false); }
    // The 36 sets of wheels, fixed upside down: the track above rolls over them.
    const box36 = [], wh = [], glow = []; for (let i = 0; i < 36; i++) { const a = (i / 36) * 6.28318, r = RB + 0.4; box36.push(mat4(Math.sin(a) * r, 0, Math.cos(a) * r, 0, a)); for (const k of [-0.0165, 0.0165]) wh.push([a + k, r]); glow.push(mat4(Math.sin(a + 0.087) * (r - 1.4), 10.7, Math.cos(a + 0.087) * (r - 1.4), 0, a + 0.087)); }
    { const side = new THREE.Shape(); side.moveTo(-1.5, 10.86); side.lineTo(1.5, 10.86); side.lineTo(1.22, 10.12); side.lineTo(0.5, 9.94); side.lineTo(-0.5, 9.94); side.lineTo(-1.22, 10.12); side.closePath(); const g = []; for (const z of [-0.62, 0.5]) g.push(new THREE.ExtrudeGeometry(side, { depth: 0.12, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1 }).translate(0, 0, z)); g.push(box(0.34, 0.5, 1.0, 0, 10.4, 0), box(3.3, 0.12, 1.7, 0, 9.98, 0), box(0.7, 0.55, 0.6, 1.95, 10.3, 0.1)); const bg = merge(g); base.add(Object.assign(instances(bg, redSteel, box36), { castShadow: true, receiveShadow: true })); const bo = []; for (const x of [-1.2, -0.68, 0.68, 1.2, 0]) bo.push(cyl(0.05, 0.05, 0.06, 8).rotateX(Math.PI / 2).translate(x, 10.32 + (x ? 0.32 : 0), 0.65)); for (const x of [-0.68, 0.68]) bo.push(cyl(0.13, 0.13, 0.12, 16).rotateX(Math.PI / 2).translate(x, 10.68, 0.66)); base.add(instances(merge(bo), white, box36)); }
    const wheel = merge([new THREE.CylinderGeometry(0.55, 0.55, 0.62, 40).rotateX(Math.PI / 2), new THREE.TorusGeometry(0.5, 0.05, 8, 40).translate(0, 0, 0.31)]), spokes = []; for (let k = 0; k < 6; k++) { const a = k * 1.0472; spokes.push(cyl(0.085, 0.085, 0.03, 12).rotateX(Math.PI / 2).translate(Math.cos(a) * 0.32, Math.sin(a) * 0.32, 0.325)); }
    const wheelSets = [instances(wheel, steel, wh.map(() => mat4(0, 0, 0))), instances(merge(spokes), darkSteel, wh.map(() => mat4(0, 0, 0)))]; wheelSets.forEach((m) => { m.frustumCulled = false; base.add(m); }); base.userData.roll = (yaw) => { const m = new THREE.Matrix4(), rz = new THREE.Matrix4().makeRotationZ((-yaw * RB) / 0.55); wh.forEach(([a, r], i) => { m.copy(mat4(Math.sin(a) * r, 10.72, Math.cos(a) * r, 0, a)).multiply(rz); wheelSets.forEach((w) => w.setMatrixAt(i, m)); }); wheelSets.forEach((w) => { w.instanceMatrix.needsUpdate = true; }); }; base.userData.roll(0);
    base.add(instances(box(3.4, 0.16, 0.1), lampW, glow));
    // The big door at ground level, and the light on the gravel.
    const g = new THREE.Group(); g.rotation.y = 0.41; base.add(g);
    add(g, merge([box(0.8, 7.4, 1.4, -4.9, 3.7, 44.5), box(0.8, 7.4, 1.4, 4.9, 3.7, 44.5), box(10.6, 0.9, 1.6, 0, 7.8, 44.5)]), darkSteel); add(g, box(9, 3.4, 0.2, 0, 5.7, 44.5), silver);
    add(g, box(9, 4, 0.1, 0, 2, 44.1), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.9, 1.65, 0.72) }), false, false); add(g, merge([box(0.12, 4, 0.2, -1.5, 2, 44.2), box(0.12, 4, 0.2, 1.5, 2, 44.2), box(1.1, 2.1, 0.2, -3.1, 1.05, 44.25), box(1.6, 1.1, 0.2, 2.9, 0.55, 44.25)]), darkSteel);
    for (const x of [-5.6, 5.6]) add(g, box(0.4, 0.25, 0.4, x, 6.6, 45.6), lampW, false, false);
    const spill = new THREE.SpotLight(0xffb066, 1500, 60, 0.85, 0.9, 1.6); spill.position.set(0, 4.5, 43); spill.target.position.set(0, 0, 58); g.add(spill, spill.target);
    // The person by the door.
    const coat = new THREE.MeshStandardMaterial({ color: 0xd1231c, roughness: 0.8 }), dark = new THREE.MeshStandardMaterial({ color: 0x1b1c20, roughness: 0.9 }), skin = new THREE.MeshStandardMaterial({ color: 0xb98560, roughness: 0.7 });
    const man = new THREE.Group(); man.position.set(1.2, 0, 50.5); man.rotation.y = 2.75; g.add(man);
    add(man, merge([new THREE.CapsuleGeometry(0.1, 0.72, 4, 10).translate(-0.12, 0.45, 0), new THREE.CapsuleGeometry(0.1, 0.72, 4, 10).translate(0.12, 0.45, 0), box(0.16, 0.1, 0.32, -0.12, 0.05, 0.06), box(0.16, 0.1, 0.32, 0.12, 0.05, 0.06)]), dark);
    { const torso = new THREE.CapsuleGeometry(0.21, 0.42, 6, 14); torso.scale(1.05, 1, 0.72); torso.translate(0, 1.16, 0); const arm = (s) => { const a = new THREE.CapsuleGeometry(0.065, 0.5, 4, 8); a.rotateZ(s * 0.16); a.translate(s * 0.3, 1.13, 0.02); return a; }; add(man, merge([torso, arm(1), arm(-1)]), coat); }
    add(man, new THREE.SphereGeometry(0.115, 16, 12).translate(0, 1.6, 0.02), skin); { const h = new THREE.SphereGeometry(0.145, 16, 10, 0, 6.3, 0, 1.75); h.rotateX(-0.45); h.translate(0, 1.645, -0.01); add(man, h, white); }
    add(man, new THREE.SphereGeometry(0.035, 8, 6).translate(0, 1.71, 0.13), lampC, false, false); base.userData.man = man; const mate = man.clone(); mate.position.set(Math.sin(-0.075) * 44.9, 9.92, Math.cos(-0.075) * 44.9); mate.rotation.y = 2.5; base.add(mate);
  }
  // Yard: service building, containers, lamp masts, two pickups, a mobile crane.
  { const y = new THREE.Group(); scene.add(y); const b = [], w = [], d = [];
    b.push(box(34, 7, 15, 66, 3.5, 6, 0.32), box(15, 10.5, 13, 78, 5.2, -8, 0.32), box(11, 5, 11, 56, 2.5, -26, 0.5)); for (let i = 0; i < 9; i++) w.push(mat4(66 + (i - 4) * 3.5 * Math.cos(0.32) + 7.6 * Math.sin(0.32), 4.1, 6 - (i - 4) * 3.5 * Math.sin(0.32) + 7.6 * Math.cos(0.32), 0, 0.32)); for (const g of b) { const u = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, p.getX(i) + p.getZ(i), p.getY(i)); }
    add(y, merge(b), concrete); y.add(instances(box(1.9, 1.3, 0.2), lampW, w.filter((_, i) => [0, 1, 3, 6, 7].includes(i)))); y.add(instances(box(1.9, 1.3, 0.2), darkSteel, w.filter((_, i) => ![0, 1, 3, 6, 7].includes(i))));
    d.push(box(12, 2.6, 2.4, -61, 1.3, 22, 1.1), box(12, 2.6, 2.4, -61, 3.95, 22, 1.1), box(6, 2.6, 2.4, -66, 1.3, 33, 0.9)); add(y, merge(d), redSteel); add(y, merge([box(12, 2.6, 2.4, -57, 1.3, 30, 1.18), box(6, 2.6, 2.4, 47, 1.3, 40, 0.2)]), white);
    const mast = [], bulbs = []; for (const [x, z] of [[-70, 40], [-30, 74], [28, 80], [70, 44], [86, 0], [-84, -8], [0, -84], [52, -66], [-52, -66]]) { mast.push(cyl(0.09, 0.15, 9, 6, x, 4.5, z)); const a = Math.atan2(-x, -z); mast.push(box(0.12, 0.12, 1.6, x + Math.sin(a) * 0.8, 9, z + Math.cos(a) * 0.8, a)); bulbs.push(mat4(x + Math.sin(a) * 1.5, 8.88, z + Math.cos(a) * 1.5)); } add(y, merge(mast), darkSteel); y.add(instances(new THREE.SphereGeometry(0.2, 8, 6), lampW, bulbs));
    const truck = (x, z, r, m) => { const t = new THREE.Group(); t.position.set(x, 0, z); t.rotation.y = r; y.add(t); add(t, merge([box(1.8, 0.7, 5.1, 0, 0.85, 0), box(1.65, 0.75, 1.9, 0, 1.5, 0.35)]), m); const wl = []; for (const a of [-0.85, 0.85]) for (const c of [-1.6, 1.6]) { const k = new THREE.CylinderGeometry(0.4, 0.4, 0.28, 14); k.rotateZ(Math.PI / 2); k.translate(a, 0.4, c); wl.push(k); } add(t, merge(wl), darkSteel); add(t, merge([box(0.3, 0.16, 0.06, -0.6, 0.95, 2.57), box(0.3, 0.16, 0.06, 0.6, 0.95, 2.57)]), lampC, false, false); add(t, merge([box(0.3, 0.14, 0.06, -0.65, 0.95, -2.57), box(0.3, 0.14, 0.06, 0.65, 0.95, -2.57)]), lampR, false, false); return t; };
    truck(30, 57, -0.7, white); truck(36, 54, -0.6, redSteel); truck(-44, 50, 2.1, white);
    // mobile crane
    const c = new THREE.Group(); c.position.set(-58, 0, 2); c.rotation.y = 0.9; y.add(c); const cr = [box(2.6, 1.4, 9, 0, 1.4, 0), box(2.4, 2, 2.2, 0, 3, 3.2)]; add(c, merge(cr), redSteel); const jib = [], A = [0, 3, -2], B = [0, 38, 12]; for (const [dx, dy] of [[-0.6, 0], [0.6, 0], [0, 0.9]]) jib.push(beam([A[0] + dx, A[1] + dy, A[2]], [B[0] + dx * 0.4, B[1] + dy * 0.4, B[2]], 0.13)); for (let i = 0; i < 22; i++) { const f = i / 22, g = (i + 1) / 22, p = (t, dx, dy) => [dx * (1 - 0.6 * t), lerp(A[1], B[1], t) + dy * (1 - 0.6 * t), lerp(A[2], B[2], t)]; jib.push(beam(p(f, -0.6, 0), p(g, 0.6, 0), 0.07), beam(p(f, 0.6, 0), p(g, 0, 0.9), 0.07), beam(p(f, 0, 0.9), p(g, -0.6, 0), 0.07)); } jib.push(beam(B, [0, 20, 12], 0.05)); add(c, merge(jib), white); const tip = add(c, new THREE.SphereGeometry(0.3, 8, 6).translate(...B), lampR, false, false); tip.position.y = 0.6; }
  // The road down the mountain with a car climbing it.
  const roadAt = (s) => { const a = 2.62 + s * 3.4, r = 104 + s * 900; return [Math.cos(a) * r, Math.sin(a) * r]; };
  { const p = [], n = [], ix = [], N = 220; for (let i = 0; i <= N; i++) { const s = i / N, [x, z] = roadAt(s), [x2, z2] = roadAt(s + 0.002), L = Math.hypot(x2 - x, z2 - z), ox = -(z2 - z) / L, oz = (x2 - x) / L; for (const k of [-3, 3]) { const X = x + ox * k, Z = z + oz * k; p.push(X, Math.max(groundHeight(X, Z), groundHeight(x, z)) + 0.9, Z); n.push(0, 1, 0); } if (i < N) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2, a, a + 2, a + 1, a + 1, a + 2, a + 3); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(ix); add(scene, g, new THREE.MeshStandardMaterial({ color: 0x4a3a2e, roughness: 1 }), false); }
  const car = new THREE.Group(); scene.add(car); add(car, merge([new THREE.SphereGeometry(0.5, 8, 6).translate(-0.8, 1, 0), new THREE.SphereGeometry(0.5, 8, 6).translate(0.8, 1, 0)]), lampC, false, false);

  // ---------- the part that turns ----------
  const dome = new THREE.Group(); scene.add(dome);
  add(dome, shell(R, false), silver); add(dome, shell(R - 1.3, true), inside);
  { const skirt = new THREE.CylinderGeometry(RB + 1.1, RB + 1.1, 0.9, 128, 1, false); skirt.translate(0, FLOOR + 0.2, 0); const u = skirt.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 265, u.getY(i)); add(dome, skirt, doorM); const mk = []; for (let i = 0; i < 180; i++) { const a = (i / 180) * 6.28318, q = RB + 1.12; mk.push(mat4(Math.sin(a) * q, FLOOR + (i % 5 ? 0.02 : 0.12), Math.cos(a) * q, 0, a, 0, 1, i % 5 ? 1 : 1.7, 1)); } dome.add(instances(box(0.07, 0.32, 0.03), redSteel, mk)); const rail = new THREE.CylinderGeometry(RB + 0.75, RB + 0.75, 0.16, 160, 1, false); rail.translate(0, FLOOR - 0.15, 0); add(dome, rail, steel); }
  const at = (v, r) => [CY + r * Math.sin(v), r * Math.cos(v)];
  // slit frame, sills, ribs, walkways
  { const f = []; for (const s of [-1, 1]) { const a = s * SLIT, b = s * (SLIT + 1.7); f.push(arch(Math.min(a, b), Math.max(a, b), 39.4, 47.4, V0 - 0.03, V1 + 0.04, 60, CY)); }
    { const [y, z] = at(V0, 44.5); f.push(box(2 * SLIT + 3.4, 2.4, 5.6, 0, y - 1.2, z)); } { const [y, z] = at(V1, 44); const g = box(2 * SLIT + 3.4, 5.6, 2, 0, 0, 0); g.rotateX(-(V1 - Math.PI / 2)); g.translate(0, y, z - 0.8); f.push(g); } add(dome, merge(f), doorM);
    const r = []; for (const x of [25.5, 29.5, 33.5, 37, 40.2, 42.8]) for (const s of [-1, 1]) { const rr = Math.sqrt(R * R - x * x), lo = -Math.asin(clamp((CY - FLOOR - 1) / rr)), X = s * x; r.push(arch(X - 0.14, X + 0.14, rr - 0.1, rr + 0.42, lo, Math.PI - lo, 56, CY)); } for (const x of [-15, -7.5, 0, 7.5, 15]) { const rr = Math.sqrt(R * R - x * x), lo = -Math.asin((CY - FLOOR - 1) / rr); r.push(arch(x - 0.14, x + 0.14, rr - 0.1, rr + 0.42, V1 + 0.03, Math.PI - lo, 34, CY), arch(x - 0.14, x + 0.14, rr - 0.1, rr + 0.42, lo, V0 - 0.02, 10, CY)); } add(dome, merge(r), doorM);
    const ri = []; for (const x of [24, 29, 34, 38.5]) for (const s of [-1, 1]) { const rr = Math.sqrt((R - 1.3) ** 2 - x * x), lo = -Math.asin(clamp((CY - FLOOR) / rr)); ri.push(arch(s * x - 0.35, s * x + 0.35, rr - 2.1, rr, lo, Math.PI - lo, 44, CY)); } for (const x of [-18, -9, 0, 9, 18]) { const rr = Math.sqrt((R - 1.3) ** 2 - x * x), lo = -Math.asin((CY - FLOOR) / rr); ri.push(arch(x - 0.35, x + 0.35, rr - 2.1, rr, V1 + 0.06, Math.PI - lo, 30, CY)); }
    for (const y of [22, 34, 46, 57]) { const rr = shellY(R - 1.3, y) - 1.2; const t = new THREE.TorusGeometry(rr, 0.28, 6, 80, 6.2832 - 1.35); t.rotateX(-Math.PI / 2); t.rotateY(-Math.PI / 2 + 0.675 + 0.0); t.translate(0, y, 0); ri.push(t); } add(dome, merge(ri), darkSteel);
    // outside walkways with railings
    const walk = [], posts = [], rails = []; for (const [y, a0, a1] of [[FLOOR + 1.4, 0, 6.2832], [CY - 7.6, 0.62, 5.66], [CY + 13, 0.86, 5.42], [CY + 29, 1.15, 5.13]]) { const r0 = shellY(R, y), n = Math.round((a1 - a0) * r0 / 2.2); const g = new THREE.RingGeometry(r0 - 0.6, r0 + 1.5, 120, 1, 0, a1 - a0); g.rotateX(-Math.PI / 2); g.rotateY(-Math.PI / 2 + a0); g.translate(0, y, 0); const g2 = g.clone(); { const p = g2.index.array; for (let i = 0; i < p.length; i += 3) { const t = p[i]; p[i] = p[i + 1]; p[i + 1] = t; } } g2.translate(0, -0.18, 0); { const nn = g2.attributes.normal; for (let i = 0; i < nn.count; i++) nn.setY(i, -1); } walk.push(g, g2); for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * (i / n); posts.push(mat4(Math.sin(a) * (r0 + 1.4), y + 0.55, Math.cos(a) * (r0 + 1.4), 0, a)); } for (const h of [0.6, 1.1]) { const t = new THREE.TorusGeometry(r0 + 1.4, 0.035, 4, 130, a1 - a0); t.rotateX(-Math.PI / 2); t.rotateY(-Math.PI / 2 + a0); t.translate(0, y + h, 0); rails.push(t); } }
    add(dome, merge(walk), steel); dome.add(instances(box(0.06, 1.15, 0.06), steel, posts)); add(dome, merge(rails), steel, false, false); }
  // ventilation gates all round
  { const fr = [], sl = [], gl = [], red = [], N = 44; for (let i = 0; i < N; i++) { const a = (i / N) * 6.28318, y = 19.4, r = shellY(R, y) - 0.05, tilt = Math.asin((CY - y) / R); fr.push(mat4(Math.sin(a) * r, y, Math.cos(a) * r, tilt, a)); for (let k = 0; k < 7; k++) { const yy = 16.4 + k * 1.0, rr = shellY(R, yy) + 0.3; sl.push(mat4(Math.sin(a) * rr, yy, Math.cos(a) * rr, tilt + 0.55, a)); } if ((i * 7) % 11 < 3) gl.push(mat4(Math.sin(a) * (r + 0.17), y, Math.cos(a) * (r + 0.17), tilt, a)); }
    dome.add(instances(box(4.7, 7.6, 0.5), darkSteel, fr)); dome.add(instances(box(4.4, 0.72, 0.12), silver, sl)); dome.add(instances(box(4.2, 7.0, 0.3), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.85, 0.42, 0.16) }), gl));
    for (let i = 0; i < 26; i++) { const a = 0.9 + (i / 25) * 4.48, y = CY + 14.4, r = shellY(R, y) + 1.4; if (i % 3 === 0) red.push(mat4(Math.sin(a) * r, y, Math.cos(a) * r)); } for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const [y, z] = at(lerp(V0 + 0.1, V1 - 0.1, i / 8), 47.8); red.push(mat4(s * (SLIT + 0.9), y, z)); } dome.add(instances(new THREE.SphereGeometry(0.17, 8, 6), lampR, red)); }

  // The two doors. Closed they meet over the slit; open they stand out like wings.
  const doors = [-1, 1].map((s) => { const g = new THREE.Group(); dome.add(g); const x0 = s < 0 ? -SLIT - 0.6 : 0.06, x1 = s < 0 ? -0.06 : SLIT + 0.6, p = [arch(x0, x1, 47.6, 48.3, V0 - 0.05, V1 + 0.03, 64, CY)], rb = [];
    for (let i = 0; i <= 5; i++) { const x = lerp(x0 + 0.2, x1 - 0.2, i / 5); rb.push(arch(x - 0.2, x + 0.2, 48.3, 49.0, V0 - 0.05, V1 + 0.03, 56, CY)); } for (let i = 0; i <= 12; i++) { const v = lerp(V0 - 0.04, V1 + 0.02, i / 12); const b = box(SLIT + 0.4, 0.34, 0.5); b.rotateX(-v); const [y, z] = at(v, 48.55); b.translate((x0 + x1) / 2, y, z); rb.push(b); }
    add(g, merge(p), doorM); add(g, merge(rb), silver); const e = [], X = s < 0 ? x1 : x0; for (let i = 0; i < 15; i++) { const [y, z] = at(lerp(V0, V1, i / 14), 49.15); e.push(mat4(X + s * 0.25, y, z)); } g.add(instances(new THREE.SphereGeometry(0.15, 8, 6), lampR, e));
    const inn = []; for (let i = 0; i <= 5; i++) { const x = lerp(x0 + 0.6, x1 - 0.6, i / 5); inn.push(arch(x - 0.15, x + 0.15, 46.9, 47.6, V0 - 0.03, V1, 40, CY)); } add(g, merge(inn), darkSteel); g.userData.s = s; return g; });

  // ---------- inside: floor, telescope, crane, people ----------
  const hall = new THREE.Group(); dome.add(hall);
  { const fl = new THREE.CircleGeometry(RB, 72).rotateX(-Math.PI / 2).translate(0, FLOOR + 0.1, 0), u = fl.attributes.uv, q = fl.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, q.getX(i), q.getZ(i));
  add(hall, fl, plated({ color: 0x4e5056, metalness: 0.25, roughness: 0.55, envMapIntensity: 0.4 }, { panel: [6.5, 6.5], seam: 0.07, tone: 0.12, dust: 0.15 }), false); }
  const PIV = 31, tube = new THREE.Group(); tube.position.set(0, PIV, -2); hall.add(tube); const ELEV = 52; tube.rotation.x = (90 - ELEV) * DEG;
  { const p = []; for (const s of [-1, 1]) { for (const [z0, z1] of [[-13, -3], [13, 3], [-5, -3], [5, 3]]) p.push(beam([s * 21, FLOOR, z0], [s * 19.5, PIV - 1, z1 * 0.8], 0.9)); p.push(box(3.2, 3.2, 9, s * 19.8, PIV - 1, 0), box(4, 1.4, 30, s * 21, FLOOR + 0.8, 0)); for (let i = 0; i < 4; i++) p.push(beam([s * 20.8, FLOOR + 3 + i * 4, -11 + i * 2.2], [s * 20.8, FLOOR + 3 + i * 4, 11 - i * 2.2], 0.35)); } const tr = new THREE.TorusGeometry(23, 0.5, 8, 90); tr.rotateX(Math.PI / 2); tr.translate(0, FLOOR + 0.5, 0); p.push(tr); const g = new THREE.Group(); g.position.z = -2; hall.add(g); add(g, merge(p), white); }
  { const c = []; for (const x of [-15.5, 14.1]) c.push(arch(x, x + 1.4, 16.5, 19.4, -205 * DEG, 25 * DEG, 56), arch(x + 0.45, x + 0.95, 8.5, 16.5, -200 * DEG, 20 * DEG, 40)); for (let i = 0; i < 7; i++) { const v = (-195 + i * 34) * DEG; c.push(beam([-14.8, 18 * Math.sin(v), 18 * Math.cos(v)], [14.8, 18 * Math.sin(v), 18 * Math.cos(v)], 0.6)); } add(tube, merge(c), redSteel);
    // mirror cell
    const m = [], Y = -9; for (const r of [19.9, 13, 6]) { const t = new THREE.TorusGeometry(r, 0.34, 6, 72); t.rotateX(Math.PI / 2); m.push(t.clone().translate(0, Y - 0.9 + (r * r) / 138, 0), t.translate(0, Y - 4.4, 0)); } for (let i = 0; i < 24; i++) { const a = (i / 24) * 6.28318, b = ((i + 0.5) / 24) * 6.28318, P = (r, q, y) => [Math.cos(q) * r, y, Math.sin(q) * r]; m.push(beam(P(6, a, Y - 4.4), P(19.9, a, Y - 4.4), 0.28), beam(P(6, a, Y - 0.7), P(19.9, a, Y + 1.9), 0.24), beam(P(19.9, a, Y + 1.9), P(19.9, b, Y - 4.4), 0.22), beam(P(19.9, b, Y - 4.4), P(19.9, a + 0.2618, Y + 1.9), 0.22), beam(P(13, a, Y + 0.3), P(13, b, Y - 4.4), 0.2), beam(P(6, a, Y - 0.7), P(13, a, Y - 4.4), 0.2)); } add(tube, merge(m), steel);
    // tower and top ring
    const t = [], top = 27, ring = (r, y, w) => { const g = new THREE.TorusGeometry(r, w, 8, 60); g.rotateX(Math.PI / 2); return g.translate(0, y, 0); }; for (const y of [3, 11, 19, 27]) t.push(ring(lerp(20.4, 12, (y + 7) / 34), y, 0.34)); for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.28318 + 0.5236, L = [-7, 3, 11, 19, 27]; for (let k = 0; k < 4; k++) { const r0 = lerp(20.4, 12, (L[k] + 7) / 34), r1 = lerp(20.4, 12, (L[k + 1] + 7) / 34), P = (r, q, y) => [Math.cos(q) * r, y, Math.sin(q) * r]; t.push(beam(P(r0, a, L[k]), P(r1, a, L[k + 1]), 0.46)); if (!(k === 3 && i > 3)) t.push(beam(P(r0, a, L[k]), P(r1, a + 1.0472, L[k + 1]), 0.2), beam(P(r0, a + 1.0472, L[k]), P(r1, a, L[k + 1]), 0.2)); } t.push(beam([Math.cos(a) * 12, top, Math.sin(a) * 12], [Math.cos(a) * 2.2, top - 1, Math.sin(a) * 2.2], 0.22)); } t.push(cyl(2.3, 2.3, 2.6, 24, 0, top - 0.6, 0)); add(tube, merge(t), white); }
  // 798 mirror pieces. They settle into place while you fly in.
  const pieces = 798, hexes = []; { const s = 1.262, a = []; for (let q = -20; q <= 20; q++) for (let r = -20; r <= 20; r++) { const x = s * (q + r / 2), z = s * r * 0.8660254, d = Math.hypot(x, z); if (d > 5.4) a.push([x, z, d]); } a.sort((p, q) => p[2] - q[2]); hexes.push(...a.slice(0, pieces)); }
  let mirrorMesh = null; const hexG = new THREE.CylinderGeometry(0.705, 0.705, 0.14, 6); // corners point along z, flats meet along x
  const mirror = new THREE.MeshStandardMaterial({ color: 0xf2f4f6, metalness: 1, roughness: 0.045, envMapIntensity: 1.5 }); const uFit = { value: 1 };
  mirror.onBeforeCompile = (s) => { s.uniforms.uFit = uFit; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uFit; attribute float aD;').replace('#include <project_vertex>', `float k = clamp(uFit * 2.2 - aD * 1.2, 0., 1.); k = 1. - pow(1. - k, 3.); transformed.xz *= smoothstep(0., .25, k); vec4 mvPosition = instanceMatrix * vec4(transformed, 1.); mvPosition.y += (1. - k) * (9. + 5. * aD); mvPosition = modelViewMatrix * mvPosition; gl_Position = projectionMatrix * mvPosition;`); };
  { const r = rng(12), D = [], L = hexes.map(([x, z, d]) => { D.push(clamp(d / 19.8 * 0.75 + r() * 0.25)); const nx = x / 69, nz = z / 69; return mat4(x, -9 + (d * d) / 138, z, -Math.atan(nz) * -1 + (r() - 0.5) * 0.012, 0, Math.atan(nx) * 1 + (r() - 0.5) * 0.012); }); hexG.setAttribute('aD', new THREE.InstancedBufferAttribute(new Float32Array(D), 1)); const m = instances(hexG, mirror, L); m.receiveShadow = false; m.frustumCulled = false; tube.add(m); mirrorMesh = m; }
  // work lamps, scaffold, people, hanging hook
  const crew = []; { const w = [], s = [], r = []; for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.28318 + 0.2, q = 36.5; w.push(mat4(Math.sin(a) * q, FLOOR + 6, Math.cos(a) * q, 0.4, a + Math.PI)); s.push(cyl(0.1, 0.14, 6, 6, Math.sin(a) * q, FLOOR + 3, Math.cos(a) * q)); } for (let i = 0; i < 30; i++) { const a = (i / 30) * 6.28318, rr = shellY(R - 1.3, 34) - 2; if (Math.abs(Math.sin(a) * rr) > 23 || Math.cos(a) < 0) r.push(mat4(Math.sin(a) * rr, 34.7, Math.cos(a) * rr)); } hall.add(instances(box(1.5, 0.7, 0.15), lampW, w)); add(hall, merge(s), darkSteel); hall.add(instances(new THREE.SphereGeometry(0.22, 8, 6), lampR, r));
    const sc = []; for (let i = 0; i < 5; i++) for (let k = 0; k < 6; k++) { const x = -31 + i * 2.6, z = 14; sc.push(box(0.1, 2.2, 0.1, x, FLOOR + 1.1 + k * 2.2, z), box(0.1, 2.2, 0.1, x, FLOOR + 1.1 + k * 2.2, z + 2)); if (i < 4) sc.push(box(2.6, 0.08, 2, x + 1.3, FLOOR + (k + 1) * 2.2, z + 1), box(2.6, 0.06, 0.06, x + 1.3, FLOOR + (k + 1) * 2.2 + 1, z)); } add(hall, merge(sc), steel);
    const pg = merge([new THREE.CapsuleGeometry(0.2, 1.0, 4, 8).translate(0, 0.72, 0), new THREE.SphereGeometry(0.15, 10, 8).translate(0, 1.6, 0)]); const pm = [[-9, 23], [-7.6, 23.8], [8, 27], [16, 24], [24, 14], [-27, 8], [3, 30]].map(([x, z], i) => mat4(x, FLOOR + 0.1, z, 0, i)); pm.push(mat4(-28.5, FLOOR + 6.7, 15), mat4(-25, FLOOR + 11.1, 15)); hall.add(instances(pg, new THREE.MeshStandardMaterial({ color: 0xd1231c, roughness: 0.8 }), pm)); }
  const hook = new THREE.Group(); hall.add(hook); { const h = []; const br = []; br.push(box(44, 1.6, 1.8, 0, 66, -13)); add(hall, merge(br), redSteel); h.push(box(0.08, 18, 0.08, 0, -9, 0), box(0.9, 0.9, 0.9, 0, -18, 0)); add(hook, merge(h), darkSteel); hook.position.set(13, 65, -13); }
  const L1 = new THREE.PointLight(0xffa35e, 2500, 130, 1.75); L1.position.set(-20, 25, 20); const L2 = new THREE.PointLight(0xffd2a6, 2300, 140, 1.75); L2.position.set(20, 24, -14); const L3 = new THREE.PointLight(0xff2416, 1500, 70, 1.8); L3.position.set(-10, 50, -26); hall.add(L1, L2, L3);
  // light that falls out through the slit onto the mountain
  const spillS = new THREE.SpotLight(0xffb070, 0, 330, 0.36, 0.7, 1.3); spillS.position.set(0, 42, -6); spillS.target.position.set(0, 4, 120); dome.add(spillS, spillS.target);

  // The shaft of light above the slit: marched through the air, with dust in it.
  const BU = { uCam: { value: new THREE.Vector3() }, uOpen: { value: 1 }, uAmt: { value: 1 }, uT: { value: 0 }, uCol: { value: new THREE.Vector3(1, 0.63, 0.36) } };
  const shaft = new THREE.Mesh(new THREE.SphereGeometry(215, 32, 20).translate(0, CY, 0), new THREE.ShaderMaterial({ side: THREE.BackSide, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: BU, vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `varying vec3 p; uniform vec3 uCam, uCol; uniform float uOpen, uAmt, uT; ${GLSL_NOISE}
    void main(){ vec3 o = uCam - vec3(0., ${CY}, 0.), d = normalize(p - uCam); float b = dot(o, d), c = dot(o, o) - 210. * 210., q = b * b - c; if (q < 0.) discard; q = sqrt(q); float t0 = max(-b - q, 0.), t1 = -b + q;
      float c2 = dot(o, o) - 45. * 45., q2 = b * b - c2; if (q2 > 0.) { float s = -b - sqrt(q2); if (s > 0.) { vec3 h = o + d * s; float v = atan(h.y, h.z); bool hole = abs(h.x) < 21.5 * uOpen && v > ${V0.toFixed(3)} && v < ${V1.toFixed(3)}; t1 = min(t1, hole ? -b + sqrt(q2) : s); } }
      if (d.y < 0. && uCam.y > 0.) t1 = min(t1, uCam.y / -d.y);
      const int N = ${low ? 14 : 30}; float st = (t1 - t0) / float(N), acc = 0., j = h21(gl_FragCoord.xy);
      for (int i = 0; i < N; i++) { vec3 x = o + d * (t0 + (float(i) + j) * st); float r = length(x.yz); if (r < 40.) continue; float v = atan(x.y, x.z); float hw = 21.5 * uOpen * (1. + (r - 46.) * .0035);
        float a = pow(smoothstep(hw * 1.15, 0., abs(x.x)), 1.4) * smoothstep(${(V0 + 0.02).toFixed(3)}, ${(V0 + 0.5).toFixed(3)}, v) * smoothstep(${(V1 + 0.12).toFixed(3)}, ${(V1 - 0.55).toFixed(3)}, v); if (a <= 0.) continue; float dust = .55 + .9 * n3(vec3(x.x * .05, r * .02 - uT * .12, v * 5.)); acc += a * exp(-max(r - 44., 0.) * .026) * smoothstep(205., 90., r) * dust * st; }
      gl_FragColor = vec4(uCol * acc * .0032 * uAmt * step(.02, uOpen), 1.); }` })); shaft.frustumCulled = false; shaft.renderOrder = 20; dome.add(shaft);
  // dust near the ground
  const DU = { uT: BU.uT, uPx: { value: 1 }, uA: { value: 1 } }; { const r = rng(3), a = []; for (let i = 0; i < (low ? 260 : 800); i++) a.push((r() - 0.5) * 120, r() * 34, 30 + r() * 110); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); const m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: DU, vertexShader: 'uniform float uT, uPx; varying float a; void main(){ vec3 p = position; p.x += mod(uT * (1.2 + fract(p.y) * 1.6) + p.x + 60., 120.) - 60. - p.x; p.y += sin(uT * .5 + p.z) * .7; vec4 q = modelViewMatrix * vec4(p, 1.); a = smoothstep(3., 14., -q.z) * smoothstep(150., 40., -q.z); gl_PointSize = uPx * clamp(60. / -q.z, 1., 4.); gl_Position = projectionMatrix * q; }', fragmentShader: 'uniform float uA; varying float a; void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1., .66, .38) * a * uA * .16 * max(0., 1. - r), 1.); }' })); m.frustumCulled = false; scene.add(m); }

  // ---------- light from outside ----------
  const hemi = new THREE.HemisphereLight(0x8fa0c0, 0x3a2518, 0.12); scene.add(hemi);
  const key = new THREE.DirectionalLight(0xaebfe0, 0.5); key.position.set(-150, 120, 130); key.castShadow = true; key.shadow.mapSize.set(low ? 1024 : 2048, low ? 1024 : 2048); Object.assign(key.shadow.camera, { left: -130, right: 130, top: 120, bottom: -70, near: 10, far: 520 }); key.shadow.bias = -0.0006; key.shadow.normalBias = 0.22; scene.add(key, key.target); key.target.position.set(0, 20, 0);
  const rim = new THREE.DirectionalLight(0xff8a48, 0.7); rim.position.set(-160, 26, -120); scene.add(rim);

  const pm = new THREE.PMREMGenerator(renderer), envs = {}; const skyOnly = new THREE.Scene();
  const envFor = (h) => { if (envs[h]) return envs[h]; const at0 = [...glowDir]; sky.hour(h); sky.trail(0, 0); skyOnly.add(sky.root); sky.root.position.set(0, 0, 0); const stars = sky.root.children[1].visible; sky.root.children[1].visible = false; const old = renderer.getRenderTarget(); envs[h] = pm.fromScene(skyOnly, 0, 0.1, 10, { size: 256 }).texture; renderer.setRenderTarget(old); sky.root.children[1].visible = stars; scene.add(sky.root); return envs[h]; };
  let glowDir = [-0.75, -0.66];
  const LIGHT = { dusk: { hemi: 0.16, key: [0xb4c2e2, 1.0, [-150, 130, 150]], rim: [0xff7d3a, 1.5, [-170, 22, -110]], env: 1.25, lamp: 1 }, night: { hemi: 0.1, key: [0xa9bbe6, 0.95, [-150, 130, 150]], rim: [0xff7d3a, 0.12, [-170, 22, -110]], env: 1.1, lamp: 1 }, predawn: { hemi: 0.4, key: [0xffa070, 0.6, [196, 30, -130]], rim: [0xcfd8ff, 0.35, [-150, 90, 140]], env: 1, lamp: 0.8 }, sunrise: { hemi: 0.75, key: [0xffb27a, 8.5, [196, 44, -130]], rim: [0xcfdcff, 0.75, [-150, 90, 140]], env: 0.8, lamp: 0.4 } };

  const api = {
    roll: base.userData.roll, scene, sky, dome, tube, man: base.userData.man, hook, low, FLOOR,
    glow(x, z) { glowDir = [x, z]; sky.glowAt(x, z); for (const k of Object.keys(envs)) { envs[k].dispose(); delete envs[k]; } },
    hour(h, h2 = h, t = 0) { const e = envFor(t > 0.5 ? h2 : h); sky.hour(h, h2, t); scene.environment = e; const A = LIGHT[h], B = LIGHT[h2], c = new THREE.Color(), f = sky.cur.fog; scene.fog.color.setRGB(...f); hemi.intensity = lerp(A.hemi, B.hemi, t); for (const [l, k] of [[key, 'key'], [rim, 'rim']]) { l.color.set(A[k][0]).lerp(c.set(B[k][0]), t); l.intensity = lerp(A[k][1], B[k][1], t); l.position.set(...A[k][2].map((v, i) => lerp(v, B[k][2][i], t))); } scene.environmentIntensity = lerp(A.env, B.env, t); const lamp = lerp(A.lamp, B.lamp, t); api.lamp = lamp; BU.uAmt.value = lamp; DU.uA.value = lamp; },
    doors(o) { doors.forEach((d) => { d.position.x = d.userData.s * o * (SLIT + 0.7); }); BU.uOpen.value = o; spillS.intensity = 5200 * o * (api.lamp ?? 1); },
    pieces(k) { uFit.value = k; },
    // The mirror reflects the real room: photographed once from where it lies.
    reflect() { if (mirror.envMap) return; mirrorMesh.visible = false; shaft.visible = false; dome.updateMatrixWorld(true); const old = renderer.getRenderTarget(), rot = dome.rotation.y; mirror.envMap = pm.fromScene(scene, 0, 0.3, 12000, { size: low ? 128 : 512, position: new THREE.Vector3(0, 40, 6) }).texture; renderer.setRenderTarget(old); mirrorMesh.visible = true; shaft.visible = true; mirror.needsUpdate = true; },
    beforeShoot(cam, t, px) { sky.root.position.copy(cam.position); sky.time(t, px); BU.uT.value = t; DU.uPx.value = px; dome.updateMatrixWorld(); BU.uCam.value.copy(cam.position).applyMatrix4(_m.copy(dome.matrixWorld).invert()); const s = 1 - ((t * 0.012) % 1), [x, z] = roadAt(0.05 + s * 0.9), [x2, z2] = roadAt(0.05 + s * 0.9 - 0.003); car.position.set(x, groundHeight(x, z) + 1.6, z); car.rotation.y = Math.atan2(x2 - x, z2 - z); hook.position.x = 13 + Math.sin(t * 0.1) * 3; },
  };
  const _m = new THREE.Matrix4(); sky.glowAt(...glowDir); api.hour('dusk'); api.doors(1);
  return api;
}
