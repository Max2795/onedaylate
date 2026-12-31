// The sky of each hour: gradient, sun or moon, clouds, stars and the glow of towns below the horizon.
import * as THREE from 'three';

export const SKY_GLSL = `
uniform sampler2D tNoiseA; uniform vec3 uZen, uHor, uSunCol, uSunDir, uGlowCol; uniform float uFall, uSunSpec; uniform vec4 uGlow; uniform vec4 uLoom0, uLoom1; uniform vec3 uLoomC0, uLoomC1;
vec3 skyCol(vec3 d){
  float y = max(d.y, 0.0); vec3 c = mix(uHor, uZen, 1.0 - exp(-y*uFall)); float m = max(dot(d, uSunDir), 0.0);
  c += uGlowCol*(pow(m, uGlow.x)*uGlow.y + pow(m, uGlow.z)*uGlow.w);
  vec2 h = normalize(d.xz + 1e-5);
  c += uLoomC0*uLoom0.w*exp(-y*uLoom0.z)*exp(-(1.0 - dot(h, uLoom0.xy))*9.0) + uLoomC1*uLoom1.w*exp(-y*uLoom1.z)*exp(-(1.0 - dot(h, uLoom1.xy))*9.0);
  return c;
}`;

let shared;
export function noiseTex() { // four different soft tiling noises in one picture
  if (shared) return shared;
  const n = 256, data = new Uint8Array(n * n * 4); let s = 9001; const rnd = () => ((s = (s * 1103515245 + 12345) >>> 0) >>> 8) / 16777216;
  for (let ch = 0; ch < 4; ch++) {
    const acc = new Float32Array(n * n);
    for (let o = 0, f = 4, a = 1; o < 6; o++, f *= 2, a *= 0.55) {
      const g = Array.from({ length: f * f }, rnd);
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const u = (x / n) * f, v = (y / n) * f, i = Math.floor(u), j = Math.floor(v); let p = u - i, q = v - j; p = p * p * p * (p * (p * 6 - 15) + 10); q = q * q * q * (q * (q * 6 - 15) + 10);
        const A = g[(j % f) * f + (i % f)], B = g[(j % f) * f + ((i + 1) % f)], C = g[((j + 1) % f) * f + (i % f)], E = g[((j + 1) % f) * f + ((i + 1) % f)];
        acc[y * n + x] += a * (A + (B - A) * p + (C - A) * q + (A - B - C + E) * p * q);
      }
    }
    let lo = 1e9, hi = -1e9; for (const v of acc) { if (v < lo) lo = v; if (v > hi) hi = v; }
    for (let i = 0; i < acc.length; i++) data[i * 4 + ch] = (255 * (acc[i] - lo)) / (hi - lo);
  }
  shared = new THREE.DataTexture(data, n, n); shared.wrapS = shared.wrapT = THREE.RepeatWrapping; shared.magFilter = THREE.LinearFilter; shared.minFilter = THREE.LinearMipmapLinearFilter; shared.generateMipmaps = true; shared.anisotropy = 4; shared.needsUpdate = true;
  return shared;
}

export const skyUniforms = () => {
  const V = () => ({ value: new THREE.Vector3() }), V4 = () => ({ value: new THREE.Vector4() });
  return { tNoiseA: { value: noiseTex() }, uZen: V(), uHor: V(), uSunCol: V(), uSunDir: V(), uGlowCol: V(), uFall: { value: 4 }, uSunSpec: { value: 1 }, uGlow: V4(), uLoom0: V4(), uLoom1: V4(), uLoomC0: V(), uLoomC1: V() };
};

const FS = `
precision highp float; precision highp sampler2D; layout(location=0) out vec4 oC; in vec3 vD;
${SKY_GLSL}
uniform float uTime, uStars, uDisc, uDiscOn; uniform vec4 uCloud; uniform vec3 uCloudLit, uCloudDark;
float h31(vec3 p){ p = fract(p*vec3(443.897, 441.423, 437.195)); p += dot(p, p.yzx + 19.19); return fract((p.x+p.y)*p.z); }
float fbm(vec2 p){ return texture(tNoiseA, p).r*0.53 + texture(tNoiseA, p*2.7 + 0.31).g*0.27 + texture(tNoiseA, p*6.9 + 0.7).b*0.14 + texture(tNoiseA, p*17.0).a*0.06; }
void main(){
  vec3 d = normalize(vD); vec3 c = skyCol(d);
  if (uStars > 0.0 && d.y > 0.0) {
    for (int l = 0; l < 2; l++) { float sc = l == 0 ? 95.0 : 210.0; vec3 q = d*sc; vec3 id = floor(q); float r = h31(id); if (r > (l == 0 ? 0.988 : 0.984)) { vec3 o = vec3(h31(id+1.3), h31(id+2.7), h31(id+5.1))*0.6 + 0.2; float dd = length(q - id - o); float mag = pow(h31(id+9.2), 4.0); c += vec3(0.85, 0.95, 1.0)*uStars*(0.10 + 1.6*mag)*smoothstep(l == 0 ? 0.13 + 0.10*mag : 0.17, 0.0, dd)*smoothstep(0.0, 0.16, d.y)*(0.8 + 0.2*sin(uTime*(1.0 + 3.0*r*40.0) + r*900.0)); } }
    vec3 ax = normalize(vec3(0.45, 0.5, 0.74)); float mw = exp(-pow(dot(d, ax)*4.2, 2.0)); c += vec3(0.55, 0.72, 0.80)*uStars*0.028*mw*(0.4 + 1.3*fbm(d.xy*0.7 + d.z*0.4))*smoothstep(0.02, 0.35, d.y);
  }
  if (uDiscOn > 0.0) { float a = acos(clamp(dot(d, uSunDir), -1.0, 1.0)); vec3 t = normalize(cross(uSunDir, vec3(0.0,1.0,0.0))); float lx = dot(d, t)/uDisc; float disc = smoothstep(uDisc, uDisc*0.93, a); float ph = uDiscOn > 1.5 ? smoothstep(-0.95, -0.55, lx) : 1.0; c += uSunCol*disc*ph*(uDiscOn > 1.5 ? 0.9 - 0.45*texture(tNoiseA, d.xy*5.0).r : 6.0); }
  if (uCloud.x > 0.0 && d.y > 0.0) {
    vec2 p = d.xz/(d.y + 0.09)*uCloud.z + vec2(uTime*uCloud.w, uTime*uCloud.w*0.35); float n = fbm(p); float den = smoothstep(1.0 - uCloud.x, 1.0 - uCloud.x + uCloud.y, n);
    vec2 l = normalize(uSunDir.xz + 1e-4)*0.035; float n2 = fbm(p + l); float lit = clamp(0.5 + (n - n2)*5.0, 0.0, 1.0); float m = pow(max(dot(d, uSunDir), 0.0), 5.0);
    vec3 cc = mix(uCloudDark, uCloudLit, lit*(0.55 + 0.45*(1.0 - den))) + uGlowCol*m*(1.0 - den*0.8)*0.8;
    c = mix(c, cc, den*smoothstep(0.015, 0.16, d.y)*0.92);
  }
  oC = vec4(c, 1.0);
}`;

export class Sky {
  constructor(u) {
    this.u = { ...u, uTime: { value: 0 }, uStars: { value: 0 }, uDisc: { value: 0.012 }, uDiscOn: { value: 0 }, uCloud: { value: new THREE.Vector4() }, uCloudLit: { value: new THREE.Vector3() }, uCloudDark: { value: new THREE.Vector3() } };
    const m = new THREE.Mesh(new THREE.SphereGeometry(1000, 32, 24), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.BackSide, depthTest: false, depthWrite: false, uniforms: this.u, fragmentShader: FS, vertexShader: 'out vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*mat4(mat3(viewMatrix))*vec4(position, 1.0); gl_Position = p.xyww; }' }));
    m.frustumCulled = false; this.scene = new THREE.Scene(); this.scene.add(m);
  }
}
