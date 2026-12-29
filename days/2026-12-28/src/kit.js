// Shared building kit: materials that know the hour's sky and haze, and a batcher for small parts.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { SKY_GLSL, skyUniforms, noiseTex } from './sky.js';

export const SKY = skyUniforms();
export const ENV = { uFogK: { value: 0 }, uTime: { value: 0 } };
export const lin = (hex, k = 1) => { const c = new THREE.Color(hex); return new THREE.Vector3(c.r * k, c.g * k, c.b * k); };
export const rng = (s) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a, b, k) => a + (b - a) * k;
export const ease = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

const DETAIL = {
  plain: '',
  ashlar: `
    vec3 an = abs(vSn); float uu = uRound > 0.0 ? atan(vS.z - uAxis.y, vS.x - uAxis.x)*uRound : (an.x > an.z ? vS.z : vS.x); float vv = vS.y;
    if (an.y > 0.75) { uu = vS.x; vv = vS.z; }
    float row = floor(vv/uBlock.y); vec2 bp = vec2(uu/uBlock.x + mod(row, 2.0)*0.5, vv/uBlock.y); vec2 id = floor(bp), bf = fract(bp); float bh = fract(sin(dot(id, vec2(127.1, 311.7)))*43758.5453);
    vec2 aa = fwidth(bp)*1.2 + vec2(0.018, 0.035); float joint = smoothstep(vec2(0.0), aa, bf).x*smoothstep(vec2(0.0), aa, bf).y; float jv = 1.0 - clamp(max(aa.x, aa.y)*1.6 - 0.15, 0.0, 1.0);
    vec4 nz = texture2D(tNoiseA, vec2(uu, vv)*0.021); vec4 nf = texture2D(tNoiseA, vec2(uu, vv)*0.17); float streak = texture2D(tNoiseA, vec2(uu*0.055, vv*0.006 + 0.4)).r;
    float k = mix(1.0, 0.66, (1.0 - joint)*jv)*(0.80 + 0.36*bh*jv)*(0.62 + 0.62*nz.r)*(0.86 + 0.28*nf.g);
    diffuseColor.rgb *= k*mix(1.0, 0.5, smoothstep(0.52, 0.80, streak)*uWeather); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb*vec3(0.55, 0.62, 0.5), smoothstep(0.55, 0.85, nz.b)*uWeather*0.7);
    bumpH = joint*0.012*jv + nf.g*0.03 + nz.r*0.05;`,
  rock: `
    vec4 nz = texture2D(tNoiseA, vec2(vS.x + vS.z*0.6, vS.y*2.2)*0.013); vec4 nf = texture2D(tNoiseA, vec2(vS.x*0.8 + vS.z, vS.y*1.7)*0.083); vec4 ng = texture2D(tNoiseA, vec2(vS.x - vS.z*0.7, vS.y)*0.41); float strat = texture2D(tNoiseA, vec2(vS.y*0.13 + nz.r*0.35, nz.g*0.1)).r;
    diffuseColor.rgb *= (0.35 + 0.95*nz.r)*(0.5 + 0.9*nf.g)*(0.7 + 0.6*strat)*(0.75 + 0.5*ng.b); float wet = smoothstep(3.6 + nf.r*3.0, 0.4, vS.y); diffuseColor.rgb *= mix(vec3(1.0), vec3(0.26, 0.31, 0.30), wet); wetK = wet;
    bumpH = nf.g*0.55 + ng.b*0.16 + strat*0.5;`,
  wood: `float g = texture2D(tNoiseA, vec2((vS.x + vS.z)*0.9, vS.y*0.05)).r; diffuseColor.rgb *= 0.6 + 0.75*g; bumpH = g*0.01;`,
  sail: `float g = texture2D(tNoiseA, vUvq*vec2(1.2, 3.0)).r; diffuseColor.rgb *= 0.88 + 0.2*g; float sm = smoothstep(0.03, 0.0, abs(fract(vUvq.y*9.0 + vUvq.x*0.35) - 0.5) - 0.485 + 0.02); diffuseColor.rgb *= 1.0 - 0.16*sm;`,
  city: `vec2 f = abs(vSn.x) > abs(vSn.z) ? vec2(vS.z, vS.y) : vec2(vS.x, vS.y); vec2 c = f/uBlock; vec2 id = floor(c), q = fract(c); float h = fract(sin(dot(id + floor(vS.xz*0.02), vec2(12.99, 78.23)))*43758.5); float w = step(0.22, q.x)*step(q.x, 0.78)*step(0.25, q.y)*step(q.y, 0.75)*step(abs(vSn.y), 0.5); float far = clamp(fwidth(c.x)*1.5, 0.0, 1.0); diffuseColor.rgb *= mix(1.0, 0.35, w*(1.0 - far)); glowE = mix(vec3(1.0, 0.62, 0.28), vec3(0.75, 0.9, 1.0), step(0.82, fract(h*17.0)))*uWeather*mix(w*step(1.0 - 0.38, h)*(0.4 + h), 0.10*step(abs(vSn.y), 0.5), far);`,
  cloth: `vec2 q = vS.xz/2.3; vec2 a = step(0.5, fract(q)); vec2 wv = vS.xz*9.0; float th = 0.5 + 0.5*sin(wv.x*6.28)*sin(wv.y*6.28); float far = clamp(fwidth(wv.x)*1.2, 0.0, 1.0); th = mix(th, 0.5, far); float both = (a.x + a.y)*0.5; diffuseColor.rgb = a.x*a.y > 0.5 ? vec3(0.50, 0.020, 0.018) : (both > 0.25 ? vec3(0.78, 0.27, 0.22) : vec3(0.88, 0.84, 0.78)); diffuseColor.rgb *= (0.84 + 0.2*th)*(0.86 + 0.24*texture2D(tNoiseA, vS.xz*0.018).r); bumpH = th*0.012*(1.0-far) + texture2D(tNoiseA, vS.xz*0.02).g*0.35;`,
  grass: `vec4 nz = texture2D(tNoiseA, vS.xz*0.03); vec4 nf = texture2D(tNoiseA, vS.xz*0.6); vec4 ng = texture2D(tNoiseA, vS.xz*2.7); diffuseColor.rgb *= (0.55 + 0.7*nz.r)*(0.55 + 0.8*nf.g)*(0.6 + 0.7*ng.b); bumpH = nf.g*0.08 + ng.b*0.04;`,
};

/** A standard material plus: procedural detail, up to six floodlights, lit windows, and the hour's haze. */
export function mat(o = {}, kind = 'plain', x = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0, ...o });
  const u = { ...SKY, ...ENV, uSetPos: x.setPos ?? { value: new THREE.Vector3() }, uRound: { value: x.round ?? 0 }, uAxis: { value: new THREE.Vector2(...(x.axis ?? [0, 0])) }, uBlock: { value: new THREE.Vector2(...(x.block ?? [1.3, 0.6])) }, uWeather: { value: x.weather ?? 1 }, uFlood: x.flood ?? { value: Array.from({ length: 6 }, () => new THREE.Vector4()) }, uFloodCol: x.floodCol ?? { value: new THREE.Vector3() }, uThrough: { value: x.through ?? 0 } };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec3 uSetPos; varying vec3 vS, vSn, vRelP; varying vec2 vUvq;')
      .replace('#include <project_vertex>', '#include <project_vertex>\n vec4 wq = vec4(transformed, 1.0);\n #ifdef USE_INSTANCING\n wq = instanceMatrix*wq;\n #endif\n wq = modelMatrix*wq; vS = wq.xyz - uSetPos; vRelP = wq.xyz - cameraPosition; vSn = normalize(mat3(modelMatrix)*objectNormal); vUvq = uv;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vS, vSn, vRelP; varying vec2 vUvq; uniform float uFogK, uTime, uRound, uWeather, uThrough; uniform vec2 uAxis, uBlock; uniform vec4 uFlood[6]; uniform vec3 uFloodCol;
      ${SKY_GLSL}
      float bumpH = 0.0, wetK = 0.0; vec3 glowE = vec3(0.0);
      vec3 bumpN(vec3 p, vec3 n, float h){ vec3 sx = dFdx(p), sy = dFdy(p); vec3 r1 = cross(sy, n), r2 = cross(n, sx); float dt = dot(sx, r1); vec2 dh = vec2(dFdx(h), dFdy(h)); return normalize(abs(dt)*n - sign(dt)*(dh.x*r1 + dh.y*r2)); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n{ ${DETAIL[kind]} }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, 0.32, wetK);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n vec3 smoothN = normal; normal = bumpN(-vViewPosition, normal, bumpH);')
      .replace('#include <opaque_fragment>', `
        for (int i = 0; i < 6; i++) if (uFlood[i].w > 0.0) { vec3 T = uFlood[i].xyz - vS; float q = length(T); vec3 wn = inverseTransformDirection(normal, viewMatrix); outgoingLight += diffuseColor.rgb*uFloodCol*uFlood[i].w*max(dot(wn, T/q), 0.0)/(q*q + 34.0); }
        outgoingLight += glowE;
        if (uThrough > 0.0) { vec3 wn = inverseTransformDirection(normal, viewMatrix); outgoingLight += diffuseColor.rgb*uSunCol*uThrough*max(-dot(wn, uSunDir)*sign(dot(wn, -vRelP)) , 0.0); }
        float fd = length(vRelP); outgoingLight = mix(outgoingLight, skyCol(normalize(vec3(vRelP.x, max(vRelP.y, 0.0) + fd*0.004, vRelP.z))), 1.0 - exp(-fd*uFogK));
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => kind; m.userData.u = u; return m;
}

const WHITE = new THREE.Color('#fff');
export class Batch {
  constructor() { this.by = new Map(); }
  add(key, geo, { at = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1], color = '#fff' } = {}) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone(); const n = g.attributes.position.count;
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2)); if (!g.attributes.normal) g.computeVertexNormals();
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) g.deleteAttribute(k);
    g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...at), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), typeof scale === 'number' ? new THREE.Vector3(scale, scale, scale) : new THREE.Vector3(...scale)));
    if (!g.attributes.color) { const c = color === '#fff' ? WHITE : new THREE.Color(color), a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); }
    if (!this.by.has(key)) this.by.set(key, []); this.by.get(key).push(g); return this;
  }
  box(key, w, h, d, at, o = {}) { return this.add(key, new THREE.BoxGeometry(w, h, d), { ...o, at }); }
  cyl(key, r0, r1, h, at, o = {}) { return this.add(key, new THREE.CylinderGeometry(r1, r0, h, o.seg ?? 24, 1, o.open ?? false), { ...o, at }); }
  rod(key, a, b, r, o = {}) { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()), e = new THREE.Euler().setFromQuaternion(q); return this.add(key, new THREE.CylinderGeometry(r, r, d.length(), o.seg ?? 6), { ...o, at: A.add(B).multiplyScalar(0.5).toArray(), rot: [e.x, e.y, e.z] }); }
  into(group, mats, shadow = true) { for (const [k, list] of this.by) { const m = new THREE.Mesh(mergeGeometries(list), mats[k]); m.castShadow = m.receiveShadow = shadow; m.name = k; group.add(m); } this.by.clear(); return group; }
}

/** Points of light: size grows with brightness, drawn after the sea. Elevation under the horizon is handled by the caller. */
export function lights(list, { px = 1 } = {}) { // [x,y,z, r,g,b, size, id]
  const g = new THREE.BufferGeometry(), n = list.length, p = new Float32Array(n * 3), c = new Float32Array(n * 3), s = new Float32Array(n * 2);
  list.forEach((l, i) => { p.set(l.slice(0, 3), i * 3); c.set(l.slice(3, 6), i * 3); s[i * 2] = l[6] ?? 1; s[i * 2 + 1] = l[7] ?? i / n; });
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aCol', new THREE.BufferAttribute(c, 3)); g.setAttribute('aS', new THREE.BufferAttribute(s, 2));
  const u = { ...ENV, uPx: { value: 1 }, uK: { value: 1 }, uOut: { value: 0 }, uCurve: { value: 0 }, uStretch: { value: 0 }, uMinD: { value: px }, uSettle: { value: 0 } };
  const m = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, premultipliedAlpha: true, vertexShader: `
    attribute vec3 aCol; attribute vec2 aS; varying vec3 vC; varying float vK; uniform float uPx, uK, uOut, uTime, uCurve, uMinD, uFogK;
    void main(){ vec4 w = modelMatrix*vec4(position, 1.0); float d = length(w.xz - cameraPosition.xz); w.y -= uCurve*d*d/1.4866e7; float h = -uCurve*0.0; vec4 v = viewMatrix*w; float dd = length(v.xyz); gl_Position = projectionMatrix*v;
      float raw = aS.x*uPx/dd; float sz = max(raw, uMinD*uPx*0.0011); vK = uK*clamp(raw*raw/(sz*sz)*12.0 + 0.25, 0.25, 1.0)*smoothstep(uOut - 0.004, uOut + 0.004, aS.y + 0.004)*(0.86 + 0.14*sin(uTime*(2.0 + 5.0*fract(aS.y*91.7)) + aS.y*600.0)); gl_PointSize = clamp(sz*3.2, 2.0, 64.0); vC = aCol*exp(-dd*uFogK*0.4); }`,
    fragmentShader: 'varying vec3 vC; varying float vK; void main(){ float r = length(gl_PointCoord - 0.5)*2.0; float a = exp(-r*r*7.0) + 0.0; gl_FragColor = vec4(vC*vK*a, 0.0); }' });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.userData.u = u; return pts;
}
export { THREE, noiseTex };

// value noise for shaping rocks and hills
const H = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
export function vn(x, y, z) { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z); let u = x - i, v = y - j, w = z - k; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); w = w * w * (3 - 2 * w); const l = (a, b, t) => a + (b - a) * t; return l(l(l(H(i, j, k), H(i + 1, j, k), u), l(H(i, j + 1, k), H(i + 1, j + 1, k), u), v), l(l(H(i, j, k + 1), H(i + 1, j, k + 1), u), l(H(i, j + 1, k + 1), H(i + 1, j + 1, k + 1), u), v), w); }
export function fbm(x, y, z, o = 4) { let s = 0, a = 0.5; for (let i = 0; i < o; i++) { s += a * vn(x, y, z); x *= 2.03; y *= 2.03; z *= 2.03; a *= 0.5; } return s; }
export function grid(nu, nv, f, flip = false) { // surface from a function (u, v) => [x, y, z]
  const g = new THREE.BufferGeometry(), p = new Float32Array((nu + 1) * (nv + 1) * 3), uv = new Float32Array((nu + 1) * (nv + 1) * 2), ix = []; let o = 0, q = 0;
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const r = f(i / nu, j / nv); p[o++] = r[0]; p[o++] = r[1]; p[o++] = r[2]; uv[q++] = i / nu; uv[q++] = j / nv; }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; flip ? ix.push(a, b, a + 1, a + 1, b, b + 1) : ix.push(a, a + 1, b, a + 1, b + 1, b); }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
