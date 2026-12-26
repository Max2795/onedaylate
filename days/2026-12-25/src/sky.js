// The sky: a colour gradient that runs from dusk to sunrise, a Milky Way painted once by a shader, real point stars, and star trails.
import * as THREE from 'three';
import { GLSL_NOISE, rng, DEG } from './util.js';

let milkyTex = null; const milkyIn = { value: 0, from: -1 };
// Paints the Milky Way into a texture once (galactic latitude and longitude on the two axes).
export function bakeMilky(renderer, w = 2048, onDry = null) {
  if (milkyTex) return milkyTex;
  const rt = new THREE.WebGLRenderTarget(w, w / 2, { type: THREE.HalfFloatType, depthBuffer: false, wrapS: THREE.RepeatWrapping });
  const mat = new THREE.ShaderMaterial({ depthTest: false, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: `varying vec2 v; ${GLSL_NOISE}
    float rf(vec3 p){ float a=.5, s=0.; for(int i=0;i<6;i++){ float v = 1. - abs(2.*n3(p) - 1.); s += a*v*v; p = p*2.07 + vec3(3.1,1.7,5.3); a*=.52; } return s; }
    void main(){
      float lon = (v.x - .5) * 6.28318, lat = (v.y - .5) * 3.14159; vec3 d = vec3(cos(lat) * cos(lon), sin(lat), cos(lat) * sin(lon));
      vec3 w = vec3(fbm3(d * 4. + 1.), fbm3(d * 4. + 8.), fbm3(d * 4. + 15.)) - .5; vec3 q = d + w * .10;
      float bulge = exp(-lon * lon * 2.2), la = lat + w.x * .10; float width = mix(.10, .185, bulge);
      float band = exp(-pow(abs(la) / width, 1.7)), halo = exp(-pow(abs(lat) / .42, 1.5));
      float cl = fbm3(q * 11.), fine = fbm3(q * 46.); float cloud = smoothstep(.22, .86, cl * .5 + fine * .52);
      float glow = band * (.62 + .72 * cloud) * (.38 + 1.35 * bulge) + halo * (.07 + .12 * bulge) * (.5 + cl);
      // dust: a torn dark ribbon along the middle, with branches
      float mid = la - .008 - .05 * w.y; float ribbon = exp(-pow(abs(mid) / (.030 + .026 * bulge), 1.6)); float torn = smoothstep(.34, .62, rf(q * 9.5 + 4.) * .72 + fine * .36);
      float br = smoothstep(.60, .86, rf(q * vec3(17., 11., 17.) + 9.)) * exp(-pow(abs(la) / .12, 2.)); float dust = clamp(ribbon * torn * 1.15 + br * .85, 0., 1.);
      vec3 warm = vec3(1., .83, .70), cool = vec3(.62, .74, 1.); vec3 c = mix(cool, warm, clamp(bulge * 1.0 + .25 - abs(la) * 1.5, 0., 1.)) * glow;
      c *= mix(vec3(1.), vec3(.13, .085, .065), dust);
      float neb = smoothstep(.70, .88, fbm3(d * 15. + 31.) + .12 * band) * band; c += neb * vec3(.80, .16, .20) * .5 * (1. - dust * .6);
      vec2 g = v * vec2(2048., 1024.); float s1 = h21(floor(g)), s2 = h21(floor(g * .5) + 51.); c += (pow(s1, 26.) * .55 + pow(s2, 70.) * .5) * (band + halo * .16) * (1. - dust * .85) * mix(vec3(1., .92, .84), vec3(.8, .88, 1.), s2);
      gl_FragColor = vec4(c, 1.);
    }` });
  const s = new THREE.Scene(), c = new THREE.Camera(); s.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));
  const clear = renderer.getRenderTarget(); renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 1); renderer.clear();
  // the painting is a heavy shader, so it is compiled in the background and the galaxy fades in when it is dry
  const paint = () => { if (milkyIn.from >= 0) return; const old = renderer.getRenderTarget(); renderer.setRenderTarget(rt); renderer.render(s, c); renderer.setRenderTarget(old); mat.dispose(); milkyIn.from = performance.now(); if (onDry) onDry(); };
  renderer.compileAsync(s, c).then(paint, paint); renderer.setRenderTarget(clear);
  return (milkyTex = rt.texture);
}

// Colours of the hour. All values are linear light.
export const HOURS = {
  dusk: { zen: [0.0045, 0.0058, 0.0095], mid: [0.0125, 0.0128, 0.0175], hor: [0.075, 0.042, 0.032], glow: [0.95, 0.30, 0.085], glowW: 0.125, stars: 1, milky: 1.15, fog: [0.036, 0.026, 0.026], sun: [0, 0, 0] },
  night: { zen: [0.0035, 0.004, 0.0065], mid: [0.0075, 0.0078, 0.0105], hor: [0.02, 0.016, 0.017], glow: [0.10, 0.045, 0.025], glowW: 0.12, stars: 1.15, milky: 1.45, fog: [0.012, 0.0105, 0.012], sun: [0, 0, 0] },
  predawn: { zen: [0.016, 0.022, 0.036], mid: [0.06, 0.062, 0.08], hor: [0.40, 0.23, 0.17], glow: [1.0, 0.42, 0.18], glowW: 0.2, stars: 0.5, milky: 0.2, fog: [0.15, 0.105, 0.095], sun: [0, 0, 0] },
  sunrise: { zen: [0.13, 0.215, 0.33], mid: [0.40, 0.42, 0.46], hor: [1.02, 0.66, 0.44], glow: [1.9, 0.92, 0.42], glowW: 0.34, stars: 0.0, milky: 0, fog: [0.72, 0.50, 0.38], sun: [26, 13, 6] },
};

export function createSky({ renderer, stars = 7000, low = false, seed = 5, galaxy = { at: [-0.3, 0.36, -1], tilt: 0.95 }, pole = [0, 0.4, 1], still = false, dry = null }) {
  const root = new THREE.Group(); root.frustumCulled = false;
  const U = { tM: { value: bakeMilky(renderer, low ? 2048 : 3072, dry) }, uGal: { value: new THREE.Matrix3() }, uCel: { value: new THREE.Matrix3() }, uZen: { value: new THREE.Vector3() }, uMid: { value: new THREE.Vector3() }, uHor: { value: new THREE.Vector3() }, uGlow: { value: new THREE.Vector3() }, uGlowW: { value: 0.2 }, uMilky: { value: 1 }, uIn: milkyIn, uDir: { value: new THREE.Vector3(-0.6, 0, -0.8).normalize() }, uSunDir: { value: new THREE.Vector3(0, 0.05, -1) }, uSun: { value: new THREE.Vector3() } };
  const mat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: false, uniforms: U, vertexShader: 'varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.); gl_Position = p; }', fragmentShader: `
    varying vec3 d; uniform sampler2D tM; uniform mat3 uGal, uCel; uniform vec3 uZen, uMid, uHor, uGlow, uDir, uSunDir, uSun; uniform float uGlowW, uMilky, uIn;
    float hh(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){ vec3 n = normalize(d); float y = n.y, e = max(y, 0.);
      vec3 c = mix(uHor, uMid, smoothstep(0., .20, e)); c = mix(c, uZen, smoothstep(.10, .72, e));
      float az = max(dot(normalize(vec3(n.x, 0., n.z)), normalize(vec3(uDir.x, 0., uDir.z))), 0.);
      c += uGlow * exp(-e / uGlowW * 2.6) * pow(az, 2.6) ;
      c += uGlow * vec3(.9, .35, .2) * exp(-pow(e / (uGlowW * .28), 1.1)) * pow(az, 7.) * .7;
      if (uMilky > 0.) { vec3 g = uGal * (uCel * n); vec2 uv = vec2(atan(g.z, g.x) / 6.28318 + .5, asin(clamp(g.y, -1., 1.)) / 3.14159 + .5);
        vec3 m = textureGrad(tM, uv, vec2(.0005, 0.), vec2(0., .0005)).rgb; c += (pow(m, vec3(1.35)) * .070 + m * .006) * vec3(.84, .93, 1.16) * uMilky * uIn * smoothstep(-.02, .30, y); }
      float sd = max(dot(n, uSunDir), 0.); c += uSun * (smoothstep(.99984, .99991, sd) + pow(sd, 1400.) * .10 + pow(sd, 90.) * .016);
      c += (hh(gl_FragCoord.xy) - .5) * .0012;
      gl_FragColor = vec4(max(c, 0.), 1.); }` });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), mat); dome.renderOrder = -10; dome.frustumCulled = false; root.add(dome);

  // Stars: a real power law of brightness, more of them along the galaxy.
  const R = rng(seed), P = [], C = [], S = [];
  // the galaxy's centre sits at `at`; `tilt` leans the band
  const gc = new THREE.Vector3(...galaxy.at).normalize(), side = new THREE.Vector3(0, 1, 0).cross(gc).normalize(), upp = gc.clone().cross(side), gn = side.clone().multiplyScalar(Math.sin(galaxy.tilt)).addScaledVector(upp, Math.cos(galaxy.tilt)), g3 = gc.clone().cross(gn);
  const inv = new THREE.Matrix4().makeBasis(gc, gn, g3), galM = inv.clone().invert(); U.uGal.value.setFromMatrix4(galM);
  const col = new THREE.Color();
  for (let i = 0; i < stars; i++) {
    const v = new THREE.Vector3();
    if (i % 5 < 3) { const lon = (R() + R() + R() - 1.5) * 2.0, lat = (R() + R() + R() - 1.5) * 0.26; v.set(Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon)).applyMatrix4(inv); } else { const z = R() * 2 - 1, a = R() * 6.2832, r = Math.sqrt(1 - z * z); v.set(r * Math.cos(a), z, r * Math.sin(a)); }
    P.push(v.x, v.y, v.z); const m = Math.pow(R(), 30); S.push(0.09 + 0.2 * R() * R() + m * 5);
    const t = R(); col.setRGB(...(t < 0.18 ? [1, 0.72, 0.48] : t < 0.45 ? [1, 0.9, 0.78] : t < 0.8 ? [0.95, 0.97, 1] : [0.68, 0.8, 1])); C.push(col.r, col.g, col.b);
  }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); sg.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); sg.setAttribute('mag', new THREE.Float32BufferAttribute(S, 1));
  const SU = { uT: { value: 0 }, uA: { value: 1 }, uPx: { value: 1 }, uCel: U.uCel, uQuiet: { value: new THREE.Vector4(9, 9, 9, 9) } }; // uQuiet: a box on the screen (left, bottom, right, top) where stars dim, so they do not sit between the letters
  const points = new THREE.Points(sg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: SU, vertexShader: `attribute vec3 color; attribute float mag; varying vec3 vC; varying float vB; uniform float uT, uA, uPx; uniform mat3 uCel; uniform vec4 uQuiet;
    void main(){ vec3 p = position * uCel; float hz = smoothstep(.0, .22, p.y); float tw = 1. + .32 * sin(uT * (2. + fract(mag * 91.7) * 5.) + mag * 700.) * (1. - hz * .7);
      float s = (.95 + sqrt(mag) * 1.2) * uPx; vec4 q = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(p, 1.); vec2 n = q.xy / max(q.w, .0001), lo = smoothstep(uQuiet.xy - .05, uQuiet.xy, n), hi = 1. - smoothstep(uQuiet.zw, uQuiet.zw + .05, n); vB = mag * uA * tw * hz * hz * (1. - .94 * lo.x * lo.y * hi.x * hi.y); float k = min(vB * 1.5, 3.2); vC = color * k; gl_PointSize = s * 1.6; q.z = q.w * .999999; gl_Position = q; }`,
    fragmentShader: 'varying vec3 vC; varying float vB; void main(){ vec2 q = gl_PointCoord - .5; float r = length(q) * 2.; float a = exp(-r * r * 4.2); gl_FragColor = vec4(vC * a, 1.); }' }));
  points.renderOrder = -9; points.frustumCulled = false; root.add(points);

  // Star trails: each star drawn as an arc round the pole, as long as the Earth has turned.
  const poleV = new THREE.Vector3(...pole).normalize(); let trails = null; const TU = { uSpan: { value: 0 }, uA: { value: 0 }, uPole: { value: poleV } };
  function makeTrails() {
    const n = low ? 2400 : 3400, seg = low ? 24 : 44, tp = [], tt = [], tc = []; const R2 = rng(77), ax = poleV;
    const e1 = new THREE.Vector3(1, 0, 0).cross(ax).normalize(), e2 = ax.clone().cross(e1);
    for (let i = 0; i < n; i++) {
      const th = Math.acos(1 - Math.pow(R2(), 0.86) * 1.62), a = R2() * 6.2832, s = Math.sin(th); const v = ax.clone().multiplyScalar(Math.cos(th)).addScaledVector(e1, s * Math.cos(a)).addScaledVector(e2, s * Math.sin(a));
      const b = 0.10 + Math.pow(R2(), 4) * 1.15, t = R2(), c = t < 0.22 ? [1, 0.64, 0.36] : t < 0.5 ? [1, 0.88, 0.72] : t < 0.78 ? [0.92, 0.95, 1] : [0.58, 0.74, 1];
      for (let k = 0; k < seg; k++) for (const q of [k, k + 1]) { tp.push(v.x, v.y, v.z); tt.push(q / seg); tc.push(c[0] * b, c[1] * b, c[2] * b); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(tp, 3)); g.setAttribute('aT', new THREE.Float32BufferAttribute(tt, 1)); g.setAttribute('color', new THREE.Float32BufferAttribute(tc, 3));
    trails = new THREE.LineSegments(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: TU, vertexShader: `attribute float aT; attribute vec3 color; varying vec3 vC; uniform float uSpan, uA; uniform vec3 uPole;
      void main(){ float a = -uSpan * aT, c = cos(a), s = sin(a); vec3 p = position * c + cross(uPole, position) * s + uPole * dot(uPole, position) * (1. - c);
        vC = color * uA * smoothstep(0., .16, p.y) * (.35 + .65 * (1. - aT)); gl_Position = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(p, 1.); gl_Position.z = gl_Position.w * .999999; }`, fragmentShader: 'varying vec3 vC; void main(){ gl_FragColor = vec4(vC, 1.); }' }));
    trails.renderOrder = -8; trails.frustumCulled = false; root.add(trails);
  }

  const cur = {}; const q = new THREE.Quaternion(), m4 = new THREE.Matrix4();
  return {
    root, pole: poleV, U, cur,
    // Mix two hours of the day.
    hour(a, b = a, t = 0) {
      SU.uQuiet.value.set(9, 9, 9, 9);
      const A = HOURS[a], B = HOURS[b], mx = (k) => (Array.isArray(A[k]) ? A[k].map((v, i) => v + (B[k][i] - v) * t) : A[k] + (B[k] - A[k]) * t);
      U.uZen.value.set(...mx('zen')); U.uMid.value.set(...mx('mid')); U.uHor.value.set(...mx('hor')); U.uGlow.value.set(...mx('glow')); U.uGlowW.value = mx('glowW'); U.uMilky.value = mx('milky'); U.uSun.value.set(...mx('sun')); SU.uA.value = cur.stars = mx('stars'); cur.fog = mx('fog');
      points.visible = SU.uA.value > 0.01;
    },
    time(t, px) { milkyIn.value = milkyIn.from < 0 ? 0 : still ? 1 : Math.min(1, (performance.now() - milkyIn.from) / 1400); SU.uT.value = still ? 0 : t; SU.uPx.value = px; },
    // Dim the stars behind a block of text; hour() lifts it again for the next shot.
    quiet(r) { const w = innerWidth, h = (document.getElementById("film")?.clientHeight || innerHeight); if (r.width) SU.uQuiet.value.set(r.left / w * 2 - 1.02, 1 - r.bottom / h * 2, r.right / w * 2 - 1, 1 - r.top / h * 2); },
    turn(angle) { m4.makeRotationFromQuaternion(q.setFromAxisAngle(poleV, angle)); U.uCel.value.setFromMatrix4(m4); },
    trail(span, alpha) { if (alpha > 0.001 && !trails) makeTrails(); if (trails) { trails.visible = alpha > 0.001; TU.uSpan.value = span; TU.uA.value = alpha; } SU.uA.value = cur.stars * (1 - Math.min(1, alpha * 0.85)); points.visible = SU.uA.value > 0.01; },
    glowAt(x, z) { U.uDir.value.set(x, 0, z).normalize(); },
    sunAt(v) { U.uSunDir.value.copy(v).normalize(); },
  };
}
export { DEG };
