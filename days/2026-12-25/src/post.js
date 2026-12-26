// The lens: bloom, a cheap depth of field, tone, vignette and grain. One picture per window on the page.
import * as THREE from 'three';

const VS = 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }';
export function createLens(renderer, { low }) {
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false; const sc = new THREE.Scene(); sc.add(quad); const cam = new THREE.Camera();
  const rt = (d = false, s = 0) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: d, samples: s, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  const main = rt(true, 4); main.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
  const N = low ? 5 : 6, down = Array.from({ length: N }, () => rt()), up = Array.from({ length: N - 1 }, () => rt());
  const S = (fs, u) => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: u, vertexShader: VS, fragmentShader: fs });
  const mDown = S(`varying vec2 v; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = vec3(0.);
    c += texture2D(t, v).rgb * .25; c += (texture2D(t, v + px * vec2(1.,1.)).rgb + texture2D(t, v + px * vec2(-1.,1.)).rgb + texture2D(t, v + px * vec2(1.,-1.)).rgb + texture2D(t, v - px).rgb) * .125;
    c += (texture2D(t, v + px * vec2(2.,0.)).rgb + texture2D(t, v - px * vec2(2.,0.)).rgb + texture2D(t, v + px * vec2(0.,2.)).rgb + texture2D(t, v - px * vec2(0.,2.)).rgb) * .0625; gl_FragColor = vec4(min(c, vec3(24.)), 1.); }`, { t: { value: null }, px: { value: new THREE.Vector2() } });
  const mUp = S(`varying vec2 v; uniform sampler2D a, b; uniform vec2 px; uniform float r; void main(){ vec3 c = vec3(0.); for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) c += texture2D(b, v + px * vec2(float(i), float(j))).rgb * (i == 0 ? 2. : 1.) * (j == 0 ? 2. : 1.) / 16.; gl_FragColor = vec4(mix(texture2D(a, v).rgb, c, r), 1.); }`, { a: { value: null }, b: { value: null }, px: { value: new THREE.Vector2() }, r: { value: 0.6 } });
  const mOut = S(`varying vec2 v; uniform sampler2D t, bl, d1, d2, dz; uniform float bloom, expo, vig, grain, seed, near, far, focus, ap, sat; uniform vec4 fr; uniform vec3 tint;
    float h(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
    vec3 aces(vec3 x){ x = mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777) * x; x = (x * (x + .0245786) - .000090537) / (x * (.983729 * x + .4329510) + .238081); return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602) * x, 0., 1.); }
    void main(){ vec3 c = texture2D(t, v).rgb;
      if (ap > 0.) { float z = texture2D(dz, v).x; float D = near * far / (far - z * (far - near)); float coc = clamp(abs(1. / focus - 1. / D) * ap, 0., 1.); if (z > .99999) coc = clamp(ap / focus * .5, 0., .35); vec3 s1 = texture2D(d1, v).rgb, s2 = texture2D(d2, v).rgb; c = coc < .5 ? mix(c, s1, coc * 2.) : mix(s1, s2, coc * 2. - 1.); }
      c += texture2D(bl, v).rgb * bloom; c *= expo * tint; float l = dot(c, vec3(.2126,.7152,.0722)); c = max(mix(vec3(l), c, sat), 0.);
      vec2 q = (gl_FragCoord.xy - fr.xy) / fr.zw - .5; c *= 1. - vig * smoothstep(.25, .95, length(q * vec2(1.05, 1.1)) * 1.25);
      c = aces(c); c = mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1. / 2.4)) - .055, step(.0031308, c));
      c += (h(gl_FragCoord.xy + seed) - .5) * grain * (1. - .55 * l / (l + .4)); gl_FragColor = vec4(c, 1.); }`,
    { t: { value: null }, bl: { value: null }, d1: { value: null }, d2: { value: null }, dz: { value: null }, bloom: { value: 0.1 }, expo: { value: 1 }, vig: { value: 0.3 }, grain: { value: 0.03 }, seed: { value: 0 }, near: { value: 0.1 }, far: { value: 1000 }, focus: { value: 10 }, ap: { value: 0 }, sat: { value: 1 }, fr: { value: new THREE.Vector4() }, tint: { value: new THREE.Vector3(1, 1, 1) } });
  let W = 0, H = 0;
  const pass = (mat, target) => { quad.material = mat; renderer.setRenderTarget(target); renderer.render(sc, cam); };
  return {
    main,
    size(w, h) { if (w === W && h === H) return; W = w; H = h; main.setSize(w, h); down.forEach((r, i) => r.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1)))); up.forEach((r, i) => r.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1)))); },
    // rect: the part of the canvas to paint, in device pixels from the bottom left.
    shoot(scene, camera, rect, o) {
      main.scissorTest = true; main.scissor.set(...rect); renderer.setRenderTarget(main); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, camera);
      let src = main.texture, sw = W, sh = H;
      for (const r of down) { mDown.uniforms.t.value = src; mDown.uniforms.px.value.set(1 / sw, 1 / sh); pass(mDown, r); src = r.texture; sw = r.width; sh = r.height; }
      let b = down[N - 1]; for (let i = N - 2; i >= 0; i--) { mUp.uniforms.a.value = down[i].texture; mUp.uniforms.b.value = b.texture; mUp.uniforms.px.value.set(1 / b.width, 1 / b.height); mUp.uniforms.r.value = o.spread ?? 0.62; pass(mUp, up[i]); b = up[i]; }
      const u = mOut.uniforms; u.t.value = main.texture; u.bl.value = up[0].texture; u.d1.value = down[0].texture; u.d2.value = down[1].texture; u.dz.value = main.depthTexture;
      u.bloom.value = o.bloom ?? 0.12; u.expo.value = o.exposure ?? 1; u.vig.value = o.vignette ?? 0.35; u.grain.value = o.grain ?? 0.035; u.seed.value = o.seed ?? 0; u.near.value = camera.near; u.far.value = camera.far; u.focus.value = o.focus ?? 10; u.ap.value = o.aperture ?? 0; u.sat.value = o.sat ?? 1; u.fr.value.set(...(o.frame || rect)); u.tint.value.set(...(o.tint || [1, 1, 1]));
      quad.material = mOut; renderer.setRenderTarget(null); const k = renderer.getPixelRatio(); renderer.setScissor(rect[0] / k, rect[1] / k, rect[2] / k, rect[3] / k); renderer.setScissorTest(true); renderer.render(sc, cam); renderer.setScissorTest(false);
    },
  };
}
