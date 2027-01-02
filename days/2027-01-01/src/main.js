// Built into ../vendor/globe.js with three.js (MIT, see ../vendor/three-LICENSE.txt):
//   esbuild src/main.js --bundle --minify --format=iife --target=es2020 --outfile=vendor/globe.js
// One globe for the whole page: makes it, turns it to each story, and at the end turns the lights out.
import * as THREE from 'three';
import { printMap, paintEarth } from './map.js';
import { bakeClouds, FLOOR, front, makeAir, makeDividers, makeFlight, makePin, makeStorm, mapMaterial, setSheet, shared, Strips, tex, TOTAL, END_LON } from './globe.js';
import { makeBench, makeRing, makeStand, makeWall, paint } from './workshop.js';
import { clamp, lerp, ok, onBall, pause, RAD, rng, smooth } from './util.js';

const root = document.documentElement, $ = (s) => document.querySelector(s);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches, FAMILY = '"Libre Caslon Condensed"';
const LANDED = TOTAL - 3.3, STILL_T = 2.5, FOV = 30;

const PLACES = { tehran: [35.7, 51.4], mashhad: [36.3, 59.6], fordo: [34.9, 51], farsi: [28, 50.2], hormuz: [26.6, 56.3], kyiv: [50.45, 30.5], kharkiv: [50, 36.25], gaza: [31.5, 34.5], dc: [38.9, -77], london: [51.5, -0.1], ny: [40.7, -74], georgetown: [6.8, -58.2], cal: [34.1, -118.1], ftl: [26.1, -80.1], cartagena: [10.4, -75.5] };
// deg = how many degrees of the globe fit in the free space beside the text
const STEPS = {
  iran: { at: [30, 48], deg: 66, pins: ['tehran'], tags: [['tehran', 'Tehran', 'r']], cool: 1 },
  hit: { at: [34.4, 55], deg: 27, pins: ['tehran', 'mashhad', 'fordo'], tags: [['tehran', 'Tehran', 't'], ['mashhad', 'Mashhad', 't'], ['fordo', 'Fordo', 'b']], note: 'Explosions were reported in many other cities too.', cool: 1 },
  target: { at: [35, 51.8], deg: 36, pins: ['tehran'], tags: [['tehran', 'Tehran', 'r']], cool: 1 },
  died: { at: [32.4, 49], deg: 40, cool: 1 },
  five: { at: [27.6, 45.6], deg: 33, five: 1, tags: [[[31.2, 34.8], 'Israel', 'l'], [[29.35, 47.6], 'Kuwait', 't'], [[23.5, 44.6], 'Saudi Arabia', 'c'], [[25.4, 51.2], 'Qatar', 't'], [[23.3, 55.2], 'United Arab Emirates', 'b']], note: 'The five countries where Iran says it fired at targets.', cool: 1 },
  bomb: { at: [27.6, 53.2], deg: 11.5, dividers: 1, tags: [['farsi', 'Farsi Island', 'b'], ['hormuz', 'Strait of Hormuz', 'b']], note: 'Two accounts of one bomb, about 620 kilometres apart.', cool: 1 },
  reasons: { at: [32, 53], deg: 58, cool: 1 },
  washington: { at: [44, -38], deg: 92, pins: ['dc', 'london'], tags: [['dc', 'Washington', 'b'], ['london', 'London', 'r']], cool: 0.7 },
  markets: { at: [38, -66], deg: 84, pins: ['ny'], tags: [['ny', 'New York', 'r']], cool: 0.4 },
  ukraine: { at: [48.6, 33.4], deg: 23, pins: ['kyiv', 'kharkiv'], tags: [['kyiv', 'Kyiv', 'l'], ['kharkiv', 'Kharkiv', 'r']], cool: 1 },
  ukraine2: { at: [43.4, 41.4], deg: 37, pins: ['kyiv', 'tehran'], tags: [['kyiv', 'Kyiv, 11:01 p.m.', 't'], ['tehran', 'Tehran', 't']], cool: 1 },
  gaza: { at: [32.2, 35.4], deg: 17, pins: ['gaza'], tags: [['gaza', 'Gaza City', 'l']], cool: 1 },
  un: { at: [25, -63], deg: 66, pins: ['ny', 'georgetown'], tags: [['ny', 'United Nations, New York', 't'], ['georgetown', 'Guyana', 'r']], cool: 0 },
  storm: { at: [31.5, -128], deg: 46, storm: 1, pins: ['cal'], tags: [['cal', 'Southern California', 't']], cool: 1 },
  florida: { at: [18.6, -78.5], deg: 30, flight: 1, pins: ['ftl', 'cartagena'], tags: [['ftl', 'Fort Lauderdale', 'l'], ['cartagena', 'Cartagena', 'b']], cool: 0 },
  florida2: { at: [34.2, -117.6], deg: 17, flight: 2, tags: [[[36.4, -118.4], 'The same plane, 2005', 't']], cool: 0 },
  end0: { at: [18, 20], deg: 140, cool: 0 },
  end1: { at: [22, -62], deg: 122, dark: 1, cool: 0 },
  end2: { at: [4, -56], deg: 116, dark: 1, photo: 1, cool: 0 },
  end3: { at: [22, 46], deg: 108, dark: 1, photo: 1, cool: 0 },
  end4: { at: [16, 38], deg: 128, dark: 1, photo: 1, cool: 0 },
};
const SERIOUS = 0.24;

class Spring { constructor(v, k = 26) { this.x = this.to = v; this.v = 0; this.k = k; } step(dt) { const w = Math.sqrt(this.k), a = this.k * (this.to - this.x) - 2 * w * this.v; this.v += a * dt; this.x += this.v * dt; } snap() { this.x = this.to; this.v = 0; } get busy() { return Math.abs(this.to - this.x) > 1e-3 * Math.max(0.2, Math.abs(this.to)) || Math.abs(this.v) > 1e-3; } }

async function start() {
  const glass = $('#glass'), cv = $('#gl'), stageA = $('#stage'), stageB = $('#stage-end'), tagBox = $('#tags'), noteBox = $('#note'), range = $('#bend'), again = $('#again');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); } catch { root.classList.add('no-gl'); root.classList.remove('wait'); return; }
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.autoClear = false;
  cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); root.classList.add('no-gl'); root.classList.remove('gl'); });
  const phone = () => glass.clientWidth <= 900, small = innerWidth <= 900;
  await Promise.race([Promise.all([document.fonts.load(`600 40px ${FAMILY}`), document.fonts.load(`italic 500 40px ${FAMILY}`)]), new Promise((r) => setTimeout(r, still ? 500 : 1500))]);

  // ---------- paper ----------
  const world = await printMap('world', renderer.capabilities.maxTextureSize >= 4096 ? 4096 : 2048, FAMILY), mapTex = tex(world.canvas);
  { const g = document.createElement('canvas'); g.width = g.height = 256; const c = g.getContext('2d'), R = rng(5), d = c.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (R() - 0.5) * 90 + (R() > 0.985 ? -50 : 0); d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } c.putImageData(d, 0, 0); const t = tex(g, false); t.wrapS = t.wrapT = THREE.RepeatWrapping; shared.uGrain.value = t; }

  // ---------- room ----------
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(FOV, 1, 0.05, 60);
  const layout = small ? 'tall' : 'wide';
  const { group: bench, tools } = makeBench(), { group: wall, frame, shelf } = makeWall(mapTex, layout); scene.add(bench, wall);
  const key = new THREE.DirectionalLight(ok(0.985, 0.03, 88), 2.9); key.position.set(-5.5, 7.2, 6.4); key.castShadow = true; key.shadow.mapSize.setScalar(small ? 1536 : 2048); Object.assign(key.shadow.camera, { left: -6.5, right: 7.5, top: 6.5, bottom: -5, near: 0.5, far: 24 }); key.shadow.bias = -0.0006; key.shadow.normalBias = 0.012; key.shadow.radius = 3.2; key.layers.enableAll();
  const sky = new THREE.HemisphereLight(ok(0.95, 0.03, 225), ok(0.8, 0.06, 110), 1.15), sun = new THREE.DirectionalLight(ok(0.99, 0.02, 90), 0); sun.position.set(-4.4, 1.7, 4.3); scene.add(key, key.target, sky, sun);
  { const dir = key.position.clone().normalize(), spot = new THREE.Vector3(layout === 'wide' ? 1.5 : 0.2, layout === 'wide' ? 2.2 : 2.7, -3.6); frame.position.copy(spot).addScaledVector(dir, 6.2); frame.lookAt(frame.position.clone().add(dir)); frame.scale.setScalar(layout === 'wide' ? 1.15 : 0.85); }
  { // reflections: a pale room with one tall window, seen only in brass and varnish
    const e = new THREE.Scene(), put = (c, k, s, p) => { const m = new THREE.Mesh(new THREE.BoxGeometry(...s), new THREE.MeshBasicMaterial({ color: c.clone().multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(...p); e.add(m); };
    put(ok(0.85, 0.07, 100), 0.62, [20, 12, 20], [0, 2, 0]); put(ok(0.55, 0.07, 172), 0.35, [19, 0.2, 19], [0, -3.4, 0]); for (const x of [-1, 1]) for (const y of [0, 1]) put(ok(0.97, 0.02, 225), 9, [0.1, 2.4, 2.1], [-8.5, 2 + y * 2.7, 1.5 + x * 1.25]); put(ok(0.97, 0.02, 90), 2.4, [5, 0.1, 3], [2, 7.5, 3]); put(ok(0.3, 0.05, 240), 0.5, [0.1, 5, 4], [8, 0, 3]);
    const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(e, 0.03, 0.1, 60).texture; pm.dispose();
  }
  scene.environmentIntensity = 0.5;

  // ---------- globe ----------
  const holder = new THREE.Group(), tilt = new THREE.Group(), roll = new THREE.Group(), spin = new THREE.Group(); scene.add(holder); holder.add(makeStand(), tilt); tilt.add(roll); roll.add(makeRing(), spin);
  const stand = holder.children[0], ring = roll.children[0];
  const ballTex = (() => { const c = document.createElement('canvas'); c.width = 2048; c.height = 1024; const g = c.getContext('2d'), R = rng(9); g.fillStyle = 'oklch(96.5% 0.008 95)'; g.fillRect(0, 0, 2048, 1024); for (let i = 0; i < 3000; i++) { g.fillStyle = `oklch(${88 + R() * 11}% 0.008 90 / 0.35)`; g.beginPath(); g.ellipse(R() * 2048, R() * 1024, 2 + R() * 12, 1 + R() * 6, R() * 3, 0, 7); g.fill(); } g.strokeStyle = 'oklch(45% 0.015 250 / 0.75)'; g.lineWidth = 2.2; g.beginPath(); for (let i = 0; i <= 12; i++) { g.moveTo(i * 170.67, 0); g.lineTo(i * 170.67, 1024); } g.moveTo(0, 512); g.lineTo(2048, 512); g.stroke(); return tex(c); })();
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.996, 96, 64), paint(new THREE.Color(1, 1, 1), 0.9, { map: ballTex })); ball.castShadow = ball.receiveShadow = true; spin.add(ball);
  const sphere = new THREE.SphereGeometry(1.003, 192, 128); { const p = sphere.attributes.position, uv = sphere.attributes.uv; for (let i = 0; i < p.count; i++) { const v = onBall((uv.getY(i) - 0.5) * 180, uv.getX(i) * 360 - 180, 1.003); p.setXYZ(i, ...v); } sphere.computeVertexNormals(); const n = sphere.attributes.normal; for (let i = 0; i < p.count; i++) n.setXYZ(i, p.getX(i) / 1.003, p.getY(i) / 1.003, p.getZ(i) / 1.003); const ix = sphere.index.array; const A = new THREE.Vector3().fromBufferAttribute(p, ix[300]), B = new THREE.Vector3().fromBufferAttribute(p, ix[301]), C = new THREE.Vector3().fromBufferAttribute(p, ix[302]); if (B.clone().sub(A).cross(C.clone().sub(A)).dot(A) < 0) for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; } }
  const printed = mapMaterial(mapTex, false), globe = new THREE.Mesh(sphere, printed); globe.castShadow = globe.receiveShadow = true; globe.visible = false; spin.add(globe);
  const strips = new Strips(mapMaterial(mapTex, true), !small); scene.add(strips.group);
  const air = makeAir(); holder.add(air); air.visible = false;
  const navy = ok(0.33, 0.085, 245), warm = ok(0.56, 0.2, 30), pins = {};
  for (const k of ['tehran', 'mashhad', 'fordo', 'kyiv', 'kharkiv', 'gaza', 'dc', 'london', 'ny', 'georgetown', 'cal', 'ftl', 'cartagena']) { const p = makePin(...PLACES[k], ['georgetown', 'ftl', 'cartagena', 'ny'].includes(k) ? warm : navy); p.userData.s = new Spring(0, 60); p.visible = false; pins[k] = p; spin.add(p); }
  const dividers = makeDividers(PLACES.farsi, PLACES.hormuz), storm = makeStorm(), flight = makeFlight(); spin.add(dividers, storm, flight); dividers.visible = storm.visible = flight.visible = false;

  // ---------- the room's own picture, blurred when the camera goes close ----------
  const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, samples: small ? 2 : 4 });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { t: { value: rt.texture }, b: { value: 0 }, k: { value: new THREE.Color(1, 1, 1) }, cool: { value: 0 }, as: { value: 1 } }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: `varying vec2 v; uniform sampler2D t; uniform float b, as, cool; uniform vec3 k;
    void main(){ vec3 c = textureLod(t, v, b).rgb; float w = 1.; float r = exp2(b) * .00155; if (b > .3) for (int i = 0; i < 20; i++) { float a = float(i) * 2.39996, q = sqrt((float(i) + .5) / 20.) * r * 1.5; c += textureLod(t, v + vec2(cos(a), sin(a) * as) * q, max(0., b - 1.3)).rgb; w += 1.; } c /= w; float g = dot(c, vec3(.3, .55, .15)); c = mix(c, g * vec3(.93, 1.02, 1.13), cool * .86); gl_FragColor = vec4(c * k, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }` }));
  const back = new THREE.Scene(); back.add(quad); const flatCam = new THREE.Camera();

  // ---------- state ----------
  const S = { lat: new Spring(8, 17), lon: new Spring(0, 15), s: new Spring(5, 17), cx: new Spring(0.5, 20), cy: new Spring(0.5, 20), el: new Spring(10, 17), roll: new Spring(0, 20), cool: new Spring(0, 10), dark: new Spring(0, 70), photo: new Spring(0, 3.2), five: new Spring(0, 14), blur: new Spring(0.8, 12) };
  let W = 1, H = 1, step = null, T = still ? STILL_T : 0, auto = !still, autoRate = 1, lonUser = 0, latUser = 0, vel = 0, drag = null, clock = 0, tool = 0, toolRun = 0, place = stageA, visible = true, idle = 0, seen = false, slow = 0, ratio = Math.min(2, devicePixelRatio || 1), tagList = [], dirty = true, earthReady = false, dusk = 0;
  const strip = () => H * 0.4, px = () => H / 2 / Math.tan(FOV * RAD / 2);

  function size() {
    W = glass.clientWidth; H = glass.clientHeight; if (!W || !H) return; renderer.setPixelRatio(ratio); renderer.setSize(W, H, false); const q = ratio * (small ? 0.75 : 0.8); rt.setSize(Math.round(W * q), Math.round(H * q)); camera.aspect = W / H; quad.material.uniforms.as.value = W / H;
    const head = $('.hero__words'), foot = $('.bender'); S.room = head.offsetTop + head.offsetHeight; S.end = H - (phone() && foot.offsetHeight ? foot.offsetHeight + 14 : 0); const lead = $('.hero__lead'); S.lead = head.offsetTop + lead.offsetTop + lead.offsetHeight; const side = $(place === stageB ? '.end__words' : '.sheets').getBoundingClientRect().right; S.side = phone() ? 0 : side; dirty = true;
  }
  // where the globe should be, for the making (T) or for a story
  function aim() {
    const wide = !phone(), pick = STEPS[step];
    if (pick) {
      const end = step.startsWith('end'), freeW = W - S.side, freeH = wide ? H : strip(), fit = Math.min(freeW, freeH * 1.12), deg = pick.deg * (wide ? 1 : end ? 1.2 : pick.deg < 60 ? 1.12 : 1);
      S.lat.to = pick.at[0]; S.lon.to = pick.at[1]; S.s.to = Math.log(fit / (deg * RAD)); S.cx.to = (S.side + W) / 2 / W; S.cy.to = wide ? (pick.deg > 80 ? 0.47 : 0.5) : (H - strip() / 2) / H; S.el.to = 5; S.roll.to = 0;
      S.cool.to = pick.cool || 0; S.dark.to = step === 'end0' || step === 'end1' ? dusk : pick.dark || 0; S.photo.to = earthReady ? pick.photo || 0 : 0; S.five.to = pick.five || 0; S.blur.to = clamp(2.2 + (S.s.to - 5.2) * 1.1, 1.8, 4.6);
      if (!wide && end) S.cy.to = step === 'end0' ? 0.6 : S.cy.to;
    } else {
      const k = still && T === STILL_T ? (wide ? 0.8 : 0.66) : smooth(0.2, LANDED * 0.92, T), r = wide ? Math.min(0.285 * H, 0.2 * W) : Math.min(0.37 * W, (S.end - S.room) * 0.36);
      S.s.to = Math.log(r * lerp(wide ? 0.4 : 0.72, 1, k)); S.cx.to = wide ? lerp(0.62, 0.71, k) : 0.5; S.cy.to = wide ? lerp(0.36, 0.53, k) : lerp((S.room + (S.end - S.room) * 0.34) / H, (S.room + (S.end - S.room) * 0.45) / H, k);
      S.el.to = lerp(wide ? 22 : 23, 8.5, k);
      if (wide) { // the far edge of the bench stays under the paragraph, whatever the window
        const e = S.el.to * RAD, z = -1.87, d = 1 + px() / Math.exp(S.s.to), drop = px() * (-FLOOR * Math.cos(e) + z * Math.sin(e)) / (d - FLOOR * Math.sin(e) - z * Math.cos(e)); S.cy.to = Math.max(S.cy.to, (S.lead + 16 - drop) / H);
      } S.lat.to = lerp(6, 19, smooth(LANDED - 1, TOTAL, T)); S.roll.to = -0.36; S.cool.to = S.dark.to = S.photo.to = S.five.to = 0; S.blur.to = 0.8;
      S.lon.to = front(T);
    }
  }
  function goto(name) {
    if (name === step) return; const from = step; step = name; idle = 0; const pick = STEPS[name];
    lonUser = latUser = vel = 0;
    if (pick) { if (T < TOTAL) { if (still || name.startsWith('end')) T = TOTAL; else { auto = true; autoRate = 4.5; } } }
    // the short way round
    const to = pick ? pick.at[1] : front(T); S.lon.x = to + ((((S.lon.x - to) % 360) + 540) % 360) - 180;
    if (!pick && !from) S.lon.x = to;
    if (!pick && still) T = STILL_T;
    for (const k in pins) pins[k].userData.s.to = pick?.pins?.includes(k) ? 1 : 0;
    tool = 0; toolRun = pick ? (pick.dividers ? 1 : pick.flight ? 2 : pick.storm ? 3 : 0) : 0;
    dividers.visible = toolRun === 1; flight.visible = toolRun === 2; storm.visible = toolRun === 3;
    tagBox.replaceChildren(); tagList = (pick?.tags || []).map(([p, text, side]) => { const ll = typeof p === 'string' ? PLACES[p] : p, el = document.createElement('span'); el.className = 'tag tag--' + side; const i = document.createElement('i'); i.textContent = text; el.append(i); tagBox.append(el); return { el, n: new THREE.Vector3(...onBall(...ll)), lift: typeof p === 'string' && pick.pins?.includes(p) ? 1 : 0, p: new THREE.Vector3() }; });
    if (name === 'bomb') { const el = document.createElement('span'); el.className = 'tag tag--c tag--line'; const i = document.createElement('i'); i.textContent = 'about 620 km'; el.append(i); tagBox.append(el); tagList.push({ el, n: new THREE.Vector3(...onBall(28.75, 53.5)), lift: 0, p: new THREE.Vector3(), late: 1 }); }
    noteBox.textContent = pick?.note || ''; noteBox.hidden = !pick?.note;
    root.dataset.step = name || 'top'; aim(); dirty = true; wake();
  }

  const v3 = new THREE.Vector3(), camPos = new THREE.Vector3();
  function draw() {
    const e = S.el.x * RAD, dist = (S.lon.to - S.lon.x) * RAD, far = Math.min(1, Math.hypot(dist, (S.lat.to - S.lat.x) * RAD));
    const s = Math.exp(S.s.x) / (1 + (step && !still ? far * 0.55 : 0)), d = 1 + px() / s;
    camera.setViewOffset(W, H, W / 2 - S.cx.x * W, H / 2 - S.cy.x * H, W, H);
    camera.position.set(0, Math.sin(e) * d, Math.cos(e) * d); camera.near = Math.max(0.02, (d - 1) * 0.2); camera.lookAt(0, 0, 0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    tilt.rotation.x = (S.lat.x + latUser) * RAD - e; roll.rotation.z = S.roll.x; spin.rotation.y = -(S.lon.x + lonUser) * RAD; holder.updateMatrixWorld(true);
    const making = T < LANDED; ball.visible = making; strips.group.visible = making; globe.visible = !making; if (making) strips.pose(T, spin);
    const dark = S.dark.x, cool = S.cool.x, ph = S.photo.x, lit = 1 - smooth(0, 0.8, dark), day = smooth(0.7, 1, dark); // first the lamps and the window go, then the sun finds the globe
    root.classList.toggle('dusk', lit < 0.55);
    key.intensity = 2.9 * lit * lerp(1, 0.5, cool); key.color.copy(ok(0.985, 0.03, 88)).lerp(ok(0.96, 0.025, 235), cool); sky.intensity = (1.15 + cool * 0.5) * lit + day * lerp(0.05, 0.012, ph); scene.environmentIntensity = 0.5 * lit + 0.012 * dark; sun.intensity = day * lerp(2.6, 4.6, ph);
    quad.material.uniforms.k.value.setRGB(1.36, 1.36, 1.3).multiplyScalar(lit * lit * lerp(1, 1.22, cool)); quad.material.uniforms.cool.value = cool; quad.material.uniforms.b.value = S.blur.x + Math.log2(ratio / 1.5);
    shared.uFive.value = S.five.x; shared.uPhoto.value = clamp(ph); shared.uDrift.value = still ? 0 : clock * 0.0006; air.visible = ph > 0.01; air.material.uniforms.a.value = ph * 1.1; air.material.uniforms.sun.value.copy(sun.position);
    stand.visible = ring.visible = bench.visible = lit > 0.004; tools.visible = cool < 0.6;
    for (const k in pins) { const p = pins[k], q = p.userData.s.x; p.visible = q > 0.02; if (p.visible) p.scale.setScalar(Math.max(0.01, q) * (small ? 480 : 640) / s); }
    if (dividers.visible) dividers.userData.set(smooth(0.15, 1, tool)); if (storm.visible) { storm.userData.mat.uniforms.t.value = clock * 0.16; storm.userData.mat.uniforms.a.value = 0.85 * smooth(0, 1, tool); }
    if (flight.visible) { const two = STEPS[step]?.flight === 2; flight.userData.set(two ? 1 : 0, two ? smooth(0, 1, tool * 0.5) * 0.999 : smooth(0, 1, tool), (small ? 26 : 34) / s); }

    if (lit > 0.004) { key.shadow.intensity = 0.34; camera.layers.set(1); renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, camera); renderer.setRenderTarget(null); }
    renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(back, flatCam); key.shadow.intensity = 0.82; camera.layers.set(0); renderer.render(scene, camera);

    camPos.copy(camera.position);
    for (const t of tagList) { const show = far < 0.16 && (!t.late || tool > 0.75); t.p.copy(t.n).multiplyScalar(1 + (t.lift ? 0.05 * (small ? 480 : 640) / s : 0.002)).applyMatrix4(spin.matrixWorld); v3.copy(t.n).transformDirection(spin.matrixWorld); const facing = v3.dot(camPos.clone().sub(t.p).normalize()) > 0.12; t.p.project(camera); t.el.style.transform = `translate(${((t.p.x + 1) / 2 * W).toFixed(1)}px,${((1 - t.p.y) / 2 * H).toFixed(1)}px)`; t.el.classList.toggle('on', show && facing); }
    dirty = false;
  }

  // ---------- time ----------
  let raf = 0, last = 0;
  const wake = () => { if (!raf && visible) { last = 0; raf = requestAnimationFrame(tick); } };
  function tick(now) {
    raf = 0; if (!visible) return; const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60; if (last) { slow = slow * 0.94 + (now - last) * 0.06; if (slow > 30 && ratio > 1.1 && clock > 1.5) { ratio = Math.max(1, ratio * 0.75); slow = 16; size(); } } last = now;
    if (still) { aim(); for (const k in S) if (S[k] instanceof Spring) S[k].snap(); for (const k in pins) pins[k].userData.s.snap(); tool = 1; draw(); return; }
    clock += dt; if (auto) { T = Math.min(TOTAL, T + dt * autoRate); if (T >= TOTAL) { auto = false; autoRate = 1; } if (range) range.value = T / TOTAL * 100; }
    if (!step) { if (drag) idle = 0; else { idle += dt; lonUser += vel * dt; vel *= Math.exp(-dt * 0.9); latUser *= Math.exp(-dt * 1.1); if (T >= TOTAL && Math.abs(vel) < 6) vel += (-5 - vel) * Math.min(1, dt * 0.8); } }
    aim(); let busy = auto || !step || !!drag;
    for (const k in S) if (S[k] instanceof Spring) { const h = dt / 2; S[k].step(h); S[k].step(h); busy = busy || S[k].busy; }
    if (!step) { S.lon.x = S.lon.to; S.lon.v = 0; }
    for (const k in pins) { const q = pins[k].userData.s; q.step(dt); busy = busy || q.busy; }
    if (toolRun) { tool = Math.min(toolRun === 2 && STEPS[step]?.flight === 2 ? 2 : 1, tool + dt / (toolRun === 1 ? 2.4 : toolRun === 2 ? 3 : 1.5)); if (tool < 1 || toolRun === 3 || (STEPS[step]?.flight === 2 && tool < 2)) busy = true; }
    if (STEPS[step]?.photo) busy = true;
    draw(); if (busy || dirty) raf = requestAnimationFrame(tick);
  }

  // ---------- scroll ----------
  const marks = [...document.querySelectorAll('[data-step]')];
  function look() {
    const vh = innerHeight, end = stageB.getBoundingClientRect(), want = end.top < vh * 1.3 ? stageB : stageA;
    if (want !== place) { place = want; want.prepend(glass); size(); }
    const r = place.getBoundingClientRect(), on = r.bottom > 0 && r.top < vh && document.visibilityState === 'visible'; if (on !== visible) { visible = on; if (on) { dirty = true; wake(); } }
    const line = phone() ? vh * 0.4 + vh * 0.6 * 0.42 : vh * 0.54; let name = null;
    for (const m of marks) { const inEnd = stageB.parentNode.contains(m); if ((place === stageB) !== inEnd) continue; if (m.getBoundingClientRect().top < (m.dataset.step === 'end1' ? vh * 0.94 : line)) name = m.dataset.step || null; }
    if (place === stageB && !name) name = 'end0';
    // the lights go out with the scroll, and are out before the first line comes in
    const p = $('[data-step="end1"] p').getBoundingClientRect().top / vh, was = dusk; dusk = place === stageB ? (phone() ? smooth(1, 0.64, p) : smooth(1.34, 1.01, p)) : 0;
    goto(name); if (dusk !== was) { dirty = true; if (still) tick(0); else wake(); }
  }
  addEventListener('scroll', look, { passive: true }); document.addEventListener('visibilitychange', look);
  let rz = 0; new ResizeObserver(() => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { size(); dirty = true; if (still) tick(0); else wake(); }); }).observe(glass);

  // ---------- hands ----------
  glass.addEventListener('pointerdown', (e) => { if (step || T < TOTAL) return; drag = { x: e.clientX, y: e.clientY, t: performance.now() }; glass.setPointerCapture(e.pointerId); glass.classList.add('held'); wake(); });
  glass.addEventListener('pointermove', (e) => { if (!drag) return; const k = 57.3 / Math.exp(S.s.x), now = performance.now(), dx = (e.clientX - drag.x) * k, h = Math.max(8, now - drag.t) / 1000; lonUser -= dx; latUser = clamp(latUser + (e.clientY - drag.y) * k, -45, 45); vel = lerp(vel, clamp(-dx / h, -420, 420), 0.35); drag = { x: e.clientX, y: e.clientY, t: now }; });
  const drop = () => { if (!drag) return; if (performance.now() - drag.t > 120) vel = 0; drag = null; glass.classList.remove('held'); }; glass.addEventListener('pointerup', drop); glass.addEventListener('pointercancel', drop);
  range?.addEventListener('input', () => { auto = false; lonUser = latUser = vel = 0; T = range.value / 100 * TOTAL; dirty = true; if (still) { aim(); for (const k in S) if (S[k] instanceof Spring) S[k].snap(); S.lon.x = front(T); draw(); } else wake(); });
  again?.addEventListener('click', () => { lonUser = latUser = vel = 0; if (still) { T = T === TOTAL ? 0 : TOTAL; range.value = T / TOTAL * 100; tick(0); return; } T = 0; auto = true; autoRate = 1; wake(); });
  $('#snap')?.addEventListener('click', () => {
    draw(); const out = $('#print'), c = out.querySelector('canvas'), g = c.getContext('2d'), k = cv.width / W, r = Math.exp(S.s.x) * 1.06, x = S.cx.x * W, y = S.cy.x * H;
    g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height); g.drawImage(cv, (x - r) * k, (y - r) * k, 2 * r * k, 2 * r * k, 0, 0, c.width, c.height);
    out.hidden = false; out.classList.remove('out'); void out.offsetWidth; out.classList.add('out'); glass.classList.remove('flash'); void glass.offsetWidth; glass.classList.add('flash');
    const a = $('#keep'); if (a) { const f = document.createElement('canvas'); f.width = 1080; f.height = 1260; const q = f.getContext('2d'); q.fillStyle = 'oklch(98% 0.006 95)'; q.fillRect(0, 0, 1080, 1260); q.drawImage(c, 60, 60, 960, 960); q.fillStyle = 'oklch(27% 0.06 228)'; q.font = `600 74px ${FAMILY}`; q.fillText('The whole Earth', 60, 1130); q.font = `400 40px ${FAMILY}`; q.fillText('1 January 2027. One Day Late', 60, 1195); a.href = f.toDataURL('image/jpeg', 0.9); }
  });

  // ---------- go ----------
  if (still) range.value = T / TOTAL * 100;
  size(); aim(); for (const k in S) if (S[k] instanceof Spring) S[k].snap(); S.lon.x = front(T); look(); if (STEPS[step]) { T = TOTAL; aim(); for (const k in S) if (S[k] instanceof Spring) S[k].snap(); }
  renderer.compile(scene, camera); draw(); root.classList.add('gl'); root.classList.remove('wait'); if (!still) wake();
  window.globe = { set(t) { auto = false; T = t * TOTAL; range.value = t * 100; lonUser = vel = 0; dirty = true; aim(); for (const k in S) if (S[k] instanceof Spring) S[k].snap(); S.lon.x = S.lon.to; tool = 1; for (const k in pins) pins[k].userData.s.snap(); draw(); }, get info() { return { T, step, W, H, ratio, slow, calls: renderer.info.render.calls, visible, raf }; } };
  // the closer sheets, then the far view, printed while the reader reads
  await pause(); const mob = small; setSheet('East', await printMap('east', mob ? 2048 : 3072, FAMILY)); dirty = true; if (still) tick(0); await pause(); setSheet('West', await printMap('west', 2048, FAMILY)); dirty = true; if (still) tick(0); await pause();
  const far = await paintEarth(2048); shared.uEarth.value = tex(far.canvas); shared.uLand.value = tex(far.mask, false); await pause(); bakeClouds(renderer, mob ? 1024 : 2048); earthReady = true; aim(); dirty = true; if (still) tick(0); else wake();
  window.globe.ready = true;
}
if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true });
