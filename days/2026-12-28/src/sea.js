// The one sea. A wave spectrum (JONSWAP) is turned into a moving surface with an
// inverse FFT on the graphics card, sixty times a second, in three overlapping tile sizes.
import * as THREE from 'three';
import { SKY_GLSL, noiseTex } from './sky.js';

const TILES = [613, 113, 17.3];
const quadGeo = new THREE.BufferGeometry();
quadGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
const quadCam = new THREE.Camera();
export const VS = 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }';
const quadScene = new THREE.Scene();
const quad = new THREE.Mesh(quadGeo); quad.frustumCulled = false; quadScene.add(quad);
export function pass(renderer, material, target) { quad.material = material; renderer.setRenderTarget(target); renderer.render(quadScene, quadCam); }
export const raw = (fragmentShader, uniforms, extra = {}) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: 'precision highp float; precision highp int; precision highp sampler2D;\n' + fragmentShader, uniforms, depthTest: false, depthWrite: false, ...extra });

const SPECTRUM = `
layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
uniform sampler2D tNoise; uniform float uT, uHs, uTp, uDir, uSpread, uSwell, uSwellDir, uSwellT; uniform vec3 uL, uLo, uHi, uAmp; uniform int N;
const float G = 9.81, PI = 3.14159265;
float S(float w, float hs, float wp){ float r = wp / w; float r2 = r*r; return 0.3125*hs*hs*wp*wp*wp*wp/(w*w*w*w*w)*exp(-1.25*r2*r2); }
float amp(vec2 k, float kl, float dk){
  float w = sqrt(G*kl), dw = 0.5*G/w, a = atan(k.y, k.x);
  float c = cos(a - uDir); float D = mix(1.0/(2.0*PI), c > 0.0 ? 2.0/PI*c*c : 0.0, uSpread);
  float s = S(w, uHs, 2.0*PI/uTp)*D;
  float c2 = max(cos(a - uSwellDir), 0.0); s += uSwell > 0.0 ? S(w, uSwell, 2.0*PI/uSwellT)*pow(c2, 24.0)*2.8 : 0.0;
  return 0.5*sqrt(s*dw/kl)*dk;
}
vec2 mul(vec2 a, vec2 b){ return vec2(a.x*b.x-a.y*b.y, a.x*b.y+a.y*b.x); }
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy); int c = p.x / N; ivec2 q = ivec2(p.x - c*N, p.y);
  vec2 n = vec2(q) - vec2(greaterThanEqual(q, ivec2(N/2)))*float(N);
  float dk = 2.0*PI/uL[c]; vec2 k = n*dk; float kl = length(k);
  o0 = vec4(0.0); o1 = vec4(0.0);
  if (kl < uLo[c] || kl >= uHi[c] || kl == 0.0) return;
  ivec2 m = (ivec2(N) - q) % N;
  vec2 x = texelFetch(tNoise, ivec2(c*N + q.x, q.y), 0).rg, y = texelFetch(tNoise, ivec2(c*N + m.x, m.y), 0).rg;
  vec2 h0 = x*amp(k, kl, dk), h1 = y*amp(-k, kl, dk); h1.y = -h1.y;
  float w = sqrt(G*kl)*uT; vec2 e = vec2(cos(w), sin(w));
  vec2 h = (mul(h0, vec2(e.x, -e.y)) + mul(h1, e))*uAmp[c];
  vec2 ih = vec2(-h.y, h.x);
  vec2 Dx = ih*k.x/kl, Dz = ih*k.y/kl, Dy = h, Dxz = -h*k.x*k.y/kl, sx = ih*k.x, sz = ih*k.y, Dxx = -h*k.x*k.x/kl, Dzz = -h*k.y*k.y/kl;
  o0 = vec4(Dx.x - Dz.y, Dx.y + Dz.x, Dy.x - Dxz.y, Dy.y + Dxz.x);
  o1 = vec4(sx.x - sz.y, sx.y + sz.x, Dxx.x - Dzz.y, Dxx.y + Dzz.x);
}`;
const BUTTERFLY = `
layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
uniform sampler2D t0, t1; uniform int N, uSize; uniform bool uAcross;
vec4 mul2(vec2 w, vec4 b){ return vec4(w.x*b.x-w.y*b.y, w.x*b.y+w.y*b.x, w.x*b.z-w.y*b.w, w.x*b.w+w.y*b.z); }
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy); int base = uAcross ? (p.x/N)*N : 0; int i = uAcross ? p.x - base : p.y; int hs = uSize/2;
  int e = (i/uSize)*hs + i%hs; int o = e + N/2;
  ivec2 pe = uAcross ? ivec2(base+e, p.y) : ivec2(p.x, e), po = uAcross ? ivec2(base+o, p.y) : ivec2(p.x, o);
  float a = 6.28318530718*float(i%uSize)/float(uSize); vec2 w = vec2(cos(a), sin(a));
  o0 = texelFetch(t0, pe, 0) + mul2(w, texelFetch(t0, po, 0));
  o1 = texelFetch(t1, pe, 0) + mul2(w, texelFetch(t1, po, 0));
}`;
const ASSEMBLE = `
layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
uniform sampler2D t0, t1, tPrev; uniform int N, uC; uniform float uChop, uDecay, uFoamAt;
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy), q = ivec2(p.x + uC*N, p.y); vec4 a = texelFetch(t0, q, 0), b = texelFetch(t1, q, 0); float l = uChop;
  float J = (1.0 + l*b.z)*(1.0 + l*b.w) - l*l*a.w*a.w;
  float f = max(texelFetch(tPrev, p, 0).a*uDecay, smoothstep(uFoamAt, uFoamAt - 0.45, J));
  o0 = vec4(l*a.x, a.z, l*a.y, f); o1 = vec4(b.x, b.y, l*b.z, l*b.w);
}`;

export class Waves {
  constructor(renderer, { N = 256 } = {}) {
    this.r = renderer; this.N = N;
    const w = N * 3, data = new Float32Array(w * N * 4); let s = 20261228;
    const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return (s + 0.5) / 4294967296; };
    for (let i = 0; i < data.length; i += 4) { const r = Math.sqrt(-2 * Math.log(rnd())), a = 6.2831853 * rnd(); data[i] = r * Math.cos(a); data[i + 1] = r * Math.sin(a); }
    this.noise = new THREE.DataTexture(data, w, N, THREE.RGBAFormat, THREE.FloatType); this.noise.needsUpdate = true;
    const o = { count: 2, type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false, generateMipmaps: false };
    if (renderer.extensions.has('EXT_color_buffer_float')) o.type = THREE.FloatType;
    this.a = new THREE.WebGLRenderTarget(w, N, o); this.b = new THREE.WebGLRenderTarget(w, N, o);
    const cut = (i) => (6 * 2 * Math.PI) / TILES[i];
    this.spec = raw(SPECTRUM, { tNoise: { value: this.noise }, uT: { value: 0 }, uHs: { value: 1 }, uTp: { value: 6 }, uDir: { value: 0 }, uSpread: { value: 0.8 }, uSwell: { value: 0 }, uSwellDir: { value: 0 }, uSwellT: { value: 10 }, uL: { value: new THREE.Vector3(...TILES) }, uLo: { value: new THREE.Vector3(0.001, cut(1), cut(2)) }, uHi: { value: new THREE.Vector3(cut(1), cut(2), 1e4) }, uAmp: { value: new THREE.Vector3(1, 1, 1) }, N: { value: N } });
    this.fly = raw(BUTTERFLY, { t0: { value: null }, t1: { value: null }, N: { value: N }, uSize: { value: 2 }, uAcross: { value: true } });
    this.asm = raw(ASSEMBLE, { t0: { value: null }, t1: { value: null }, tPrev: { value: null }, N: { value: N }, uC: { value: 0 }, uChop: { value: 1 }, uDecay: { value: 0.98 }, uFoamAt: { value: 0.5 } });
  }
  bank() { // one set of finished tiles; neighbours on the page use different banks
    const mk = () => TILES.map(() => { const t = new THREE.WebGLRenderTarget(this.N, this.N, { count: 2, type: THREE.HalfFloatType, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, depthBuffer: false, generateMipmaps: true }); t.textures[1].anisotropy = 8; return t; });
    return { cur: mk(), old: mk(), owner: null };
  }
  update(bank, s, t, decay) {
    const u = this.spec.uniforms;
    u.uT.value = t; u.uHs.value = s.hs; u.uTp.value = s.tp; u.uDir.value = s.dir ?? 0.6; u.uSpread.value = s.spread ?? 0.85; u.uSwell.value = s.swell ?? 0; u.uSwellDir.value = s.swellDir ?? 0; u.uSwellT.value = s.swellT ?? 10; u.uAmp.value.set(...(s.amp ?? [1, 1, 1]));
    let src = this.a, dst = this.b; pass(this.r, this.spec, src);
    const f = this.fly.uniforms;
    for (const across of [true, false]) for (let size = 2; size <= this.N; size *= 2) { f.t0.value = src.textures[0]; f.t1.value = src.textures[1]; f.uSize.value = size; f.uAcross.value = across; pass(this.r, this.fly, dst); [src, dst] = [dst, src]; }
    [bank.cur, bank.old] = [bank.old, bank.cur];
    const a = this.asm.uniforms; a.t0.value = src.textures[0]; a.t1.value = src.textures[1]; a.uChop.value = s.chop ?? 1.1; a.uDecay.value = decay; a.uFoamAt.value = s.foamAt ?? 0.45;
    bank.cur.forEach((tgt, c) => { a.uC.value = c; a.tPrev.value = bank.old[c].textures[0]; pass(this.r, this.asm, tgt); });
  }
}

const OCEAN_VS = `
precision highp float; precision highp sampler2D;
in vec2 aGrid; uniform sampler2D tD0, tD1, tD2; uniform vec3 uL, uCam; uniform vec2 uOff0, uOff1, uOff2, uGridN; uniform float uYaw, uSpan, uR0, uR1, uTexN, uNear, uLift;
out vec3 vP; out vec2 vW; out float vH;
void main(){
  float r = uR0*pow(uR1/uR0, aGrid.x), a = uYaw + (aGrid.y - 0.5)*uSpan;
  vec2 w = vec2(sin(a), -cos(a))*r;
  float gap = max(r*(pow(uR1/uR0, 1.0/uGridN.x) - 1.0), r*uSpan/uGridN.y);
  vec3 lod = log2(max(vec3(gap)*uTexN/uL, vec3(1.0)));
  vec3 d = textureLod(tD0, (w+uOff0)/uL.x, lod.x).xyz + textureLod(tD1, (w+uOff1)/uL.y, lod.y).xyz + textureLod(tD2, (w+uOff2)/uL.z, lod.z).xyz;
  d *= smoothstep(uNear*0.4, uNear, r) * (1.0 - smoothstep(9000.0, 20000.0, r));
  vec3 p = vec3(w.x + d.x, d.y - r*r/1.4866e7 + uLift, w.y + d.z);
  vP = p - vec3(0.0, uCam.y, 0.0); vW = w; vH = d.y;
  gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.0);
}`;
const OCEAN_FS = `
precision highp float; precision highp sampler2D;
layout(location=0) out vec4 oC;
in vec3 vP; in vec2 vW; in float vH;
uniform sampler2D tS0, tS1, tS2, tD0, tD1, tD2, tRefl, tShore; uniform vec3 uL, uCam; uniform vec2 uOff0, uOff1, uOff2; uniform mat4 uReflM; uniform float uHasRefl, uHasShore; uniform vec4 uShoreBox;
uniform vec3 uDeep, uScat, uFoamCol, uShoal; uniform float uFoamEven, uRough, uFine, uFoam, uFog, uGlint, uPix, uShoals, uTime, uSmall;
uniform vec4 uGust; uniform vec4 uWakeA, uWakeB; uniform vec2 uWakeS;
uniform vec3 uLamp, uLampCol; uniform vec2 uBeam0, uBeam1; uniform float uBeamK;
${SKY_GLSL}
float spec(vec3 N, vec3 V, vec3 L, float s2){ vec3 H = normalize(L+V); float hn = max(dot(H,N), 0.05); float h2 = hn*hn; float D = exp(-(1.0-h2)/(h2*s2))/(3.1416*s2*h2*h2); float F = 0.02 + 0.98*pow(1.0 - max(dot(H,V),0.0), 5.0); return F*D/(4.0*max(max(dot(N,V), dot(N,L)), 0.12))*smoothstep(-0.02, 0.05, L.y); }
float wake(vec4 w, float s, vec2 p, out float slick){ // x, z, heading; s = strength
  vec2 d = p - w.xy; vec2 f = vec2(cos(w.z), sin(w.z)); float al = -dot(d, f), ac = abs(dot(d, vec2(-f.y, f.x))); slick = 0.0;
  if (al < -14.0) return 0.0;
  float a2 = max(al + 13.0, 0.0); float arm = exp(-pow((ac - 1.6 - a2*0.19)/(0.5 + a2*0.02), 2.0))*exp(-a2/75.0); float core = smoothstep(2.6 + al*0.02, 0.6, ac)*smoothstep(8.0, 16.0, al)*exp(-max(al-12.0,0.0)/110.0);
  slick = core*s; return (arm*0.75 + core*0.8)*s;
}
void main(){
  float d = length(vP); vec3 V = -vP/d;
  vec2 world = vW + uCam.xz;
  vec3 pat = texture(tNoiseA, world*0.0013 + uTime*0.0006).rgb; vec3 pat2 = texture(tNoiseA, world*0.0071 - uTime*0.0011).rgb;
  float paws = mix(1.0, 0.45 + 1.1*smoothstep(0.3, 0.7, pat.r*0.6 + pat2.g*0.4), 0.8);
  if (uGust.w > 0.0) { float g = exp(-dot(world-uGust.xy, world-uGust.xy)/(uGust.z*uGust.z)); paws = mix(paws*uSmall, 1.35, clamp(g*uGust.w*(0.6+0.8*pat2.r), 0.0, 1.0)); } else paws *= uSmall;
  vec4 s0 = texture(tS0, (vW+uOff0)/uL.x), s1 = texture(tS1, (vW+uOff1)/uL.y), s2 = texture(tS2, (vW+uOff2)/uL.z);
  s1 *= mix(1.0, paws, 0.6); s2 *= paws;
  vec4 s = s0 + s1 + s2; vec2 sl = s.xy/max(vec2(1.0) + s.zw, vec2(0.35));
  // glitter that keeps the size of a pixel at every distance
  float foot = d*uPix*1.6/0.2; float lv = max(log2(foot), 0.0), fl = floor(lv); float k1 = exp2(fl)*uL.y, k2 = k1*2.0;
  vec2 g1 = texture(tS1, (vW+uOff1)/k1 + fl*0.37 + uTime*0.011).xy, g2 = texture(tS1, (vW+uOff1)/k2 + (fl+1.0)*0.37 + uTime*0.011).xy; vec2 gl = mix(g1, g2, lv-fl);
  float far = smoothstep(14.0, 700.0, d); float rough = uRough*mix(0.5, 1.0, paws);
  float sig2 = mix(uFine, rough, far);
  vec2 jit = gl*uGlint*sqrt(rough)*far;
  sl += jit*0.35; sl *= mix(1.0, 0.55, smoothstep(300.0, 6000.0, d));
  vec3 N = normalize(vec3(-sl.x, 1.0, -sl.y)); vec3 Ns = normalize(vec3(-sl.x - jit.x, 1.0, -sl.y - jit.y));
  float ndv = dot(N, V); if (ndv < 0.02) { N = normalize(N + V*(0.03 - ndv)); ndv = 0.03; }
  ndv = min(0.5*(ndv + sqrt(ndv*ndv + 0.018)), 1.0); float sg = sqrt(sig2);
  float F = 0.02 + 0.98*pow(1.0 - ndv, 5.0*exp(-2.69*sg))/(1.0 + 22.7*pow(sg, 1.5));
  vec3 R = reflect(-V, N); R.y = abs(R.y) + sg*0.9*far; R = normalize(R);
  vec3 refl = skyCol(R);
  if (uHasRefl > 0.5) {
    vec4 rc = uReflM*vec4(vP.x, 0.0, vP.z, 1.0); vec2 ru = rc.xy/rc.w; vec2 off = (N.xz - vec2(0.0))*vec2(0.10, 0.16)/(1.0 + d*0.004); vec4 acc = vec4(0.0);
    float st = 0.004 + 0.5*sg*0.18; float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)))*43758.5453);
    for (int i = 0; i < 5; i++) { float o = (float(i) - 1.6 + j)*st; acc += textureLod(tRefl, clamp(ru + off + vec2(jit.x*0.05, o + jit.y*0.08), vec2(0.001), vec2(0.999)), 0.0); }
    acc *= 0.2; refl = refl*(1.0 - acc.a) + acc.rgb;
  }
  vec3 body = uDeep;
  if (uShoals > 0.0) { vec2 q = world*0.0021; float z = texture(tNoiseA, q*0.35).r*0.62 + texture(tNoiseA, q*1.1 + 0.3).g*0.28 + texture(tNoiseA, q*3.9).b*0.10; float bar = smoothstep(0.50, 0.74, z); float ch = smoothstep(0.035, 0.0, abs(texture(tNoiseA, q*0.22 + 0.61).g - 0.5)); bar *= 1.0 - 0.8*ch; float ca = pow(1.0 - abs(texture(tNoiseA, world*0.02 + sl*0.06 + uTime*0.004).r - texture(tNoiseA, world*0.023 - uTime*0.005).g), 9.0); float grass = smoothstep(0.52, 0.62, texture(tNoiseA, q*2.3 + 0.17).r)*smoothstep(0.2, 0.7, bar); body = mix(uDeep, uShoal, bar*uShoals); body = mix(body, vec3(0.62, 0.66, 0.50), smoothstep(0.72, 0.86, z)*0.75*uShoals); body = mix(body, uDeep*vec3(1.4, 1.5, 1.0), grass*0.45); body *= 1.0 + ca*bar*0.55; }
  float up = max(vH, 0.0); float back = pow(max(dot(-V, normalize(uSunDir + N*0.25)), 0.0), 3.0);
  body += uScat*(0.35*up*back + 0.18*pow(max(ndv,0.0), 2.0)*(0.6 + 0.4*clamp(vH*0.5, -1.0, 1.0)));
  vec3 col = mix(body, refl, F);
  float sigS = mix(uFine*1.6, rough*0.55, far);
  col += uSunCol*uSunSpec*min(spec(Ns, V, uSunDir, sigS), 90.0);
  if (uLampCol.r > 0.0) {
    vec3 T = uLamp - vP; float dl = length(T); vec2 q = -T.xz/max(length(T.xz), 0.01); float b = exp(-(1.0-dot(q,uBeam0))*uBeamK) + exp(-(1.0-dot(q,uBeam1))*uBeamK);
    vec3 e = uLampCol*(b + 0.0015)/(dl*dl + 900.0)*exp(-dl/26000.0);
    col += e*(min(spec(Ns, V, T/dl, sigS*1.4), 60.0) + 0.02*max(T.y/dl + dot(N.xz, T.xz/dl), 0.0));
  }
  float where = smoothstep(0.38, 0.66, texture(tNoiseA, world*0.0037 + 0.2).b*0.6 + pat.g*0.4); float fo = texture(tD0, (vW+uOff0)/uL.x).a*0.8 + texture(tD1, (vW+uOff1)/uL.y).a*0.85*mix(0.1, 1.0, where); fo *= mix(uFoamEven, 1.0, where);
  vec3 fp = texture(tNoiseA, world*0.09 + sl*0.12).rgb; vec3 fq = texture(tNoiseA, world*0.37 - sl*0.1).rgb; float lace = fp.g*0.55 + fq.b*0.45;
  fo *= uFoam; float f = smoothstep(1.42 - fo*1.25, 1.72 - fo*1.1, lace + 0.42);
  if (uHasShore > 0.5) { vec2 su = (world - uShoreBox.xy)/uShoreBox.zw; if (all(greaterThan(su, vec2(0.0))) && all(lessThan(su, vec2(1.0)))) { float sh = texture(tShore, su).r; float dist = (1.0 - sh)*16.0; float sw = sin(uTime*0.55 + pat2.r*14.0 + dist*0.55)*0.5 + 0.5; float edge = exp(-dist*(0.55 - 0.25*sw)); float lines = smoothstep(0.75, 1.0, sin(dist*0.9 + uTime*0.8 + pat2.g*10.0))*exp(-dist*0.22); float sf = clamp(edge*1.25 + lines*0.45, 0.0, 1.0)*step(0.02, sh); f = max(f, smoothstep(0.95 - sf*0.95, 1.25 - sf*0.75, lace + 0.35)); } }
  if (uWakeS.x > 0.0) { float a, b; float w = wake(uWakeA, uWakeS.x, world, a) + wake(uWakeB, uWakeS.y, world, b); f = max(f, smoothstep(0.9 - w*0.9, 1.25 - w*0.65, lace + 0.3)*min(w*2.0, 1.0)); }
  col = mix(col, uFoamCol*(0.42 + 0.95*N.y*lace), clamp(f, 0.0, 1.0)*0.92);
  vec3 hz = skyCol(normalize(vec3(vP.x, max(vP.y, 0.0) + d*0.004, vP.z)));
  col = mix(col, hz, 1.0 - exp(-d*uFog));
  oC = vec4(col, 1.0);
}`;

export class Ocean {
  constructor({ rings = 420, spokes = 380, texN = 256 } = {}) {
    const g = new THREE.BufferGeometry(), v = new Float32Array((rings + 1) * (spokes + 1) * 2), idx = new Uint32Array(rings * spokes * 6);
    let o = 0; for (let i = 0; i <= rings; i++) for (let j = 0; j <= spokes; j++) { v[o++] = i / rings; v[o++] = j / spokes; }
    o = 0; for (let i = 0; i < rings; i++) for (let j = 0; j < spokes; j++) { const a = i * (spokes + 1) + j, b = a + spokes + 1; idx[o++] = a; idx[o++] = b; idx[o++] = a + 1; idx[o++] = a + 1; idx[o++] = b; idx[o++] = b + 1; }
    g.setAttribute('aGrid', new THREE.BufferAttribute(v, 2)); g.setIndex(new THREE.BufferAttribute(idx, 1));
    const V2 = () => ({ value: new THREE.Vector2() }), V3 = (a = 0, b = 0, c = 0) => ({ value: new THREE.Vector3(a, b, c) }), T = () => ({ value: null }), F = (x = 0) => ({ value: x });
    this.u = { tD0: T(), tD1: T(), tD2: T(), tS0: T(), tS1: T(), tS2: T(), tRefl: T(), tShore: T(), uL: V3(...TILES), uCam: V3(), uOff0: V2(), uOff1: V2(), uOff2: V2(), uGridN: { value: new THREE.Vector2(rings, spokes) }, uYaw: F(), uSpan: F(2), uR0: F(1), uR1: F(60000), uTexN: F(texN), uNear: F(3), uLift: F(),
      uReflM: { value: new THREE.Matrix4() }, uHasRefl: F(), uHasShore: F(), uShoreBox: { value: new THREE.Vector4() }, uDeep: V3(), uScat: V3(), uFoamCol: V3(), uShoal: V3(), uRough: F(0.03), uFine: F(0.002), uFoam: F(1), uFoamEven: F(0.25), uFog: F(0.0001), uGlint: F(4), uPix: F(0.001), uShoals: F(), uTime: F(), uSmall: F(1), uGust: { value: new THREE.Vector4() }, uWakeA: { value: new THREE.Vector4() }, uWakeB: { value: new THREE.Vector4() }, uWakeS: V2(), uLamp: V3(), uLampCol: V3(), uBeam0: V2(), uBeam1: V2(), uBeamK: F(900) };
    this.material = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: OCEAN_VS, fragmentShader: OCEAN_FS, uniforms: this.u, side: THREE.DoubleSide });
    this.mesh = new THREE.Mesh(g, this.material); this.mesh.frustumCulled = false; this.scene = new THREE.Scene(); this.scene.add(this.mesh);
    this.u.tNoiseA = { value: noiseTex() };
  }
  bind(bank, cam, off) { // off: how far the water has travelled, in metres
    const u = this.u; for (let c = 0; c < 3; c++) { u['tD' + c].value = bank.cur[c].textures[0]; u['tS' + c].value = bank.cur[c].textures[1]; const L = TILES[c]; u['uOff' + c].value.set(((off[0] % L) + L) % L, ((off[1] % L) + L) % L); }
    u.uCam.value.copy(cam);
  }
}
