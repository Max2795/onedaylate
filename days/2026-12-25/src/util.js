// Shared helpers: seeded random numbers, noise (in JS and in GLSL), and small geometry builders.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const DEG = Math.PI / 180;

export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const h2 = (x, y) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
export function noise2(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10), v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
  return lerp(lerp(h2(xi, yi), h2(xi + 1, yi), u), lerp(h2(xi, yi + 1), h2(xi + 1, yi + 1), u), v);
}
export function fbm2(x, y, oct = 5) { let a = 0.5, s = 0, n = 0; for (let i = 0; i < oct; i++) { s += a * noise2(x, y); n += a; a *= 0.5; const t = x * 1.62 - y * 1.18; y = x * 1.18 + y * 1.62; x = t; } return s / n; }
export function ridge2(x, y, oct = 5) { let a = 0.5, s = 0, n = 0; for (let i = 0; i < oct; i++) { const v = 1 - Math.abs(2 * noise2(x, y) - 1); s += a * v * v; n += a; a *= 0.5; const t = x * 1.62 - y * 1.18; y = x * 1.18 + y * 1.62; x = t; } return s / n; }

export const GLSL_NOISE = /* glsl */`
float h11(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
float h21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float h31(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm2(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*n2(p); p=mat2(1.62,1.18,-1.18,1.62)*p; a*=.5; } return s; }
float fbm3(vec3 p){ float a=.5,s=0.; for(int i=0;i<6;i++){ s+=a*n3(p); p=p*2.03+vec3(1.7,9.2,3.1); a*=.5; } return s; }
`;

// A box beam between two points.
export function beam(a, b, w, h = w, uv = 1) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), L = A.distanceTo(B);
  const g = new THREE.BoxGeometry(w, h, L);
  const m = new THREE.Matrix4().lookAt(A, B, Math.abs(B.y - A.y) > 0.98 * L ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0));
  m.setPosition(A.add(B).multiplyScalar(0.5));
  return g.applyMatrix4(m);
}
export function box(w, h, d, x = 0, y = 0, z = 0, ry = 0) { const g = new THREE.BoxGeometry(w, h, d); if (ry) g.rotateY(ry); return g.translate(x, y, z); }
export function cyl(r0, r1, h, seg, x = 0, y = 0, z = 0) { return new THREE.CylinderGeometry(r0, r1, h, seg).translate(x, y, z); }
export function merge(list) {
  const clean = list.map((g) => { const k = g.index ? g.toNonIndexed() : g; for (const n of Object.keys(k.attributes)) if (!['position', 'normal', 'uv'].includes(n)) k.deleteAttribute(n); return k; });
  const g = mergeGeometries(clean); list.forEach((x) => x.dispose()); return g;
}
// A curved box: swept round the x axis from angle v0 to v1 (0 is forward, 90 degrees is up), between two radii.
export function arch(x0, x1, r0, r1, v0, v1, seg = 40, cy = 0) {
  const pos = [], nor = [], uv = [], c = (v, r) => [cy + r * Math.sin(v), r * Math.cos(v)];
  const quad = (a, b, cc, d, na, nb, u) => { pos.push(...a, ...b, ...cc, ...a, ...cc, ...d); nor.push(...na, ...na, ...nb, ...na, ...nb, ...nb); uv.push(...u); };
  for (let i = 0; i < seg; i++) {
    const a = lerp(v0, v1, i / seg), b = lerp(v0, v1, (i + 1) / seg), [ya, za] = c(a, r1), [yb, zb] = c(b, r1), [yc, zc] = c(a, r0), [yd, zd] = c(b, r0);
    const n = (v, s) => [0, s * Math.sin(v), s * Math.cos(v)], ua = a * r1, ub = b * r1;
    quad([x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb], n(a, 1), n(b, 1), [x0, ua, x1, ua, x1, ub, x0, ua, x1, ub, x0, ub]);
    quad([x1, yc, zc], [x0, yc, zc], [x0, yd, zd], [x1, yd, zd], n(a, -1), n(b, -1), [x1, ua, x0, ua, x0, ub, x1, ua, x0, ub, x1, ub]);
    quad([x1, ya, za], [x1, yc, zc], [x1, yd, zd], [x1, yb, zb], [1, 0, 0], [1, 0, 0], [r1, ua, r0, ua, r0, ub, r1, ua, r0, ub, r1, ub]);
    quad([x0, yc, zc], [x0, ya, za], [x0, yb, zb], [x0, yd, zd], [-1, 0, 0], [-1, 0, 0], [r0, ua, r1, ua, r1, ub, r0, ua, r1, ub, r0, ub]);
  }
  for (const [v, s] of [[v0, -1], [v1, 1]]) {
    const [y1, z1] = c(v, r1), [y0, z0] = c(v, r0), n = [0, s * Math.cos(v), -s * Math.sin(v)], P = [[x0, y1, z1], [x1, y1, z1], [x1, y0, z0], [x0, y0, z0]];
    if (s < 0) P.reverse(); // keep faces pointing outwards
    pos.push(...P[0], ...P[1], ...P[2], ...P[0], ...P[2], ...P[3]); for (let k = 0; k < 6; k++) nor.push(...n); uv.push(0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return g;
}
export function instances(geo, mat, list) { // list of Matrix4
  const m = new THREE.InstancedMesh(geo, mat, list.length); list.forEach((x, i) => m.setMatrixAt(i, x)); m.instanceMatrix.needsUpdate = true; return m;
}
const _q = new THREE.Quaternion(), _e = new THREE.Euler();
export const mat4 = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz, 'YXZ')).clone(), new THREE.Vector3(sx, sy, sz));

// Adds panel seams, dust and tonal variation to a standard material. uv is measured in metres.
export function plated(params, { panel = [3.6, 4.2], seam = 0.045, dust = 0.35, tone = 0.12, warm = false } = {}) {
  const m = new THREE.MeshStandardMaterial(params);
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vP; varying vec3 vOP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = uv; vOP = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec2 vP; varying vec3 vOP; ${GLSL_NOISE}
      vec4 plate(vec2 p){ vec2 q = p / vec2(${panel[0].toFixed(3)}, ${panel[1].toFixed(3)}); vec2 id = floor(q), f = fract(q); vec2 d = min(f, 1. - f) * vec2(${panel[0].toFixed(3)}, ${panel[1].toFixed(3)});
        vec2 aw = fwidth(p) * .9 + 1e-4; vec2 l = 1. - smoothstep(vec2(${seam.toFixed(3)}) , vec2(${seam.toFixed(3)}) + aw, d); l *= clamp(${(seam * 2).toFixed(3)} / aw, 0., 1.);
        return vec4(h21(id), max(l.x, l.y), h21(id + 7.7), 0.); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec4 pl = plate(vP); float grime = fbm2(vP * vec2(.35, .08) + 3.) ; float fine = n2(vP * 6.);
        diffuseColor.rgb *= 1. + (pl.x - .5) * ${(tone * 2).toFixed(3)};
        diffuseColor.rgb *= mix(1., .22, pl.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .31, .22) * dot(diffuseColor.rgb, vec3(.4)) * 1.8, ${dust.toFixed(3)} * smoothstep(.35, .8, grime));`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor + (pl.z - .5) * .22 + (grime - .5) * .3 + (fine - .5) * .05 + pl.y * .4, .05, 1.);`);
  };
  m.customProgramCacheKey = () => 'plated' + JSON.stringify([panel, seam, dust, tone, warm]);
  return m;
}
