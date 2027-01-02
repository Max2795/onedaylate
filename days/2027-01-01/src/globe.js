// The globe: plaster ball, twelve paper strips that bend, the finished map, and the marks stood on it.
import * as THREE from 'three';
import { clamp, easeInOut, lerp, ok, onBall, RAD, smooth } from './util.js';
import { brass, FLOOR, paint, rod } from './workshop.js';

const blank = (c) => { const d = document.createElement('canvas'); d.width = d.height = 4; const g = d.getContext('2d'); g.fillStyle = c; g.fillRect(0, 0, 4, 4); return new THREE.CanvasTexture(d); };
export const tex = (canvas, srgb = true) => { const t = new THREE.CanvasTexture(canvas); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; };
const unit = (box) => new THREE.Vector4((box[0] + 180) / 360, (box[1] + 90) / 180, (box[2] - box[0]) / 360, (box[3] - box[1]) / 180);

export const shared = {
  uEast: { value: blank('#888') }, uWest: { value: blank('#888') }, uMarks: { value: blank('rgba(0,0,0,0)') }, uEarth: { value: blank('#123') }, uLand: { value: blank('#000') }, uCloud: { value: blank('#000') }, uGrain: { value: blank('#888') },
  uEastBox: { value: new THREE.Vector4(0, 0, 1, 1) }, uWestBox: { value: new THREE.Vector4(0, 0, 1, 1) }, uEastOn: { value: 0 }, uWestOn: { value: 0 }, uFive: { value: 0 }, uPhoto: { value: 0 }, uDrift: { value: 0 }, uSun: { value: new THREE.Vector3(-1, 0.3, 0.5) },
};
export function setSheet(which, sheet) { const t = tex(sheet.canvas); shared['u' + which].value = t; shared['u' + which + 'Box'].value = unit(sheet.box); shared['u' + which + 'On'].value = 1; if (sheet.marks) shared.uMarks.value = tex(sheet.marks); return t; }

/** Printed paper. Both the loose strips and the finished globe wear it. */
export function mapMaterial(map, loose) {
  const m = new THREE.MeshStandardMaterial({ map, roughness: loose ? 0.82 : 0.5, side: loose ? THREE.DoubleSide : THREE.FrontSide });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, shared);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      uniform sampler2D uEast, uWest, uMarks, uEarth, uLand, uCloud, uGrain; uniform vec4 uEastBox, uWestBox; uniform float uEastOn, uWestOn, uFive, uPhoto, uDrift;
      float inBox(vec2 q) { vec2 e = smoothstep(vec2(0.), vec2(.05), q) * smoothstep(vec2(0.), vec2(.05), 1. - q); return e.x * e.y; }`)
      .replace('#include <map_fragment>', `
      vec3 ink = texture2D(map, vMapUv).rgb;
      vec2 qe = (vMapUv - uEastBox.xy) / uEastBox.zw, qw = (vMapUv - uWestBox.xy) / uWestBox.zw;
      vec3 te = texture2D(uEast, clamp(qe, 0., 1.)).rgb, tw = texture2D(uWest, clamp(qw, 0., 1.)).rgb; vec4 mk = texture2D(uMarks, clamp(qe, 0., 1.));
      ink = mix(ink, te, inBox(qe) * uEastOn); ink = mix(ink, tw, inBox(qw) * uWestOn);
      ink = mix(ink, mk.rgb, mk.a * uFive * inBox(qe));
      float gr = texture2D(uGrain, vMapUv * vec2(48., 24.)).r; ink *= .93 + gr * .14;
      float seaShine = 0.;
      ${loose ? 'if (!gl_FrontFacing) ink = vec3(.9, .88, .8) * (.93 + gr * .14);' : `
      if (uPhoto > .001) {
        vec2 cu = vMapUv + vec2(uDrift, 0.);
        float land = texture2D(uLand, vMapUv).r, n = texture2D(uCloud, vMapUv * vec2(3., 2.) + .31).g, n2 = texture2D(uCloud, vMapUv * vec2(9., 5.)).g;
        vec3 e = texture2D(uEarth, vMapUv).rgb; e *= mix(1., .62 + .5 * n + .28 * n2, land);
        float c = texture2D(uCloud, cu).r, sh = texture2D(uCloud, cu + vec2(-.0035, .003)).r;
        e *= 1. - .5 * sh * (1. - c); e = mix(e, vec3(.93, .95, .97), c);
        seaShine = (1. - land) * (1. - c) * uPhoto;
        float k = smoothstep(0., 1., clamp(uPhoto * 1.7 - .7 * (1. - gr), 0., 1.)); ink = mix(ink, e, k);
      }`}
      diffuseColor.rgb *= ink;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(roughness, mix(.95, .36, seaShine), uPhoto);');
  };
  m.customProgramCacheKey = () => 'map' + loose;
  return m;
}

/** Cloud systems for the far view, baked once: r = cloud, g = plain noise for the land. */
export function bakeClouds(renderer, W) {
  const rt = new THREE.WebGLRenderTarget(W, W / 2, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.MirroredRepeatWrapping, depthBuffer: false });
  const m = new THREE.ShaderMaterial({ depthTest: false, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: `varying vec2 v;
    float h(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
    float n(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f); return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
    float fbm(vec3 p){ float a = .5, s = 0.; for(int i=0;i<7;i++){ s += a*n(p); p = p*2.03 + 7.1; a *= .52; } return s; }
    vec3 at(float la, float lo){ return vec3(cos(la)*sin(lo), sin(la), cos(la)*cos(lo)); }
    vec3 swirl(vec3 p, vec3 c, float r, float s){ float d = acos(clamp(dot(p,c),-1.,1.)) / r; float a = s * exp(-d*d*1.6); return p*cos(a) + cross(c,p)*sin(a) + c*dot(c,p)*(1.-cos(a)); }
    void main(){ float la = (v.y-.5)*3.14159, lo = (v.x-.5)*6.28318; vec3 p = at(la,lo), q = p;
      q = swirl(q, at(.86,-.5), .3, 2.9); q = swirl(q, at(.84,1.9), .28, 2.6); q = swirl(q, at(-.85,.25), .32, -3.); q = swirl(q, at(-.78,1.25), .28, -2.8); q = swirl(q, at(-.9,-1.2), .32, -2.8); q = swirl(q, at(.8,2.9), .3, 2.8); q = swirl(q, at(-.24,1.2), .14, -3.6); q = swirl(q, at(.75,-2.4), .34, 3.);
      vec3 w = vec3(fbm(q*2.1), fbm(q*2.1+4.), fbm(q*2.1+9.)) - .5; float f = fbm(q*vec3(3.1,5.4,3.1) + w*2.3), d = fbm(q*11. + w*3.);
      float L = abs(la), band = .17*exp(-pow((la+.03)/.13,2.)) + .13*smoothstep(.5,.95,L) - .17*exp(-pow((L-.4)/.17,2.));
      float c = smoothstep(.49,.8, f + band + (d-.5)*.46); c *= .5 + .9*fbm(p*24. + w*8.); c += .22*smoothstep(.5,.8,fbm(p*15. + w*5.))*smoothstep(.4,.62,f + band); c = clamp(pow(c,1.1),0.,.97);
      gl_FragColor = vec4(c, fbm(p*9.), 0., 1.); }` });
  const s = new THREE.Scene(); s.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m)); const c = new THREE.Camera();
  renderer.setRenderTarget(rt); renderer.render(s, c); renderer.setRenderTarget(null); m.dispose(); shared.uCloud.value = rt.texture;
}

// ---------- the strips ----------
const NX = 10, NY = 60, N = 12, STEP = 0.36, DUR = 2.3, CONTACT = 1.47, TAIL = 3.3, FIRST = -105;
export const TOTAL = (N - 1) * STEP + DUR + TAIL, END_LON = 394;
/** Which longitude faces the reader, T seconds into the making. */
export function front(T) {
  const rate = 30 / STEP, T1 = (N - 1) * STEP + DUR, t = T < 1 ? (T * T + 1) / 2 : Math.min(T, T1), a = FIRST - 24 + rate * (t - CONTACT);
  if (T <= T1) return a;
  const u = clamp((T - T1) / TAIL), d = END_LON - a, v = Math.min(rate * TAIL, 3 * d); // leave at speed, arrive at rest
  return a + v * (u - 2 * u * u + u * u * u) + d * (3 * u * u - 2 * u * u * u);
}
export class Strips {
  constructor(material, wide) {
    this.group = new THREE.Group(); this.wide = wide;
    this.items = Array.from({ length: N }, (_, i) => {
      const lon = FIRST + 30 * i, L = ((lon + 540) % 360) - 180, g = new THREE.BufferGeometry(), nv = (NX + 1) * (NY + 1), uv = new Float32Array(nv * 2), ix = [];
      for (let j = 0, k = 0; j <= NY; j++) for (let x = 0; x <= NX; x++, k += 2) { uv[k] = (L + (x / NX - 0.5) * 30 + 180) / 360; uv[k + 1] = j / NY; if (j < NY && x < NX) { const a = j * (NX + 1) + x, b = a + NX + 1; ix.push(a, a + 1, b + 1, a, b + 1, b); } }
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(nv * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(nv * 3), 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(ix);
      const m = new THREE.Mesh(g, material); m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; m.frustumCulled = false; this.group.add(m);
      const slot = (L + 165) / 30, j1 = Math.sin(i * 12.9898) * 43758.5, j = (j1 - Math.floor(j1)) - 0.5;
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, j * 0.05, 'XYZ'));
      return { m, L, lon, flat: new THREE.Vector3((slot - 5.5) * 0.545, FLOOR + 0.012 + (i % 3) * 0.002, 2.78 + j * 0.16), q, last: -1, j };
    });
  }
  // One strip, bent: gently while it flies, then pressed on from the equator to the poles.
  bend(it, loose, press) {
    const key = loose * 10 + press * 1000; if (Math.abs(key - it.last) < 1e-5) return; it.last = key;
    const P = it.m.geometry.attributes.position.array, half = NY / 2, dphi = Math.PI / NY;
    const put = (j, th, y, z) => { const phi = (j / NY - 0.5) * Math.PI, c = this.k(j, loose, press), r = Math.cos(phi); const nx = Math.sin(th), nz = Math.cos(th), dy = nx * r - Math.cos(th) * Math.sin(phi) , dz = nz * r + Math.sin(th) * Math.sin(phi);
      for (let x = 0; x <= NX; x++) { const d = (x / NX - 0.5) * 30 * RAD, o = (j * (NX + 1) + x) * 3, s = c < 1e-3 ? d : Math.sin(c * d) / c, e = c < 1e-3 ? 0 : (Math.cos(c * d) - 1) / c; P[o] = r * s; P[o + 1] = y + dy * e * r; P[o + 2] = z + dz * e * r; } };
    put(half, 0, 0, 0);
    for (const s of [1, -1]) { let th = 0, y = 0, z = 0; for (let n = 1; n <= half; n++) { const j = half + s * n, k = (this.k(j, loose, press) + this.k(j - s, loose, press)) / 2, mid = th + k * dphi / 2; y += Math.cos(mid) * dphi; z -= Math.sin(mid) * dphi; th += k * dphi; put(j, s * th, s * y, z); } }
    it.m.geometry.attributes.position.needsUpdate = true; it.m.geometry.computeVertexNormals();
  }
  k(j, loose, press) { const a = Math.abs(j / NY - 0.5) * 2; return lerp(loose, 1, smooth(0, 0.4, press * 1.4 - a)); }
  pose(T, spin) {
    const M = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), up = new THREE.Vector3(), tq = new THREE.Quaternion(), tp = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3();
    this.items.forEach((it, i) => {
      const t = clamp((T - i * STEP) / DUR), fly = easeInOut(clamp(t / 0.66)), press = clamp((t - 0.6) / 0.4);
      M.copy(spin.matrixWorld).multiply(new THREE.Matrix4().makeRotationY(it.L * RAD)).multiply(new THREE.Matrix4().makeTranslation(0, 0, 1.003)); M.decompose(tp, tq, up);
      // a low arc: up off the bench, forward, then on to the ball
      a.copy(it.flat).lerp(tp, 0.2); a.y += 1.15; a.z += 0.7; b.set(0, 0.12, 1.15).applyQuaternion(tq).add(tp);
      const u = fly, v = 1 - u; p.set(0, 0, 0).addScaledVector(it.flat, v * v * v).addScaledVector(a, 3 * v * v * u).addScaledVector(b, 3 * v * u * u).addScaledVector(tp, u * u * u);
      q.copy(it.q).slerp(tq, smooth(0.05, 0.86, u));
      if (t > 0 && t < 0.56) q.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.sin(t * 9 + i) * 0.1 * (1 - smooth(0.3, 0.56, t)), 0, it.j * Math.sin(t * 4.4) * 0.7 * (1 - smooth(0.3, 0.56, t)))));
      it.m.matrix.compose(p, q, one); it.m.matrixWorldNeedsUpdate = true;
      this.bend(it, t <= 0 ? 0 : Math.min(0.72, t * 2.1) * (1 + 0.16 * Math.sin(t * 13 + i)), press);
    });
  }
}

// ---------- marks on the globe ----------
const up = new THREE.Vector3(0, 1, 0);
export function makePin(lat, lon, color) {
  const g = new THREE.Group(), n = new THREE.Vector3(...onBall(lat, lon)); g.position.copy(n); g.quaternion.setFromUnitVectors(up, n);
  const needle = rod(0.0016, 0.05, paint(ok(0.78, 0.01, 250), 0.25, { metalness: 1 }), 0.0022, 8); needle.position.y = 0.025; g.add(needle);
  const bead = new THREE.Mesh(new THREE.SphereGeometry(0.0115, 24, 18), paint(color, 0.22)); bead.position.y = 0.056; bead.castShadow = true; g.add(bead); g.userData.n = n; return g;
}
const arc = (a, b, n = 64, r = 1.0035) => { const A = new THREE.Vector3(...onBall(...a)), B = new THREE.Vector3(...onBall(...b)), w = A.angleTo(B), o = []; for (let i = 0; i <= n; i++) { const t = i / n; o.push(A.clone().multiplyScalar(Math.sin((1 - t) * w) / Math.sin(w)).addScaledVector(B, Math.sin(t * w) / Math.sin(w)).multiplyScalar(r)); } return o; };
const tube = (pts, r, mat, seg = pts.length * 2) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), seg, r, 6), mat);
const inkMat = (c, dash = 0) => { const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: { value: c }, p: { value: 0 }, a: { value: 1 }, t: { value: 0 }, d: { value: dash } }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `varying vec2 v; uniform vec3 c; uniform float p, a, t, d;
  void main(){ if (v.x > p) discard; float k = a; if (d > 0.) { float x = fract(v.x * d - t); k *= smoothstep(0., .12, x) * (1. - smoothstep(.5, .78, x)) * smoothstep(0., .1, v.x) * smoothstep(1., .9, v.x); } if (k < .01) discard; gl_FragColor = vec4(c, k);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }` }); return m; };
const toward = (m, A, B) => { const d = B.clone().sub(A), L = d.length(); m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(up, d.normalize()); m.scale.y = L; };

/** Brass dividers, the tool for measuring a map. They stand on one place and walk a leg to the other. */
export function makeDividers(a, b) {
  const g = new THREE.Group(), br = brass(), steel = paint(ok(0.86, 0.008, 250), 0.18, { metalness: 1 }), L = 0.155, pts = arc(a, b, 60, 1.004);
  const legs = [0, 1].map(() => { const q = new THREE.Group(); const up1 = rod(0.0036, 0.62, br, 0.0052, 14); up1.position.y = 0.19; q.add(up1); const collar = rod(0.0056, 0.03, br, 0.0056, 14); collar.position.y = -0.12; q.add(collar); const tip = rod(0.0004, 0.38, steel, 0.0032, 12); tip.position.y = -0.31; q.add(tip); g.add(q); return q; });
  const knob = new THREE.Group(); const k1 = rod(0.0115, 0.013, br, 0.0115, 28); k1.rotation.x = Math.PI / 2; knob.add(k1); const k2 = rod(0.005, 0.018, steel, 0.005, 18); k2.rotation.x = Math.PI / 2; knob.add(k2); const h = rod(0.0045, 0.034, br, 0.0034, 14); h.position.y = 0.022; knob.add(h); g.add(knob);
  const line = tube(pts.map((p) => p.clone().multiplyScalar(0.9995)), 0.0013, inkMat(ok(0.27, 0.07, 235))); g.add(line);
  const A = pts[0], T = new THREE.Vector3(), H = new THREE.Vector3(), n = new THREE.Vector3(), side = new THREE.Vector3(), north = new THREE.Vector3(0, 1, 0);
  g.userData.set = (o) => { const f = clamp(o, 0.02) * 60, i = Math.min(59, Math.floor(f)); T.copy(pts[i]).lerp(pts[i + 1], f - i); n.copy(A).add(T).multiplyScalar(0.5); const half = A.distanceTo(T) / 2, lift = Math.sqrt(L * L - half * half); side.copy(n).normalize(); const nn = north.clone().addScaledVector(side, -north.dot(side)).normalize(); H.copy(n).addScaledVector(side, lift * 0.62).addScaledVector(nn, lift * 0.785); const hop = Math.sin(Math.min(1, o) * Math.PI) * 0.012; const T2 = T.clone().addScaledVector(side, hop); toward(legs[0], A, H); toward(legs[1], T2, H); for (const q of legs) q.scale.x = q.scale.z = 1; knob.position.copy(H); const z = side.clone().multiplyScalar(0.785).addScaledVector(nn, -0.62); const y = side.clone().multiplyScalar(0.62).addScaledVector(nn, 0.785); knob.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(y.clone().cross(z), y, z)); line.material.uniforms.p.value = o; };
  g.userData.set(0); return g;
}

/** Long bands of wet air from the Pacific, as quiet ink lines. */
export function makeStorm() {
  const g = new THREE.Group(), mat = inkMat(ok(0.4, 0.06, 245), 5), base = [[16, -158], [20, -148], [25, -137], [29.5, -128], [33, -121], [35.5, -116]];
  for (let i = 0; i < 15; i++) { const o = (i - 7) * 0.72, w = Math.sin(i * 2.4) * 0.9, pts = base.map(([la, lo], j) => new THREE.Vector3(...onBall(la + o * (1 - j * 0.07) + Math.sin(j * 1.7 + i) * 0.35, lo - o * 0.45 + w, 1.005))); const t = tube(pts, 0.0019 + (i % 3) * 0.0009, mat, 90); g.add(t); }
  mat.uniforms.p.value = 1; g.userData.mat = mat; return g;
}

/** A plane folded from map paper, with a pencil line behind it. */
export function makeFlight(mat) {
  const g = new THREE.Group(), route = arc([10.4, -75.5], [26.1, -80.1], 70, 1.004), line = tube(route, 0.0022, inkMat(ok(0.52, 0.19, 30))); g.add(line);
  const loops = []; for (let i = 0; i <= 260; i++) { const t = i / 260, a = t * Math.PI * 2 * 5; loops.push(new THREE.Vector3(...onBall(34.0 + Math.sin(a) * (0.75 + 0.5 * t) - 0.35 * t, -118.2 + Math.cos(a) * (1.25 + 0.9 * t) + 0.5 * t, 1.004))); }
  const line2 = tube(loops, 0.0011, inkMat(ok(0.52, 0.19, 30)), 900); g.add(line2);
  const geo = new THREE.BufferGeometry(), N0 = [0, 0, 0.5], L = [-0.3, 0.06, -0.42], Rr = [0.3, 0.06, -0.42], K = [0, -0.14, -0.42], l = [-0.045, 0.05, -0.42], r = [0.045, 0.05, -0.42]; geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([...N0, ...l, ...L, ...N0, ...Rr, ...r, ...N0, ...K, ...l, ...N0, ...r, ...K]), 3)); geo.computeVertexNormals();
  const plane = new THREE.Group(), body = new THREE.Mesh(geo, paint(ok(0.97, 0.012, 95), 0.7, { side: THREE.DoubleSide })); body.castShadow = true; plane.add(body); g.add(plane);
  const c1 = new THREE.CatmullRomCurve3(route), c2 = new THREE.CatmullRomCurve3(loops), P = new THREE.Vector3(), Q = new THREE.Vector3();
  g.userData.set = (which, t, scale) => { const c = which ? c2 : c1; line.visible = !which; line2.visible = !!which; (which ? line2 : line).material.uniforms.p.value = t; c.getPointAt(clamp(t, 0, 0.999), P); c.getPointAt(clamp(t + 0.004, 0.001, 1), Q); const n = P.clone().normalize(), f = Q.sub(P).normalize(), x = n.clone().cross(f).normalize(); const nose = which ? 0 : smooth(0.93, 1, t) * 0.34; const h = which ? 0.016 : 0.009 + Math.sin(clamp(t) * Math.PI) * 0.06; plane.position.copy(P).addScaledVector(n, h); const y = n.clone().multiplyScalar(Math.cos(nose)).addScaledVector(f, Math.sin(nose)); const z = x.clone().cross(y); plane.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); plane.scale.setScalar(scale); };
  g.userData.set(0, 0, 0.08); return g;
}
/** Thin light round the edge of the planet. */
export function makeAir() {
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending, uniforms: { a: { value: 0 }, sun: { value: new THREE.Vector3(-1, 0.3, 0.5) } }, vertexShader: 'varying vec3 n, w; void main(){ n = normalize(mat3(modelMatrix) * normal); vec4 p = modelMatrix * vec4(position, 1.); w = normalize(cameraPosition - p.xyz); gl_Position = projectionMatrix * viewMatrix * p; }', fragmentShader: 'varying vec3 n, w; uniform float a; uniform vec3 sun; void main(){ float d = clamp(-dot(normalize(n), normalize(w)), 0., 1.); float g = pow(smoothstep(0., .3, d), 2.) ; float s = smoothstep(-.35, .6, dot(normalize(n), normalize(sun))); gl_FragColor = vec4(vec3(.2, .48, 1.) * g * s * a, 1.); }' });
  return new THREE.Mesh(new THREE.SphereGeometry(1.045, 96, 64), m);
}
export { FLOOR, smooth };
