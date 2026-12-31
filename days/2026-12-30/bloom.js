/* bloom.js: draws thousands of separate flowers and moves each one.
   Sprites are painted in code once (16 kinds). WebGL draws them as points; the movement
   (rising from a bucket, being pinned, being torn off by wind) is worked out per flower here. */
(() => {
  'use strict';
  /* no WebGL: show the still pictures that are kept for pages without scripts */
  const probe = document.createElement('canvas'), ok = probe.getContext('webgl'); if (!ok) { document.documentElement.classList.remove('js', 'motion'); document.querySelectorAll('main noscript, .shed noscript').forEach((n) => { n.insertAdjacentHTML('afterend', n.textContent); }); return; }
  ok.getExtension('WEBGL_lose_context')?.loseContext();
  const CELL = 256, GRID = 4, Q = CELL / 128, TAU = Math.PI * 2;
  const KIND = { rose: 0, carnation: 1, marigold: 2, mum: 3, daisy: 4, iris: 5, leaf: 6, seed: 7, statice: 8, petal: 9, bark: 10, lily: 11, gerbera: 12, button: 13, bud: 14, fern: 15 };
  const seeded = (s) => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  /* ---------- the flowers: red = light, green = how much of the yellow heart ---------- */
  let sheet = null;
  function atlas() {
    if (sheet) return sheet;
    const c = document.createElement('canvas'); c.width = c.height = CELL * GRID;
    const g = c.getContext('2d', { willReadFrequently: true }); const R = seeded(7);
    const ink = (l, h = 0, a = 1) => `rgba(${Math.round(l * 255)},${Math.round(h * 255)},0,${a})`;
    const petal = (len, wid, ang, r0, l0, l1, tip = 0.5, notch = 0) => {
      g.save(); g.rotate(ang); const gr = g.createLinearGradient(0, r0, 0, len); gr.addColorStop(0, ink(l0)); gr.addColorStop(0.75, ink(l1)); gr.addColorStop(1, ink(Math.min(1, l1 + 0.12)));
      g.beginPath(); g.moveTo(0, r0); g.bezierCurveTo(wid * 0.9, r0 + (len - r0) * 0.25, wid, len * (0.6 + tip * 0.35), wid * 0.25 * (1 + notch), len);
      if (notch) g.lineTo(0, len - notch * 5); g.lineTo(-wid * 0.25 * (1 + notch), len); g.bezierCurveTo(-wid, len * (0.6 + tip * 0.35), -wid * 0.9, r0 + (len - r0) * 0.25, 0, r0); g.closePath();
      g.fillStyle = gr; g.fill(); g.lineWidth = 1.6; g.strokeStyle = ink(0.12, 0, 0.55); g.stroke(); g.restore();
    };
    const ring = (n, len, wid, r0, l0, l1, off = 0, tip = 0.5, notch = 0, jit = 0.06) => { for (let i = 0; i < n; i++) petal(len * (1 - R() * jit), wid, off + i / n * TAU + (R() - 0.5) * jit, r0, l0, l1, tip, notch); };
    const disc = (r, l0, l1, h) => { const gr = g.createRadialGradient(-r * 0.25, -r * 0.25, 0, 0, 0, r); gr.addColorStop(0, ink(l1, h)); gr.addColorStop(1, ink(l0, h)); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); };
    const halo = (r, a = 0.6) => { const gr = g.createRadialGradient(0, 0, r * 0.72, 0, 0, r); gr.addColorStop(0, `rgba(0,0,0,${a})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); };
    const draw = {
      rose() { halo(62); ring(7, 54, 25, 4, 0.35, 0.82, 0.2, 0.9); ring(6, 43, 22, 3, 0.3, 0.88, 0.7, 0.9); ring(5, 32, 18, 2, 0.25, 0.92, 0.1, 0.9); ring(4, 22, 13, 1, 0.22, 0.9, 0.9, 0.9);
        g.lineCap = 'round'; for (let k = 0; k < 2; k++) { g.beginPath(); for (let a = 0; a < 11; a += 0.2) { const r = 1.2 + a * 1.15; g[a ? 'lineTo' : 'moveTo'](Math.cos(a + k) * r, Math.sin(a + k) * r); } g.lineWidth = k ? 1.6 : 4.4; g.strokeStyle = k ? ink(0.98, 0, 0.8) : ink(0.24, 0, 0.75); g.stroke(); } },
      carnation() { halo(62); for (let k = 0; k < 5; k++) { const len = 56 - k * 10.5; ring(11 - k, len, 11 + (5 - k), 2, 0.3, 0.66 + k * 0.075, k * 0.4, 1, 0.9, 0.16); } },
      marigold() { halo(62); for (let k = 0; k < 7; k++) { const r = 47 - k * 7.2; for (let i = 0, n = Math.max(1, Math.round(17 - k * 2.4)); i < n; i++) { const a = i / n * TAU + k * 0.5, l = 0.55 + k * 0.065 + R() * 0.08; g.save(); g.translate(Math.cos(a) * r, Math.sin(a) * r); g.rotate(a); const gr = g.createRadialGradient(3, 0, 0, 0, 0, 11.5); gr.addColorStop(0, ink(Math.min(1, l + 0.2))); gr.addColorStop(0.75, ink(l)); gr.addColorStop(1, ink(0.22)); g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, 10, 11.5, 0, 0, TAU); g.fill(); g.restore(); } } },
      mum() { halo(62); for (let k = 0; k < 4; k++) ring(24 - k * 4, 57 - k * 13, 5.4, 4, 0.36, 0.76 + k * 0.08, k * 0.13, 0.7, 0, 0.1); disc(6, 0.7, 0.95, 0.35); },
      daisy() { halo(60, 0.45); ring(15, 56, 8.2, 8, 0.6, 0.96, 0, 0.9); disc(15, 0.5, 1, 1); for (let i = 0; i < 40; i++) { const a = R() * TAU, r = Math.sqrt(R()) * 13; g.fillStyle = ink(0.45 + R() * 0.5, 1, 0.8); g.beginPath(); g.arc(Math.cos(a) * r, Math.sin(a) * r, 1.4, 0, TAU); g.fill(); } },
      iris() { halo(58, 0.4); ring(3, 57, 25, 3, 0.42, 0.82, 0, 1); ring(3, 44, 15, 2, 0.6, 1, TAU / 6, 0.8); for (let i = 0; i < 3; i++) { g.save(); g.rotate(i / 3 * TAU); g.fillStyle = ink(1, 1); g.beginPath(); g.ellipse(0, 24, 3.4, 13, 0, 0, TAU); g.fill(); g.restore(); } disc(6, 0.7, 1, 0.8); },
      leaf() { halo(56, 0.3); g.rotate(Math.PI); petal(58, 22, 0, -56, 0.42, 0.8, 0.1); g.strokeStyle = ink(1, 0, 0.55); g.lineWidth = 2; g.beginPath(); g.moveTo(0, -52); g.lineTo(0, 50); g.stroke(); g.lineWidth = 1; for (let i = -3; i < 5; i++) { g.beginPath(); g.moveTo(0, i * 10); g.lineTo(12, i * 10 + 10); g.moveTo(0, i * 10); g.lineTo(-12, i * 10 + 10); g.stroke(); } },
      seed() { halo(52, 0.5); const gr = g.createRadialGradient(-9, -14, 2, 0, 0, 44); gr.addColorStop(0, ink(1)); gr.addColorStop(0.5, ink(0.68)); gr.addColorStop(1, ink(0.25)); g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, 30, 44, 0, 0, TAU); g.fill(); g.strokeStyle = ink(0.95, 0, 0.35); g.lineWidth = 2.4; g.beginPath(); g.moveTo(-6, -34); g.quadraticCurveTo(-14, 0, -5, 34); g.stroke(); },
      statice() { halo(62, 0.55); for (let i = 0; i < 9; i++) { const a = i ? i / 8 * TAU : 0, r = i ? 36 : 0; g.save(); g.translate(Math.cos(a) * r, Math.sin(a) * r); g.rotate(R() * 6); ring(5, 21, 8, 1, 0.5, 0.78 + R() * 0.2, 0, 0.9); disc(3.6, 1, 1, 0.5); g.restore(); } },
      petal() { petal(54, 30, 0, -52, 0.6, 0.98, 0.6); },
      bark() { halo(54, 0.4); g.rotate(0.3); g.fillStyle = ink(0.5); g.fillRect(-46, -17, 92, 34); for (let i = 0; i < 16; i++) { g.fillStyle = ink(0.25 + R() * 0.65, 0, 0.6); g.fillRect(-46 + R() * 20, -17 + R() * 32, 30 + R() * 44, 1.5 + R() * 2.5); } },
      lily() { halo(56, 0.35); ring(3, 58, 13, 3, 0.5, 0.9, 0, 0.2); ring(3, 56, 12, 3, 0.55, 0.98, TAU / 6, 0.2); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + 0.2; g.strokeStyle = ink(0.9, 0.8); g.lineWidth = 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 22, Math.sin(a) * 22); g.stroke(); g.fillStyle = ink(0.6, 1); g.beginPath(); g.arc(Math.cos(a) * 23, Math.sin(a) * 23, 3.4, 0, TAU); g.fill(); } },
      gerbera() { halo(61, 0.55); ring(20, 58, 7.4, 10, 0.45, 0.86, 0, 0.8); ring(16, 42, 6.4, 8, 0.4, 0.96, 0.1, 0.8); disc(15, 0.25, 0.5, 0.75); disc(8, 0.55, 0.9, 0.7); },
      button() { halo(62); const gr = g.createRadialGradient(0, 0, 4, 0, 0, 52); gr.addColorStop(0, ink(0.8)); gr.addColorStop(0.7, ink(0.72)); gr.addColorStop(1, ink(0.3)); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 52, 0, TAU); g.fill(); for (let i = 0; i < 150; i++) { const r = Math.sqrt(i / 150) * 48, a = i * 2.39996; g.fillStyle = ink(0.72 + R() * 0.28); g.beginPath(); g.arc(Math.cos(a) * r, Math.sin(a) * r, 3.1, 0, TAU); g.fill(); g.strokeStyle = ink(0.2, 0, 0.3); g.lineWidth = 0.8; g.stroke(); } },
      bud() { halo(56, 0.5); ring(3, 50, 24, -30, 0.5, 0.9, Math.PI, 0.6); ring(1, 48, 20, -28, 0.6, 1, Math.PI, 0.6); },
      fern() { g.lineCap = 'round'; g.strokeStyle = ink(0.7); g.lineWidth = 2.6; g.beginPath(); g.moveTo(0, 56); g.lineTo(0, -54); g.stroke(); for (let i = 0; i < 12; i++) { const y = 46 - i * 8.4, l = 30 * Math.sin(0.35 + i / 12 * 2.6); for (const s of [-1, 1]) { g.fillStyle = ink(0.55 + R() * 0.4); g.beginPath(); g.ellipse(s * l * 0.5, y - 8, l * 0.58, 4.2, -s * 0.5, 0, TAU); g.fill(); } } },
    };
    for (const k in KIND) { const i = KIND[k]; g.save(); g.beginPath(); g.rect((i % GRID) * CELL, Math.floor(i / GRID) * CELL, CELL, CELL); g.clip(); g.translate((i % GRID + 0.5) * CELL, (Math.floor(i / GRID) + 0.5) * CELL); g.scale(Q, Q); draw[k](); g.restore(); }
    return sheet = c;
  }

  const VS = `
    attribute vec4 aDyn; attribute vec4 aStat; attribute vec4 aCol;
    uniform vec2 uRes; uniform float uT, uDpr, uSway, uMirror, uFlutter, uWave; uniform vec4 uPtr;
    varying vec3 vCol; varying vec2 vN; varying vec4 vR; varying float vCell, vA; varying vec2 vP;
    void main() {
      vec2 p = aDyn.xy; float held = 1.0 - min(abs(aDyn.w), 1.0); float s = aCol.a * 6.283;
      p += held * uSway * vec2(sin(uT * 1.7 + p.x * 0.021 + s * 0.3), 0.5 * cos(uT * 2.1 + p.y * 0.03 + s));
      p += uWave * aStat.x * vec2(sin(uT * 1.6 - p.x * 0.011 + p.y * 0.02) + 0.4 * sin(uT * 2.7 - p.x * 0.031 + s), 0.25 * cos(uT * 1.6 - p.x * 0.011 + p.y * 0.02));
      vec2 d = p - uPtr.xy; float near = exp(-dot(d, d) / (uPtr.z * uPtr.z)) * uPtr.w * held;
      p += normalize(d + vec2(0.01)) * near * 13.0;
      float rot = aDyn.z + near * 1.5 + held * uFlutter * sin(uT * 31.0 + s * 9.0 + p.x * 0.05) * 0.4;
      vP = p; vA = 1.0;
      if (uMirror > 0.0) { float below = uMirror - p.y; p.y = uMirror + below * 0.42; p.x += sin(p.y * 0.35 + uT * 1.2 + p.x * 0.01) * (1.0 + below * 0.012); vA = 0.42 * smoothstep(300.0, 10.0, below) * step(0.0, below); }
      vCol = aCol.rgb; vN = aStat.zw * (0.35 + 0.65 * held); vCell = aStat.y; vR = vec4(cos(rot), sin(rot), max(0.16, abs(cos(aDyn.w))), cos(aDyn.w));
      gl_Position = vec4(p.x / uRes.x * 2.0 - 1.0, 1.0 - p.y / uRes.y * 2.0, 0.0, 1.0);
      gl_PointSize = aStat.x * uDpr * (uMirror > 0.0 ? 1.25 : 1.0);
    }`;
  const FS = `
    precision mediump float;
    uniform sampler2D uTex; uniform vec3 uLamp, uKey, uAmb, uRim; uniform vec2 uRimDir; uniform float uReach;
    varying vec3 vCol; varying vec2 vN; varying vec4 vR; varying float vCell, vA; varying highp vec2 vP;
    void main() {
      vec2 q = gl_PointCoord - 0.5; vec2 u = vec2(q.x * vR.x + q.y * vR.y, -q.x * vR.y + q.y * vR.x); u.x /= vR.z;
      if (dot(u, u) > 0.25) discard;
      vec2 cell = vec2(mod(vCell, ${GRID}.0), floor(vCell / ${GRID}.0));
      vec4 t = texture2D(uTex, (cell + u * 0.98 + 0.5) / ${GRID}.0); if (t.a < 0.02) discard;
      float lum = t.r / t.a; lum += (1.06 - lum) * 0.42 * smoothstep(0.55, 0.95, min(vCol.r, min(vCol.g, vCol.b))) * smoothstep(0.12, 0.5, lum); float heart = clamp(t.g / t.a, 0.0, 1.0);
      vec3 n = normalize(vec3(vN + q * 0.9, 0.18 + sqrt(max(0.0, 1.0 - dot(vN, vN)))));
      vec3 l = vec3(uLamp.xy - vP, uLamp.z); float dist = length(l); l /= dist;
      float key = max(dot(n, l), 0.0) / (1.0 + dist * dist / (uReach * uReach));
      float rim = max(dot(n, normalize(vec3(uRimDir, 0.35))), 0.0);
      vec3 base = mix(vCol, vec3(0.98, 0.72, 0.12), heart);
      vec3 lit = base * lum * (uAmb + uKey * key + uRim * rim) + uKey * 0.10 * key * smoothstep(0.86, 1.0, lum);
      lit += vec3(0.05, 0.02, 0.09) * (1.0 - lum);
      gl_FragColor = vec4(lit * t.a, t.a) * vA;
    }`;

  class Painter {
    constructor(canvas) {
      this.canvas = canvas;
      const gl = this.gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' });
      if (!gl) throw new Error('no webgl');
      canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.lost = true; });
      canvas.addEventListener('webglcontextrestored', () => { this.lost = false; this.setup(); this.epoch++; });
      this.epoch = 0; this.setup();
    }
    setup() {
      const gl = this.gl, sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
      const p = this.prog = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p); gl.useProgram(p);
      this.a = ['aDyn', 'aStat', 'aCol'].map((n) => gl.getAttribLocation(p, n)); this.a.forEach((i) => gl.enableVertexAttribArray(i));
      this.u = {}; for (const n of ['uRes', 'uT', 'uDpr', 'uSway', 'uMirror', 'uFlutter', 'uWave', 'uPtr', 'uTex', 'uLamp', 'uKey', 'uAmb', 'uRim', 'uRimDir', 'uReach']) this.u[n] = gl.getUniformLocation(p, n);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas()); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    }
    draw(bed, light) {
      const gl = this.gl, u = this.u, W = Math.round(bed.w * bed.dpr), H = Math.round(bed.h * bed.dpr);
      if (this.lost) return false;
      if (this.shared) { if (this.canvas.width < W || this.canvas.height < H) { this.canvas.width = Math.max(W, this.canvas.width); this.canvas.height = Math.max(H, this.canvas.height); } } else if (this.canvas.width !== W || this.canvas.height !== H) { this.canvas.width = W; this.canvas.height = H; }
      gl.viewport(0, this.canvas.height - H, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      if (bed.owner !== this || bed.epoch !== this.epoch) { bed.buf = [gl.createBuffer(), gl.createBuffer(), gl.createBuffer()]; bed.owner = this; bed.epoch = this.epoch; bed.dirtyS = bed.dirtyC = bed.dirtyD = true; }
      const up = (i, data, n, type, norm, dirty, use) => { gl.bindBuffer(gl.ARRAY_BUFFER, bed.buf[i]); if (dirty) gl.bufferData(gl.ARRAY_BUFFER, data, use); gl.vertexAttribPointer(this.a[i], n, type, norm, 0, 0); };
      up(0, bed.dyn, 4, gl.FLOAT, false, bed.dirtyD, gl.DYNAMIC_DRAW); up(1, bed.stat, 4, gl.FLOAT, false, bed.dirtyS, gl.STATIC_DRAW); up(2, bed.col, 4, gl.UNSIGNED_BYTE, true, bed.dirtyC, gl.DYNAMIC_DRAW);
      bed.dirtyD = bed.dirtyS = bed.dirtyC = false;
      gl.uniform2f(u.uRes, bed.w, bed.h); gl.uniform1f(u.uT, bed.time); gl.uniform1f(u.uDpr, bed.dpr); gl.uniform1f(u.uSway, bed.sway); gl.uniform1f(u.uFlutter, bed.flutter); gl.uniform1f(u.uWave, bed.wave || 0); gl.uniform4f(u.uPtr, bed.ptr.x, bed.ptr.y, bed.ptr.r, bed.ptr.s);
      const L = Object.assign({}, bed.light, light); gl.uniform3fv(u.uLamp, L.lamp); gl.uniform3fv(u.uKey, L.key); gl.uniform3fv(u.uAmb, L.amb); gl.uniform3fv(u.uRim, L.rim); gl.uniform2fv(u.uRimDir, L.rimDir); gl.uniform1f(u.uReach, L.reach);
      if (bed.mirror) { gl.uniform1f(u.uMirror, bed.mirror); gl.drawArrays(gl.POINTS, 0, bed.n); }
      gl.uniform1f(u.uMirror, 0); gl.drawArrays(gl.POINTS, 0, bed.n);
      if (this.shared) { const c = bed.ctx; c.setTransform(1, 0, 0, 1, 0, 0); if (c.canvas.width !== W || c.canvas.height !== H) { c.canvas.width = W; c.canvas.height = H; } else c.clearRect(0, 0, W, H); if (bed.under) { c.save(); c.scale(bed.dpr, bed.dpr); bed.under(c); c.restore(); } c.drawImage(this.canvas, 0, 0, W, H, 0, 0, W, H); if (bed.over) { c.save(); c.scale(bed.dpr, bed.dpr); bed.over(c); c.restore(); } }
      return true;
    }
  }

  const HIDDEN = 0, FLYING = 1, PINNED = 2, BLOWN = 3, FALLEN = 4;
  /* One bed of flowers: a list of places, and one flower for each place. */
  class Bed {
    constructor(o) {
      Object.assign(this, { w: 100, h: 100, dpr: 1, time: 0, sway: 0.5, flutter: 0, mirror: 0, floor: 1e9, buckets: [[0, 0, 20]], wind: 0, windT: 9, ptr: { x: -999, y: -999, r: 46, s: 0 }, speed: 1,
        light: { lamp: [0, 0, 300], key: [1.15, 1.02, 0.82], amb: [0.42, 0.38, 0.55], rim: [0.2, 0.22, 0.36], rimDir: [-1, -0.2], reach: 900 } }, o);
      this.rnd = seeded(o.seed || 3); this.n = 0; this.moving = 0;
    }
    /* places: [{x, y, s, k, c:[r,g,b], nx, ny, rot, fixed}] back to front */
    set(places, pinned) {
      const n = this.n = places.length, R = this.rnd;
      this.dyn = new Float32Array(n * 4); this.stat = new Float32Array(n * 4); this.col = new Uint8Array(n * 4); this.to = new Float32Array(n * 3);
      this.vel = new Float32Array(n * 4); this.state = new Uint8Array(n); this.wait = new Float32Array(n); this.age = new Float32Array(n); this.fixed = new Uint8Array(n); this.gy = new Float32Array(n); this.size = new Float32Array(n);
      for (let i = 0; i < n; i++) { this.place(i, places[i]); this.col[i * 4 + 3] = R() * 255; this.fixed[i] = places[i].fixed ? 1 : 0; this.gy[i] = this.floor + (R() - 0.35) * (this.spill || 26); if (pinned || this.fixed[i]) this.pin(i); else this.hide(i); }
      this.dirtyD = this.dirtyS = this.dirtyC = true; this.moving = 1; this.count();
    }
    place(i, p) {
      const a = i * 4; this.to[i * 3] = p.x; this.to[i * 3 + 1] = p.y; this.to[i * 3 + 2] = p.rot == null ? this.rnd() * TAU : p.rot;
      this.size[i] = p.s; this.stat[a] = p.s; this.stat[a + 1] = p.k; this.stat[a + 2] = p.nx || 0; this.stat[a + 3] = p.ny || 0;
      const v = 0.9 + this.rnd() * 0.2; for (let j = 0; j < 3; j++) this.col[a + j] = Math.max(0, Math.min(255, p.c[j] * 255 * v)); this.dirtyS = this.dirtyC = true;
    }
    pin(i) { const a = i * 4, b = i * 3; this.dyn[a] = this.to[b]; this.dyn[a + 1] = this.to[b + 1]; this.dyn[a + 2] = this.to[b + 2]; this.dyn[a + 3] = 0; this.state[i] = PINNED; this.stat[a] = this.size[i]; }
    hide(i) { this.state[i] = HIDDEN; this.dyn[i * 4] = -400; this.dyn[i * 4 + 1] = -400; this.wait[i] = 1e9; }
    /* order: a function giving each place its turn, 0 to 1 */
    grow(seconds = 4, order) {
      const R = this.rnd; for (let i = 0; i < this.n; i++) if (this.state[i] !== PINNED) { this.wait[i] = (order ? order(this.to[i * 3], this.to[i * 3 + 1], i) : R()) * seconds + R() * 0.35; this.age[i] = -1; }
      this.growing = true; this.moving = 1;
    }
    launch(i) {
      const a = i * 4, R = this.rnd;
      if (this.state[i] === HIDDEN) { const b = this.buckets[Math.floor(R() * this.buckets.length)]; this.dyn[a] = b[0] + (R() - 0.5) * b[2]; this.dyn[a + 1] = b[1]; this.stat[a] = this.size[i]; this.dirtyS = true; }
      this.vel[a] = (this.to[i * 3] - this.dyn[a]) * 0.25 + (R() - 0.5) * 160; this.vel[a + 1] = -(140 + R() * 330) * (this.lift || 1); this.vel[a + 2] = (R() - 0.5) * 9; this.vel[a + 3] = 5 + R() * 6; this.dyn[a + 3] = 1 + R() * 5; this.state[i] = FLYING; this.age[i] = 0;
    }
    gust(force = 1) { this.wind = force; this.windT = 0; this.growing = false; const R = this.rnd; for (let i = 0; i < this.n; i++) { if (this.state[i] === FLYING) this.tear(i, 0.5); this.wait[i] = 0.12 + (this.dyn[i * 4] - (this.from || 0)) / (900 * (this.wide || 1)) * 0.8 + Math.pow(R(), 3) * 0.95; } this.moving = 1; }
    tear(i, k = 1) { const a = i * 4, R = this.rnd; this.state[i] = BLOWN; this.vel[a] = (180 + R() * 420) * k * this.wind; this.vel[a + 1] = -(R() * 330 - 60) * k * this.wind; this.vel[a + 2] = (R() - 0.5) * 16; this.vel[a + 3] = 4 + R() * 10; this.dyn[a + 3] = 1.1; }
    step(dt) {
      this.time += dt; this.windT += dt; const W = this.windT < 3.4 ? this.wind * Math.min(1, this.windT * 5) * Math.max(0, 1 - Math.max(0, this.windT - 1.5) / 1.9) : 0; this.flutter += (Math.min(1, W) - this.flutter) * Math.min(1, dt * 8);
      this.ptr.s *= Math.pow(0.02, dt); if (!this.moving && !W) return false;
      const { dyn, vel, to, state, wait } = this; let busy = 0; const T = this.time, sp = this.speed;
      for (let i = 0; i < this.n; i++) {
        const s = state[i], a = i * 4;
        if (s === PINNED) { if (W > 0 && !this.fixed[i]) { wait[i] -= dt; busy = 1; if (wait[i] < 0) this.tear(i); } continue; }
        if (s === HIDDEN || s === FALLEN) { if (this.growing && wait[i] < 1e8) { busy = 1; wait[i] -= dt; if (wait[i] < 0) this.launch(i); } else if (s === FALLEN && W > 0.6 && i % 7) { state[i] = BLOWN; vel[a + 1] = -60 * W; } if (s === HIDDEN || state[i] === FALLEN) continue; }
        busy = 1;
        if (state[i] === FLYING) {
          const age = this.age[i] += dt * sp, dx = to[i * 3] - dyn[a], dy = to[i * 3 + 1] - dyn[a + 1], d = Math.hypot(dx, dy), pull = Math.min(1, age * 0.9), g = 2 + 7 * pull * pull;
          const cap = Math.min(1, (950 * (0.3 + pull)) / (d * g + 1)), k = Math.min(1, dt * sp * (1.2 + pull * 11));
          vel[a] += (dx * g * cap - vel[a]) * k + Math.sin(T * 3 + i) * 130 * dt * (1 - pull); vel[a + 1] += (dy * g * cap - vel[a + 1]) * k;
          dyn[a] += vel[a] * dt * sp; dyn[a + 1] += vel[a + 1] * dt * sp; const q = Math.min(1, d / 90); dyn[a + 2] += vel[a + 2] * dt * q; dyn[a + 3] = Math.min(dyn[a + 3] + vel[a + 3] * dt, 40); if (d < 60) dyn[a + 3] = 1 + (dyn[a + 3] % 3) * 0.2 * q;
          if (d < 1.6 && age > 0.35) { this.pin(i); }
        } else {
          const x = dyn[a], y = dyn[a + 1], tw = Math.sin(y * 0.011 + T * 2.3 + i * 0.7) * 170 + Math.sin(x * 0.017 - T * 3.1) * 130, lift = Math.cos(x * 0.012 + T * 2.7 + i) * 210 - 90, heavy = i % 7 === 0, dr = Math.min(1, dt * (heavy ? 0.9 : 1.7));
          vel[a] += ((1150 * W + tw * (0.35 + W)) - vel[a]) * dr; vel[a + 1] += (lift * (0.25 + W) - vel[a + 1]) * dr * 0.8 + (heavy ? 1150 : 340 * (1.15 - Math.min(1, W))) * dt;
          dyn[a] += vel[a] * dt; dyn[a + 1] += vel[a + 1] * dt; dyn[a + 2] += vel[a + 2] * dt; dyn[a + 3] += vel[a + 3] * dt; if (dyn[a + 3] % Math.PI < 0.02) dyn[a + 3] += 0.05;
          if (x > this.w + 60 || x < -500) { state[i] = HIDDEN; wait[i] = 1e9; dyn[a] = -400; } else if (dyn[a + 1] > this.gy[i] && vel[a + 1] > 0) { dyn[a + 1] = this.gy[i]; if (W > 0.3 && !heavy) { vel[a + 1] *= -0.25; } else { state[i] = FALLEN; dyn[a + 3] = 1.15; } }
        }
      }
      this.moving = busy; this.dirtyD = true; this.count(); return true;
    }
    count() { let c = 0; for (let i = 0; i < this.n; i++) if (this.state[i] === PINNED && !this.fixed[i]) c++; this.pinned = c; }
    /* the same flowers, another picture */
    morph(places, seconds = 1.6, order) {
      const n = Math.min(this.n, places.length); for (let i = 0; i < this.n; i++) { if (i < n) { this.place(i, places[i]); } else { this.to[i * 3] = -400; this.to[i * 3 + 1] = this.h * 0.5; } if (this.state[i] === HIDDEN) this.state[i] = HIDDEN; else this.state[i] = FALLEN; this.wait[i] = (order ? order(places[i % n]) : this.rnd()) * seconds; if (this.dyn[i * 4 + 3] === 0) this.dyn[i * 4 + 3] = 0.01; }
      this.growing = true; this.moving = 1;
    }
    finish() { for (let i = 0; i < this.n; i++) this.pin(i); this.moving = 0; this.growing = false; this.dirtyD = this.dirtyS = true; this.count(); }
  }

  /* fills layers with flowers on a loose hexagonal grid. A layer: {box:[x0,y0,x1,y1], gap, at(x,y) => place or null} */
  function plant(layers, map, seed = 11) {
    const R = seeded(seed), out = [];
    for (const L of layers) {
      if (L.list) { for (const p of L.list) out.push({ ...p, x: map.x + p.x * map.s, y: map.y + p.y * map.s, s: p.s * map.s }); continue; }
      const g = L.gap, [x0, y0, x1, y1] = L.box, bit = []; let row = 0;
      for (let y = y0; y <= y1; y += g * 0.866, row++) for (let x = x0 + (row & 1 ? g / 2 : 0); x <= x1; x += g) {
        const px = x + (R() - 0.5) * g * 0.55, py = y + (R() - 0.5) * g * 0.55, p = L.at(px, py, R); if (!p) continue;
        bit.push({ x: map.x + px * map.s, y: map.y + py * map.s, s: (p.s || g * 2.15) * map.s * (0.88 + R() * 0.24), k: p.k, c: p.c, nx: p.nx || 0, ny: p.ny || 0, rot: p.rot, fixed: L.fixed || p.fixed });
      }
      for (let i = bit.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [bit[i], bit[j]] = [bit[j], bit[i]]; } if (L.sort) bit.sort(L.sort); out.push(...bit);
    }
    return out;
  }
  /* a flat drawing becomes a flower picture: every colour in the legend stands for one kind of flower */
  function drawn(W, H, draw, legend, puff = 9) {
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }); draw(g); const d = g.getImageData(0, 0, W, H).data, keys = Object.keys(legend).map((k) => [hex(k).map((v) => v * 255), legend[k]]);
    const at0 = (x, y) => { x = Math.round(x); y = Math.round(y); return x < 0 || y < 0 || x >= W || y >= H ? null : d[(y * W + x) * 4 + 3] < 128 ? null : (y * W + x) * 4; };
    const id = (o) => { let b = 1e9, r = null; for (const [q, v] of keys) { const e = (q[0] - d[o]) ** 2 + (q[1] - d[o + 1]) ** 2 + (q[2] - d[o + 2]) ** 2; if (e < b) { b = e; r = v; } } return r; };
    return (x, y, R, gap) => { const o = at0(x, y); if (o == null) return null; const L = id(o); if (!L) return null; let nx = 0, ny = 0; for (const [r, w] of [[puff, 0.45], [puff * 2.4, 0.35], [puff * 5, 0.2]]) for (let k = 0; k < 8; k++) { const a = k / 8 * TAU, q = at0(x + Math.cos(a) * r, y + Math.sin(a) * r); if (q == null || id(q) !== L) { nx += Math.cos(a) * w * 0.34; ny += Math.sin(a) * w * 0.34; } } const n = Math.hypot(nx, ny); if (n > 0.93) { nx *= 0.93 / n; ny *= 0.93 / n; } const f = L[Math.floor(R() * L.length)]; return { k: KIND[f[0]], c: typeof f[1] === 'string' ? hex(f[1]) : f[1], s: gap * (f[2] || 2.2), nx, ny, rot: f[3] }; };
  }
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  /* draws one flower with the ordinary canvas, for small drawn details */
  const tinted = new Map();
  function sprite(kind, color, size = 64) {
    const key = kind + color + size; if (tinted.has(key)) return tinted.get(key);
    const src = atlas().getContext('2d').getImageData((KIND[kind] % GRID) * CELL, Math.floor(KIND[kind] / GRID) * CELL, CELL, CELL), d = src.data, c = hex(color);
    for (let i = 0; i < d.length; i += 4) { const l = d[i] / 255; if (l < 0.03 && d[i + 3] < 200) d[i + 3] *= 0.3; const h = d[i + 1] / 255, m = [0.98, 0.72, 0.12]; const v = (i >> 2) % CELL, y = (i >> 2) / CELL | 0, up = 1.12 - (v + y) / CELL * 0.3; for (let j = 0; j < 3; j++) d[i + j] = Math.min(255, (c[j] * (1 - h) + m[j] * h) * l * up * 255 * 1.12 + (1 - l) * [16, 6, 26][j]); }
    const o = document.createElement('canvas'); o.width = o.height = CELL; o.getContext('2d').putImageData(src, 0, 0); tinted.set(key, o); return o;
  }

  let shared = null;
  window.Bloom = { drawn, KIND, Bed, Painter, plant, hex, mix, seeded, sprite, atlas, shared() { if (!shared) { shared = new Painter(document.createElement('canvas')); shared.shared = true; } return shared; } };

  /* ---------- one clock for every scene: it runs only what is on the screen ---------- */
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, scenes = []; let last = 0, raf = 0;
  const tick = (now) => { raf = 0; const dt = Math.min(0.045, (now - last) / 1000 || 0.016); last = now; let any = false; for (const s of scenes) if (s.on && s.ready) { any = true; s.frame(dt, now / 1000); } if (any && !document.hidden) raf = requestAnimationFrame(tick); };
  const wake = () => { if (!raf && !still) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const seen = new IntersectionObserver((es) => { for (const e of es) { const s = scenes.find((q) => q.el === e.target); if (!s) continue; s.on = e.isIntersecting; if (s.on && !s.ready) { s.size(); s.ready = true; if (still) s.still(); else s.start?.(); } if (e.intersectionRatio >= (s.when || 0.35) && !s.met) { s.met = true; if (!still) s.meet?.(); } } wake(); }, { rootMargin: '120px 0px', threshold: [0, 0.2, 0.35, 0.5, 0.7] });
  document.addEventListener('visibilitychange', wake);
  /* the lettering is planted from the page's own typeface, so give it a moment to arrive */
  const ready = Promise.race([document.fonts ? Promise.all([document.fonts.load('900 60px Sansita', 'Rain check'), document.fonts.load('600 20px "Golos Text"', 'Dow')]).catch(() => 0) : 0, new Promise((r) => setTimeout(r, 900))]);
  window.Stage = {
    still, wake,
    add(s) {
      scenes.push(s); s.dpr = Math.min(2, window.devicePixelRatio || 1); let w = 0;
      new ResizeObserver(() => { const r = s.el.getBoundingClientRect(); const nw = Math.round(r.width), nh = Math.round(r.height); if (!nw || !nh || (nw === w && Math.abs(nh - (s.h || 0)) < (s.exact ? 2 : 90) && s.ready)) return; w = nw; s.w = nw; s.h = nh; if (s.ready) { s.size(true); if (still) s.still(); } }).observe(s.el);
      const r = s.el.getBoundingClientRect(); s.w = w = Math.round(r.width); s.h = Math.round(r.height); ready.then(() => seen.observe(s.el)); return s;
    },
    fit(canvas, w, h, dpr) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); const c = canvas.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); return c; },
  };
})();
