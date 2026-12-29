// Film finish: the lamp's beam in the haze, bloom, rain, exposure and a little grain.
import * as THREE from 'three';
import { pass, raw } from './sea.js';

const DOWN = `out vec4 o; uniform sampler2D t; uniform vec2 px, sc; uniform float first;
void main(){ vec2 uv = gl_FragCoord.xy*sc; vec4 a = texture(t, uv)*4.0; a += texture(t, uv+px*vec2(1,1)) + texture(t, uv+px*vec2(-1,1)) + texture(t, uv+px*vec2(1,-1)) + texture(t, uv+px*vec2(-1,-1)); a /= 8.0; if (first > 0.5) { a.rgb = min(a.rgb, vec3(60.0)); } o = vec4(a.rgb, 1.0); }`;
const UP = `out vec4 o; uniform sampler2D t, tb; uniform vec2 px, sc; uniform float k;
void main(){ vec2 uv = gl_FragCoord.xy*sc; vec3 a = vec3(0.0); a += texture(t, uv+px*vec2(-1,0)).rgb*2.0 + texture(t, uv+px*vec2(1,0)).rgb*2.0 + texture(t, uv+px*vec2(0,1)).rgb*2.0 + texture(t, uv+px*vec2(0,-1)).rgb*2.0; a += texture(t, uv+px*vec2(1,1)).rgb + texture(t, uv+px*vec2(-1,1)).rgb + texture(t, uv+px*vec2(1,-1)).rgb + texture(t, uv+px*vec2(-1,-1)).rgb + texture(t, uv).rgb*4.0; o = vec4(texture(tb, uv).rgb + a/16.0*k, 1.0); }`;
const FINAL = `out vec4 o; uniform sampler2D tC, tB, tDepth, tNoiseA; uniform vec2 sc, uClip; uniform vec3 uX, uY, uZ, uLamp, uLampCol, uTint, uLift; uniform vec2 uTan, uShift, uBeam0, uBeam1; uniform float uBeamLen; uniform float uBloom, uExp, uTime, uRain, uHaze, uVig, uSat, uFadeK; uniform vec3 uFade, uRainCol;
float beam(vec3 v, float depth, vec2 bd){
  vec3 b = vec3(bd.x, 0.004, bd.y); float B = dot(v,b), D = dot(v,-uLamp), E = dot(b,-uLamp); float den = max(1.0 - B*B, 3e-4); float t = max((B*E - D)/den, 0.0); vec3 q = v*t - uLamp; float s = dot(q, b); vec3 r = q - b*s; float w = 0.7 + max(s, 0.0)*0.0085; float g = exp(-dot(r,r)/(w*w));
  float n = texture(tNoiseA, (q.xz + uTime*3.0)*0.0021).r*0.9 + texture(tNoiseA, vec2(q.x + q.z, q.y*4.0)*0.0037 + uTime*0.004).g*0.35; n = mix(n, 0.6, smoothstep(700.0, 2600.0, length(uLamp)));
  float ph = 0.35 + 2.6*pow(0.5 - 0.5*B, 6.0);
  return g/(w*sqrt(den))*smoothstep(-0.5, 3.0, s)*exp(-max(s,0.0)/uBeamLen)*ph*(0.45 + n)*smoothstep(-w, w, depth - t)*smoothstep(0.5, 16.0, t);
}
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx)*0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x+q.y)*q.z); }
vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
void main(){
  vec2 uv = gl_FragCoord.xy*sc; vec2 n = uv*2.0 - 1.0; vec3 v = normalize(uX*(n.x-uShift.x)*uTan.x + uY*(n.y-uShift.y)*uTan.y - uZ);
  vec3 c = texture(tC, uv).rgb;
  if (uLampCol.r > 0.0) { float z = texture(tDepth, uv).r; float e = uClip.x*uClip.y/(uClip.y - z*(uClip.y - uClip.x)); float dist = z >= 1.0 ? 1e6 : e/max(dot(v, -uZ), 0.05); c += uLampCol*uHaze*(beam(v, dist, uBeam0) + beam(v, dist, uBeam1)); }
  c += texture(tB, uv).rgb*uBloom;
  if (uRain > 0.0) { float r = 0.0; for (int i = 0; i < 4; i++) { float f = float(i); vec2 p = vec2(uv.x*sc.y/sc.x, uv.y); p.x += p.y*(0.22 + 0.05*f); p *= vec2(46.0 + 34.0*f, 1.5 + 0.8*f); p.y += uTime*(5.2 - 0.6*f); float col = floor(p.x); p.y += h21(vec2(col, f))*17.0; vec2 id = vec2(col, floor(p.y)); float h = h21(id + f*7.0); vec2 q = fract(p); r += step(0.72, h)*smoothstep(0.5, 0.0, abs(q.x-0.5)*2.4)*smoothstep(0.0, 0.5, q.y)*smoothstep(1.0, 0.75, q.y)*(0.5 - 0.09*f); } c += uRainCol*r*uRain; }
  c = max(c*uExp, 0.0); c = aces(c); c = pow(c, vec3(1.0/2.2)); c = mix(vec3(dot(c, vec3(0.2126,0.7152,0.0722))), c, uSat); c = c*uTint + uLift*(1.0 - c);
  float vg = dot(n*vec2(0.72, 0.8), n*vec2(0.72, 0.8)); c *= 1.0 - uVig*vg*vg;
  c = mix(c, uFade, uFadeK);
  c += (h21(gl_FragCoord.xy + fract(uTime)*517.0) - 0.5)*0.018;
  o = vec4(c, 1.0);
}`;

export class Post {
  constructor(renderer, noise, samples) {
    this.r = renderer; this.samples = samples; this.levels = 6; const v = (x = 0) => ({ value: x }), V2 = () => ({ value: new THREE.Vector2() }), V3 = (a = 0) => ({ value: new THREE.Vector3(a, a, a) });
    this.down = raw(DOWN, { t: v(null), px: V2(), sc: V2(), first: v(0) }); this.up = raw(UP, { t: v(null), tb: v(null), px: V2(), sc: V2(), k: v(1) });
    this.u = { tC: v(null), tB: v(null), tDepth: v(null), tNoiseA: v(noise), sc: V2(), uClip: V2(), uX: V3(), uY: V3(), uZ: V3(), uLamp: V3(), uLampCol: V3(), uTint: V3(1), uLift: V3(0), uTan: V2(), uShift: V2(), uBeamLen: v(900), uBeam0: V2(), uBeam1: V2(), uBloom: v(0.06), uExp: v(1), uTime: v(0), uRain: v(0), uRainCol: V3(0.3), uHaze: v(1), uVig: v(0.25), uSat: v(1), uFade: V3(), uFadeK: v(0) };
    this.final = raw(FINAL, this.u);
  }
  size(w, h) {
    if (this.w === w && this.h === h) return; this.w = w; this.h = h; this.hdr?.dispose(); this.mips?.forEach((m) => m.dispose()); this.ups?.forEach((m) => m.dispose());
    const o = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    this.hdr = new THREE.WebGLRenderTarget(w, h, { ...o, samples: this.samples, depthTexture: new THREE.DepthTexture(w, h, THREE.UnsignedIntType) });
    this.mips = []; this.ups = []; for (let i = 0, a = w, b = h; i < this.levels; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); this.mips.push(new THREE.WebGLRenderTarget(a, b, { ...o, depthBuffer: false })); this.ups.push(new THREE.WebGLRenderTarget(a, b, { ...o, depthBuffer: false })); }
  }
  finish(clip) {
    const d = this.down.uniforms, p = this.up.uniforms; let src = this.hdr;
    this.mips.forEach((m, i) => { d.t.value = src.texture; d.px.value.set(1 / src.width, 1 / src.height); d.sc.value.set(1 / m.width, 1 / m.height); d.first.value = i ? 0 : 1; pass(this.r, this.down, m); src = m; });
    let hi = this.mips[this.levels - 1];
    for (let i = this.levels - 2; i >= 0; i--) { p.t.value = hi.texture; p.tb.value = this.mips[i].texture; p.px.value.set(1 / hi.width, 1 / hi.height); p.sc.value.set(1 / this.mips[i].width, 1 / this.mips[i].height); p.k.value = 1.25; pass(this.r, this.up, this.ups[i]); hi = this.ups[i]; }
    this.u.tC.value = this.hdr.texture; this.u.tDepth.value = this.hdr.depthTexture; this.u.tB.value = hi.texture; this.u.sc.value.set(1 / this.w, 1 / this.h);
    this.r.setRenderTarget(null); if (clip) { this.r.setScissorTest(true); const pr = this.r.getPixelRatio(); this.r.setScissor(...clip.map((v) => v / pr)); } // clip is in real pixels, three multiplies by the pixel ratio
    pass(this.r, this.final, null); this.r.setScissorTest(false);
  }
}
