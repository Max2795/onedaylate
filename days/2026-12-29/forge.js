/* forge.js: a small WebGL2 renderer written for this page. No library, apart from earcut, which cuts flat shapes into triangles.
   It draws instanced solids in real metal: a procedural street to reflect, one sun with a shadow map, two small lamps,
   then a camera finish with depth of field, bloom and film-like tone. Used by shop.js and orbit.js. */
(() => {
  'use strict';
  const TAU = Math.PI * 2;
  const lin = (hex) => [16, 8, 0].map((s) => { const c = ((hex >> s) & 255) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });

  /* ---------- small matrices, three rows of four ---------- */
  const T = (x, y, z) => [1, 0, 0, x, 0, 1, 0, y, 0, 0, 1, z];
  const S = (s) => [s, 0, 0, 0, 0, s, 0, 0, 0, 0, s, 0];
  const RX = (a) => { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, 0, c, -s, 0, 0, s, c, 0]; };
  const RY = (a) => { const c = Math.cos(a), s = Math.sin(a); return [c, 0, s, 0, 0, 1, 0, 0, -s, 0, c, 0]; };
  const RZ = (a) => { const c = Math.cos(a), s = Math.sin(a); return [c, -s, 0, 0, s, c, 0, 0, 0, 0, 1, 0]; };
  const mul2 = (a, b) => { const o = new Array(12); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) o[r * 4 + c] = a[r * 4] * b[c] + a[r * 4 + 1] * b[4 + c] + a[r * 4 + 2] * b[8 + c] + (c === 3 ? a[r * 4 + 3] : 0); return o; };
  const mul = (...m) => m.reduce(mul2);
  const at = (m, p) => [0, 4, 8].map((r) => m[r] * p[0] + m[r + 1] * p[1] + m[r + 2] * p[2] + m[r + 3]);

  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
  const basis = (eye, to) => { const f = norm(sub(to, eye)), r = norm(cross(f, Math.abs(f[1]) > 0.99 ? [0, 0, -1] : [0, 1, 0])); return { f, r, u: cross(r, f), eye }; };
  const viewOf = (b) => [b.r[0], b.u[0], -b.f[0], 0, b.r[1], b.u[1], -b.f[1], 0, b.r[2], b.u[2], -b.f[2], 0, -dot(b.r, b.eye), -dot(b.u, b.eye), dot(b.f, b.eye), 1];
  const mm = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
  const persp = (fov, asp, n, f) => { const t = 1 / Math.tan(fov / 2); return [t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]; };
  const ortho = (w, h, n, f) => [1 / w, 0, 0, 0, 0, 1 / h, 0, 0, 0, 0, 2 / (n - f), 0, 0, 0, (f + n) / (n - f), 1];

  /* ---------- solids. A vertex is place, direction, and three spare numbers (tooth edge, part, u) ---------- */
  class Solid {
    constructor() { this.v = []; this.i = []; }
    vert(p, n, a = 0, part = 0, u = 0) { this.v.push(p[0], p[1], p[2], n[0], n[1], n[2], a, part, u); return this.v.length / 9 - 1; }
    tri(a, b, c) { this.i.push(a, b, c); }
    quad(a, b, c, d) { this.i.push(a, b, c, a, c, d); }
    add(o, m, part) { // join another solid, moved by m
      const b = this.v.length / 9;
      for (let k = 0; k < o.v.length; k += 9) {
        const p = at(m, o.v.slice(k, k + 3)), n = norm(sub(at(m, o.v.slice(k + 3, k + 6)), [m[3], m[7], m[11]]));
        this.vert(p, n, o.v[k + 6], part ?? o.v[k + 7], o.v[k + 8]);
      }
      for (const i of o.i) this.i.push(i + b);
      return this;
    }
  }
  const edgeNormals = (pts) => pts.map((p, i) => {
    const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
    const n1 = norm([p[1] - a[1], a[0] - p[0], 0]), n2 = norm([b[1] - p[1], p[0] - b[0], 0]);
    return { n1, n2, m: norm([n1[0] + n2[0], n1[1] + n2[1], 0]), c: Math.max(0.5, Math.sqrt((1 + dot(n1, n2)) / 2)) };
  });
  // A flat outline (counter-clockwise) with holes (clockwise), pushed into depth d, its edges rounded by b.
  const extrude = (outline, holes, d, b, part = 0) => {
    const s = new Solid(), h = d / 2;
    for (const side of [1, -1]) {
      const flat = [], starts = [];
      [outline, ...holes].forEach((loop, li) => {
        if (li) starts.push(flat.length / 2);
        const en = edgeNormals(loop);
        loop.forEach((p, i) => flat.push(p[0] - en[i].m[0] * b / en[i].c, p[1] - en[i].m[1] * b / en[i].c));
      });
      const base = s.v.length / 9;
      for (let i = 0; i < flat.length; i += 2) s.vert([flat[i], flat[i + 1], h * side], [0, 0, side], 0, part);
      const t = window.earcut(flat, starts);
      for (let i = 0; i < t.length; i += 3) { // earcut keeps no promise about direction, so measure it
        const [a, q, c] = [t[i], t[i + 1], t[i + 2]];
        const area = (flat[q * 2] - flat[a * 2]) * (flat[c * 2 + 1] - flat[a * 2 + 1]) - (flat[c * 2] - flat[a * 2]) * (flat[q * 2 + 1] - flat[a * 2 + 1]);
        if (area * side > 0) s.tri(base + a, base + q, base + c); else s.tri(base + a, base + c, base + q);
      }
    }
    for (const loop of [outline, ...holes]) {
      const en = edgeNormals(loop), n = loop.length;
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n, sharp = (e) => dot(e.n1, e.n2) < 0.75;
        const ni = sharp(en[i]) ? en[i].n2 : en[i].m, nj = sharp(en[j]) ? en[j].n1 : en[j].m;
        const inn = (k) => [loop[k][0] - en[k].m[0] * b / en[k].c, loop[k][1] - en[k].m[1] * b / en[k].c];
        const pi = inn(i), pj = inn(j);
        const r = [[pi, pj, h, [0, 0, 1], [0, 0, 1]], [loop[i], loop[j], h - b, ni, nj], [loop[i], loop[j], b - h, ni, nj], [pi, pj, -h, [0, 0, -1], [0, 0, -1]]]
          .map(([p, q, z, a, c]) => [s.vert([p[0], p[1], z], a, 0, part), s.vert([q[0], q[1], z], c, 0, part)]);
        for (let k = 0; k < 3; k++) s.quad(r[k][0], r[k + 1][0], r[k + 1][1], r[k][1]);
      }
    }
    return s;
  };
  const circle = (cx, cy, r, n = 32, cw = false) => Array.from({ length: n }, (_, i) => { const a = (cw ? -1 : 1) * i / n * TAU; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
  const roundRect = (w, h, r, n = 5) => { const o = []; [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(([sx, sy], q) => { for (let i = 0; i <= n; i++) { const a = (q + i / n) * Math.PI / 2; o.push([sx * (w / 2 - r) + Math.cos(a) * r, sy * (h / 2 - r) + Math.sin(a) * r]); } }); return o; };
  const box = (w, h, d, r = 0.08, b = 0.04) => extrude(roundRect(w, h, r), [], d, b);
  // A turned shape: profile is [radius, height] pairs from bottom to top, spun round the y axis.
  const lathe = (prof, seg = 40, smooth = 0.6) => {
    const s = new Solid();
    for (let k = 0; k < prof.length - 1; k++) {
      const n = (a, b) => norm([b[1] - a[1], a[0] - b[0], 0]);
      const here = n(prof[k], prof[k + 1]);
      const before = k ? n(prof[k - 1], prof[k]) : here, after = k < prof.length - 2 ? n(prof[k + 1], prof[k + 2]) : here;
      const mix = (a, b) => dot(a, b) > smooth ? norm([a[0] + b[0], a[1] + b[1], 0]) : a;
      const na = mix(here, before), nb = mix(here, after);
      for (let i = 0; i <= seg; i++) {
        const c = Math.cos(i / seg * TAU), q = Math.sin(i / seg * TAU);
        s.vert([prof[k][0] * c, prof[k][1], prof[k][0] * q], [na[0] * c, na[1], na[0] * q], 0, 0, i / seg);
        const v = s.vert([prof[k + 1][0] * c, prof[k + 1][1], prof[k + 1][0] * q], [nb[0] * c, nb[1], nb[0] * q], 0, 0, i / seg);
        if (i) s.quad(v - 3, v - 2, v, v - 1);
      }
    }
    return s;
  };
  const cyl = (r, h, b = 0.03, seg = 40) => lathe([[0.0001, -h / 2], [r - b, -h / 2], [r, -h / 2 + b], [r, h / 2 - b], [r - b, h / 2], [0.0001, h / 2]], seg);
  // A bent rod through the given points.
  const tube = (pts, r, seg = 10, closed = false) => {
    const s = new Solid(), n = pts.length; let up = [0.13, 0.2, 0.97];
    for (let k = 0; k < n; k++) {
      const a = pts[closed ? (k + n - 1) % n : Math.max(0, k - 1)], b = pts[closed ? (k + 1) % n : Math.min(n - 1, k + 1)];
      const t = norm(sub(b, a)), x = norm(cross(up, t)), y = cross(t, x); up = y;
      const rr = Array.isArray(r) ? r[k] : r;
      for (let i = 0; i <= seg; i++) { const c = Math.cos(i / seg * TAU), q = Math.sin(i / seg * TAU), d = [0, 1, 2].map((e) => x[e] * c + y[e] * q); s.vert(pts[k].map((v, e) => v + d[e] * rr), d); }
    }
    const w = seg + 1;
    for (let k = 0; k < (closed ? n : n - 1); k++) for (let i = 0; i < seg; i++) { const p = k * w + i, q = ((k + 1) % n) * w + i; s.quad(p, p + 1, q + 1, q); }
    if (!closed) for (const [k, sgn] of [[0, -1], [n - 1, 1]]) { const t = norm(sub(pts[Math.min(n - 1, k + 1)], pts[Math.max(0, k - 1)])).map((v) => v * sgn), c = s.vert(pts[k], t); for (let i = 0; i < seg; i++) { const g = (e) => s.vert(s.v.slice((k * w + e) * 9, (k * w + e) * 9 + 3), t); const a = g(i), b = g(i + 1); if (sgn > 0) s.tri(c, a, b); else s.tri(c, b, a); } }
    return s;
  };
  const spline = (pts, n = 10) => { const o = []; for (let k = 0; k < pts.length - 1; k++) { const p = [pts[Math.max(0, k - 1)], pts[k], pts[k + 1], pts[Math.min(pts.length - 1, k + 2)]]; for (let i = 0; i < n; i++) { const t = i / n; o.push([0, 1, 2].map((e) => 0.5 * (2 * p[1][e] + (p[2][e] - p[0][e]) * t + (2 * p[0][e] - 5 * p[1][e] + 4 * p[2][e] - p[3][e]) * t * t + (3 * p[1][e] - p[0][e] - 3 * p[2][e] + p[3][e]) * t * t * t))); } } o.push(pts[pts.length - 1]); return o; };
  const plate = (w, h) => { const s = new Solid(); s.quad(s.vert([-w / 2, -h / 2, 0], [0, 0, 1], 0, 1, 0), s.vert([w / 2, -h / 2, 0], [0, 0, 1], 0, 1, 1), s.vert([w / 2, h / 2, 0], [0, 0, 1], 0, 0, 1), s.vert([-w / 2, h / 2, 0], [0, 0, 1], 0, 0, 0)); return s; };
  const gear = (R, r, n, d, b, hole) => { const o = []; for (let i = 0; i < n; i++) { const a = i / n * TAU, st = TAU / n; o.push([Math.cos(a) * r, Math.sin(a) * r], [Math.cos(a + st * 0.72) * R, Math.sin(a + st * 0.72) * R]); } return extrude(o, hole ? [circle(0, 0, hole, 24, true)] : [], d, b); };

  /* ---------- keys: the hole is at 0,0 and the blade hangs down; the teeth look to the right ---------- */
  const BLADE = { y0: -0.86, len: 1.32, half: 0.17, at: [0.2, 0.41, 0.62, 0.83, 1.04] };
  const blade = (thick) => {
    const s = new Solid(), N = 72, h = thick / 2, b = 0.014, { y0, len, half } = BLADE;
    const right = (t) => Math.min(half, half - 0.02 + (len - t) * 1.5 - 0.09), left = (t) => Math.max(-half, -half - 0.0 - Math.min(0, (len - t) * 1.1 - 0.12));
    for (let k = 0; k < N; k++) {
      const row = (t, dy) => { // one slice across the blade
        const y = y0 - t, x1 = right(t), x0 = Math.min(left(t), x1 - 0.02), v = [];
        for (const z of [1, -1]) { v.push(s.vert([x0 + b, y, h * z], [0, 0, z], 0, 1), s.vert([x1 - b, y, h * z], [0, 0, z], x1 - b, 1)); }
        v.push(s.vert([x1, y, h - b], [1, 0, 0], x1, 1), s.vert([x1, y, b - h], [1, 0, 0], x1, 1), s.vert([x0, y, h - b], [-1, 0, 0], 0, 1), s.vert([x0, y, b - h], [-1, 0, 0], 0, 1));
        return v;
      };
      const a = row(k / N * len), c = row((k + 1) / N * len);
      const q = (i, j) => s.quad(c[i], c[j], a[j], a[i]);
      q(0, 1); q(3, 2); q(1, 4); q(4, 5); q(5, 3); q(7, 6); q(6, 0); q(2, 7);
    }
    return s;
  };
  const bows = {
    round: () => { const o = []; const c = [0, -0.28]; for (let i = 0; i <= 44; i++) { const a = -Math.PI / 2 + 0.42 + i / 44 * (TAU - 0.84); o.push([c[0] + Math.cos(a) * 0.45, c[1] + Math.sin(a) * 0.45]); } return o; },
    clover: () => { const o = []; for (let i = 0; i <= 66; i++) { const a = -Math.PI / 2 + 0.36 + i / 66 * (TAU - 0.72); const r = 0.41 + 0.075 * Math.cos(3 * (a - Math.PI / 2)); o.push([Math.cos(a) * r * 1.08, -0.29 + Math.sin(a) * r]); } return o; },
    oval: () => { const o = []; for (let i = 0; i <= 50; i++) { const a = -Math.PI / 2 + 0.34 + i / 50 * (TAU - 0.68); const c = Math.cos(a), s = Math.sin(a), p = 0.72; o.push([Math.sign(c) * Math.abs(c) ** p * 0.56, -0.25 + Math.sign(s) * Math.abs(s) ** p * 0.36]); } return o; },
    square: () => { const o = []; for (let i = 0; i <= 50; i++) { const a = -Math.PI / 2 + 0.34 + i / 50 * (TAU - 0.68); const c = Math.cos(a), s = Math.sin(a), p = 0.42; o.push([Math.sign(c) * Math.abs(c) ** p * 0.42, -0.27 + Math.sign(s) * Math.abs(s) ** p * 0.4]); } return o; },
    hex: () => { const o = []; for (let i = 0; i < 6; i++) { const a0 = i / 6 * TAU, a1 = (i + 1) / 6 * TAU; for (let k = 0; k < 6; k++) { const t = 0.08 + k / 5 * 0.84; const x = (Math.cos(a0) * (1 - t) + Math.cos(a1) * t) * 0.5, y = -0.27 + (Math.sin(a0) * (1 - t) + Math.sin(a1) * t) * 0.47; o.push([x, y]); } } const cut = o.findIndex((p) => p[1] < -0.64 && p[0] > 0.12); return [...o.slice(cut), ...o.slice(0, cut)].filter((p) => !(p[1] < -0.64 && Math.abs(p[0]) < 0.12)); },
  };
  const key = (shape, { thick = 0.1, bladeThick = 0.082, hole = 0.115, slot = false } = {}) => {
    let o = bows[shape]();
    const neck = [[-0.13, -0.72], [-0.13, -0.79], [-0.215, -0.79], [-0.215, -0.875], [0.215, -0.875], [0.215, -0.79], [0.13, -0.79], [0.13, -0.72]];
    o = o.filter((p) => p[1] > -0.72 || Math.abs(p[0]) > 0.16);
    let k = 0, best = -1; o.forEach((p, i) => { const d = p[0] > 0 ? -p[1] : -9; if (d > best) { best = d; k = i; } });
    o = [...o.slice(k), ...o.slice(0, k)]; // begin to the right of the neck
    const loop = [...o, ...neck];
    const h = slot ? roundRect(0.44, 0.15, 0.07).map((p) => [p[0], p[1]]).reverse() : circle(0, 0, hole, 26, true);
    const s = extrude(loop, [h], thick, 0.022, 0);
    return s.add(blade(bladeThick), T(0, 0, 0), 1);
  };
  const grow = (loop, by) => { const en = edgeNormals(loop); return loop.map((p, i) => [p[0] + en[i].m[0] * by / en[i].c, p[1] + en[i].m[1] * by / en[i].c]); };
  // the whole key as one flat outline, for the painted place on the board
  const keyShape = (shape, by) => { let o = bows[shape]().filter((p) => p[1] > -0.7 || Math.abs(p[0]) > 0.16); let k = 0, best = -9; o.forEach((p, i) => { if (p[0] > 0 && -p[1] > best) { best = -p[1]; k = i; } }); o = [...o.slice(k), ...o.slice(0, k)]; return grow([...o, [-0.17, -0.76], [-0.17, -2.06], [-0.06, -2.16], [0.06, -2.16], [0.17, -2.06], [0.17, -0.76]], by); };
  const oldKey = () => { // the kind that opens a cupboard
    const s = new Solid(), ring = Array.from({ length: 36 }, (_, i) => { const a = i / 36 * TAU; return [Math.sin(a) * 0.33, -0.24 + Math.cos(a) * 0.36, 0]; });
    s.add(tube(ring, 0.075, 10, true), T(0, 0, 0), 0);
    s.add(lathe([[0.0001, -1.98], [0.06, -1.98], [0.08, -1.94], [0.08, -0.98], [0.13, -0.95], [0.13, -0.88], [0.09, -0.85], [0.09, -0.74], [0.15, -0.7], [0.15, -0.62], [0.06, -0.56], [0.0001, -0.55]], 18), T(0, 0, 0), 0);
    s.add(extrude([[0.04, -1.86], [0.42, -1.86], [0.42, -1.72], [0.3, -1.72], [0.3, -1.64], [0.42, -1.64], [0.42, -1.44], [0.26, -1.44], [0.26, -1.36], [0.04, -1.36]], [], 0.1, 0.015), T(0, 0, 0), 0);
    return s;
  };
  // How deep a tooth is cut at distance t along the blade; the same sum runs in the shader.
  const cutDepth = (bits, t) => { let d = 0; for (let i = 0; i < 5; i++) d = Math.max(d, bits[i] - 1.35 * Math.max(0, Math.abs(t - BLADE.at[i]) - 0.035)); return Math.max(0, d); };

  /* ---------- shaders ---------- */
  const HEAD = '#version 300 es\nprecision highp float;precision highp int;precision highp sampler2DShadow;\n';
  const VERT = HEAD + `
layout(location=0) in vec3 aPos;layout(location=1) in vec3 aNor;layout(location=2) in vec3 aAux;
layout(location=3) in vec4 r0;layout(location=4) in vec4 r1;layout(location=5) in vec4 r2;
layout(location=6) in vec4 aColA;layout(location=7) in vec4 aColB;layout(location=8) in vec4 aMisc;layout(location=9) in vec4 aBits;layout(location=10) in vec4 aBits2;
uniform mat4 uVP,uLight;
out vec3 vN,vW,vL;out vec4 vCol,vMisc,vS;out vec2 vPart;flat out vec3 vC;
float deep(float t){float d=0.;for(int i=0;i<5;i++){float b=i<4?aBits[i]:aBits2.x;d=max(d,b-1.35*max(0.,abs(t-(.2+.21*float(i)))-.035));}
  return d*smoothstep(aMisc.z-.012,aMisc.z+.012,t);}
void main(){
  vec3 p=aPos,n=aNor;
  if(aAux.x>0.){float t=${BLADE.y0.toFixed(3)}-p.y,e=.004;
    p.x=min(aAux.x,.17-deep(t)-(abs(n.z)>.5?.014:0.));
    if(n.x>.5)n=normalize(vec3(1.,(min(aAux.x,.17-deep(t+e))-min(aAux.x,.17-deep(t-e)))/(2.*e),0.));}
  vec4 q=vec4(p,1.);vW=vec3(dot(r0,q),dot(r1,q),dot(r2,q));
  vN=vec3(dot(r0.xyz,n),dot(r1.xyz,n),dot(r2.xyz,n));vL=p;vC=vec3(r0.w,r1.w,r2.w);
  vCol=mix(aColA,aColB,aAux.y);vMisc=vec4(mix(aMisc.x,aMisc.y,aAux.y),aBits2.y,aBits2.z,aMisc.w);vPart=vec2(aAux.y,aAux.z);
  vS=uLight*vec4(vW,1.);gl_Position=uVP*vec4(vW,1.);
}`;
  const FRAG = HEAD + `
in vec3 vN,vW,vL;in vec4 vCol,vMisc,vS;in vec2 vPart;flat in vec3 vC;out vec4 o;
uniform vec3 uEye,uSun,uSunCol,uLamp,uLampCol,uSpark,uSparkCol;uniform float uTime,uMode;uniform sampler2DShadow uShadow;uniform sampler2D uTex;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float band(float x,float a,float b,float s){return smoothstep(a-s,a+s,x)*(1.-smoothstep(b-s,b+s,x));}
/* what the metal sees: a bright street in front of the kiosk, awning above, pink wall behind */
vec3 street(vec3 d,float r){
  float s=.02+r*.55;
  vec3 back=mix(vec3(.34,.2,.23),vec3(.62,.42,.45),smoothstep(-.4,.7,d.y))*(.75+.25*sin(d.x*5.+1.));
  float el=d.y;
  vec3 sky=mix(vec3(1.0,.98,.95),vec3(.62,.8,1.05),smoothstep(0.,.8,el))*1.9;
  vec3 c=mix(vec3(.46,.38,.34),vec3(.1,.075,.1),band(el,-.2,.09,s));
  c=mix(c,sky,smoothstep(.1-s,.1+s,el+.06*sin(d.x*9.)*(1.-r)));
  float az=d.x/max(.15,abs(d.z));
  c=mix(c,vec3(.13,.1,.13),band(az,-.92,-.62,s*1.2)*(1.-smoothstep(.55,.8,el))*.85);
  c=mix(c,vec3(.16,.12,.14),band(az,.55,.7,s*1.2)*(1.-smoothstep(.5,.75,el))*.85);
  c=mix(c,vec3(.9,.42,.44)*.6,smoothstep(.62-s,.72+s,el));
  c+=vec3(3.2,3.05,2.8)*band(el,.44,.56,s*.6)*band(az,-1.5,1.7,s)*(1.-r*.6);
  c=mix(back,c,smoothstep(-.35-s,.12+s,d.z));
  c+=vec3(1.5,1.42,1.36)*band(d.x,.5,.72,s)*band(d.y,-.25,.6,s)*(1.-r*.5);
  c=mix(c,vec3(.6,.5,.46)*.55,smoothstep(.3-s,.75+s,-el));
  return c;}
/* what it sees in orbit: black, the blue Earth below, and the sun */
vec3 orbit(vec3 d,float r){
  float day=smoothstep(-.12,.25,uSun.y);
  vec3 e=mix(vec3(.006,.01,.022),mix(vec3(.75,.4,.2),vec3(.26,.4,.6),smoothstep(.0,.45,uSun.y))*.75,day);
  return e*smoothstep(.15+r*.6,-.35-r*.5,d.y)+vec3(.004,.006,.012);}
vec3 env(vec3 d,float r){return uMode<.5?street(d,r):orbit(d,r);}
float shade(vec3 n){vec3 p=vS.xyz/vS.w*.5+.5;if(any(lessThan(p,vec3(0)))||any(greaterThan(p,vec3(1))))return 1.;
  float a=h21(gl_FragCoord.xy)*6.283,s=0.;vec2 px=1.6/vec2(textureSize(uShadow,0));mat2 m=mat2(cos(a),sin(a),-sin(a),cos(a));
  const vec2 k[12]=vec2[12](vec2(-.33,-.93),vec2(.79,-.61),vec2(-.94,-.25),vec2(.18,-.35),vec2(.96,.12),vec2(-.4,.12),vec2(.41,.35),vec2(-.82,.56),vec2(.06,.72),vec2(.66,.75),vec2(-.2,.97),vec2(-.05,-.05));
  float bias=.0012+.002*(1.-max(0.,dot(n,uSun)));
  for(int i=0;i<12;i++)s+=texture(uShadow,vec3(p.xy+m*k[i]*px*1.7,p.z-bias));return s/12.;}
float ggx(float nh,float r){float a=r*r;a*=a;float d=nh*nh*(a-1.)+1.;return a/(3.1416*d*d);}
void main(){
  vec3 N=normalize(vN),V=normalize(uEye-vW);vec3 base=vCol.rgb;float metal=vCol.a,rough=vMisc.x,ao=1.;int pat=int(vMisc.w+.5);vec3 glow=base*vMisc.z;
  vec3 X=normalize(dFdx(vW)),U=vec3(0);
  if(pat==1){ /* a key: turning marks on the head, a milled groove in the blade */
    float wear=vn(vL.xy*9.);rough=clamp(rough+(wear-.5)*.16,.06,1.);
    vec3 g=vec3(0);float f=step(.5,abs(normalize(cross(dFdx(vL),dFdy(vL))).z)),px=fwidth(vL.x)+fwidth(vL.y),fine=clamp(.022/px,0.,1.);
    if(vPart.x<.5){vec2 c=vL.xy-vec2(0.,-.3);float d=length(c),k=abs(d-.33);float e=smoothstep(.026,.006,k)*smoothstep(.0,.006,k)*sign(d-.33);g.xy=f*(c*.55+normalize(c+1e-5)*e*.7*fine);ao*=1.-.3*f*fine*smoothstep(.03,.0,k);}
    else{float x=vL.x+.045;float e=smoothstep(.034,.02,abs(x))*smoothstep(.004,.018,abs(x))*sign(x);float x2=vL.x+.12;e+=smoothstep(.02,.012,abs(x2))*sign(x2)*.6;g.x=f*(vL.x*1.1+e*.9*fine);g.y=f*(vL.y+1.5)*.18;ao*=1.-.45*f*mix(.5,1.,fine)*smoothstep(.034,.01,abs(x));}
    /* the groove leans the surface; carry it to world space with the screen-space frame */
    vec3 dx=dFdx(vW),dy=dFdy(vW);vec3 lx=dFdx(vL),ly=dFdy(vL);float det=lx.x*ly.y-lx.y*ly.x;
    if(abs(det)>1e-9){vec3 Tx=normalize((dx*ly.y-dy*lx.y)/det+1e-6),Ty=normalize((dy*lx.x-dx*ly.x)/det+1e-6);N=normalize(N+Tx*g.x+Ty*g.y);}
  } else if(pat==2){ /* pegboard */
    vec2 q=vW.xy/.475+.5;vec2 c=(fract(q)-.5)*.475;float d=length(c),aa=fwidth(vW.x)*1.2;
    float hole=1.-smoothstep(.066-aa,.066+aa,d);float rim=smoothstep(.1+aa,.066,d)*(1.-hole);
    base*=.95+.07*vn(vW.xy*1.3)+.03*vn(vW.xy*22.);
    base=mix(base,base*(c.y<0.?1.28:.72),rim*.8);base=mix(base,base*.1,hole);rough=mix(rough,.95,hole);
    ao=mix(.42,1.,smoothstep(0.,1.6,vW.y))*mix(.62,1.,smoothstep(9.8,7.6,vW.y));
  } else if(pat==3){ /* the counter: pale terrazzo laminate */
    vec2 q=vW.xz*2.1;float s=0.;vec3 cc=base;
    for(int k=0;k<2;k++){vec2 qq=q*(1.+float(k)*1.3)+float(k)*7.3;vec2 id=floor(qq);
      for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){vec2 c=id+vec2(i,j);vec2 pp=c+vec2(h21(c),h21(c+9.1))*.9;vec2 dd=qq-pp;float an=h21(c+3.3)*6.28;dd=mat2(cos(an),sin(an),-sin(an),cos(an))*dd;float rr=.1+.13*h21(c+5.5);
        float m=max(abs(dd.x)*(1.+.8*h21(c+2.2)),abs(dd.y)+abs(dd.x)*.5);float w=smoothstep(rr,rr-.03,m);float t=h21(c+8.8);
        vec3 col=t<.3?vec3(.62,.1,.13):t<.55?vec3(.75,.33,.36):t<.75?vec3(.05,.19,.22):vec3(.55,.36,.16);cc=mix(cc,col,w*.85);}}
    base=cc;ao=mix(.35,1.,smoothstep(0.,1.5,vW.z));
  } else if(pat==4){ /* hammered enamel */
    vec3 q=vW*7.;float e=.05;vec2 uv=abs(N.z)>.6?q.xy:abs(N.y)>.6?q.xz:q.zy;
    float a=vn(uv*1.4);vec2 gr=vec2(vn(uv*1.4+vec2(e,0))-a,vn(uv*1.4+vec2(0,e))-a)/e;
    vec3 tt=normalize(cross(N,abs(N.y)<.9?vec3(0,1,0):vec3(1,0,0)));N=normalize(N+(tt*gr.x+cross(N,tt)*gr.y)*.05);
  } else if(pat==5){ /* turned or brushed steel */
    float l=vn(vec2(length(vL.xz)*90.,1.));rough=clamp(rough+l*.12,.05,1.);base*=.9+.12*l;
  } else if(pat==6){ /* printed paper or enamel sign: colour from the texture */
    base=texture(uTex,vCol.xy+vec2(vPart.y,vPart.x)*vec2(vCol.z,vCol.a)).rgb;metal=0.;glow=vec3(0);
  } else if(pat==7){ /* quilted white cloth: suits and blankets in orbit */
    vec2 uv=abs(N.z)>.6?vL.xy:abs(N.y)>.6?vL.xz:vL.zy;float a=vn(uv*7.);float e=.04;
    vec2 gr=vec2(vn(uv*7.+vec2(e,0))-a,vn(uv*7.+vec2(0,e))-a)/e;vec3 tt=normalize(cross(N,abs(N.y)<.9?vec3(0,1,0):vec3(1,0,0)));N=normalize(N+(tt*gr.x+cross(N,tt)*gr.y)*.16);ao*=.8+.25*a;
  } else if(pat==8){ /* sun panels */
    vec2 q=vL.xy*vec2(3.2,3.2);vec2 f=abs(fract(q)-.5);float l=smoothstep(.44,.48,max(f.x,f.y));base=mix(base,vec3(.5,.42,.3),l);metal=mix(metal,.3,l);
  }
  vec3 turned=vec3(0);
  if(pat==9){ /* a turned disc: light runs across it in two bright fans */
    vec3 rad=normalize(vW-vC-N*dot(vW-vC,N)),tg=cross(N,rad);float r=length(vL.xy);
    for(int i=0;i<2;i++){vec3 h=normalize((i==0?uSun:normalize(vec3(.7,.35,.6)))+V);float k=dot(tg,h);turned+=vec3(1.,.97,.92)*(pow(max(0.,1.-k*k),90.)*1.5+pow(max(0.,1.-k*k),14.)*.4)*(.75+.35*vn(vec2(r*70.,2.)));}
    base*=.7+.12*vn(vec2(r*60.,5.));rough=.34;
  }
  float nv=max(dot(N,V),.02);vec3 F0=mix(vec3(.045),base,metal),R=reflect(-V,N);
  vec3 F=F0+(max(vec3(1.-rough),F0)-F0)*pow(1.-nv,5.);
  float sh=shade(N);
  vec3 col=env(R,rough)*F*mix(1.,.55+.45*sh,.6)*ao;
  vec3 df=base*(1.-metal)*(1.-F*.5);
  if(uMode<.5)col+=df*env(N,1.)*.62*ao; else col+=df*env(N,1.)*.9;
  vec3 L=uSun,H=normalize(L+V);float nl=max(dot(N,L),0.);float up=uMode<.5?1.:smoothstep(-.14,.02,uSun.y);
  col+=(df*.95+F*ggx(max(dot(N,H),0.),max(rough,.12))*.16)*nl*sh*uSunCol*up*mix(1.,ao,.5);
  for(int i=0;i<2;i++){vec3 q=(i==0?uLamp:uSpark)-vW;float d2=dot(q,q);vec3 l=q/sqrt(d2);vec3 c=(i==0?uLampCol:uSparkCol)/(1.+d2);vec3 h=normalize(l+V);
    col+=(df+F*ggx(max(dot(N,h),0.),max(rough,.2))*.2)*max(dot(N,l),0.)*c;}
  col+=glow+turned*base*(.35+.65*sh);
  o=vec4(col,1.);
}`;
  const SHADOWF = HEAD + 'in vec4 vS;out vec4 o;void main(){o=vec4(1);}';
  const TRI = HEAD + 'out vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,1.,1.);}';
  const BLUR = HEAD + 'in vec2 uv;out vec4 o;uniform sampler2D uA;uniform vec2 uD;uniform float uT;void main(){vec4 s=vec4(0);float w=0.;for(int i=-6;i<=6;i++){float k=exp(-float(i*i)/14.);vec3 c=texture(uA,uv+uD*float(i)).rgb;c=min(c,vec3(12.));if(uT>0.)c*=smoothstep(uT,uT+1.2,max(c.r,max(c.g,c.b)));s.rgb+=c*k;w+=k;}o=vec4(s.rgb/w,1.);}';
  const FINISH = HEAD + `
in vec2 uv;out vec4 o;uniform sampler2D uA,uB,uZ;uniform vec2 uPx;uniform float uNear,uFar,uFocus,uLens,uVig,uGlow,uExp;
float dist(vec2 p){float z=texture(uZ,p).r*2.-1.;return 2.*uNear*uFar/(uFar+uNear-z*(uFar-uNear));}
float coc(float d){return clamp(abs(1.-uFocus/d)*uLens,0.,9.);}
void main(){
  float d0=dist(uv),c0=coc(d0);vec3 s=texture(uA,uv).rgb;float w=1.;s=min(s,vec3(8.));
  float R=max(c0,2.5);
  float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  if(uLens>0.)for(int i=0;i<40;i++){float r=sqrt((float(i)+j)/40.)*R,a=float(i)*2.39996+j*6.2832;vec2 q=uv+vec2(cos(a),sin(a))*r*uPx;float d=dist(q),c=coc(d);if(d>d0)c=min(c,c0);float k=smoothstep(r-1.,r+.5,c);s+=min(texture(uA,q).rgb,vec3(8.))*k;w+=k;}
  vec3 c=s/w+texture(uB,uv).rgb*uGlow;
  c*=uExp*(1.-uVig*dot(uv-.5,uv-.5));
  c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);
  c=pow(clamp(c,0.,1.),vec3(1./2.2));
  o=vec4(c+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.,1.);
}`;
  const SPARKV = HEAD + `
layout(location=0) in vec4 a;layout(location=1) in vec4 b;uniform mat4 uVP;uniform vec2 uRes;out vec2 q;out float heat;
void main(){vec2 c=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;vec4 p=uVP*vec4(a.xyz,1.),t=uVP*vec4(a.xyz-b.xyz*.022,1.);
  vec2 d=(p.xy/p.w-t.xy/t.w)*uRes;float l=length(d);d=l>.01?d/l:vec2(1,0);vec2 n=vec2(-d.y,d.x);float w=max(1.1,a.w*uRes.y/p.w);
  vec4 e=c.x>0.?p:t;e.xy+=(n*c.y*w+d*c.x*w)/uRes*e.w;q=c;heat=b.w;gl_Position=e;}`;
  const SPARKF = HEAD + 'in vec2 q;in float heat;out vec4 o;void main(){float k=smoothstep(1.,.1,abs(q.y))*smoothstep(-1.,1.,q.x);vec3 c=mix(vec3(1.,.16,.02),mix(vec3(1.,.55,.12),vec3(1.,.93,.75),smoothstep(.55,1.,heat)),smoothstep(0.,.55,heat));o=vec4(c*k*heat*9.,k*heat);}';

  /* ---------- one picture ---------- */
  function forge(canvas, { mode = 0, shadow = 2048, sky = null, samples = 4 } = {}) {
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) return null;
    const hdr = !!gl.getExtension('EXT_color_buffer_float');
    const make = (vs, fs) => {
      const p = gl.createProgram();
      for (const [t, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); p['s' + t] = s; }
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('shader: ' + (gl.getProgramInfoLog(p) || '') + (gl.getShaderInfoLog(p['s' + gl.VERTEX_SHADER]) || '') + (gl.getShaderInfoLog(p['s' + gl.FRAGMENT_SHADER]) || ''));
      const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); }
      return { p, u };
    };
    const main = make(VERT, FRAG), cast = make(VERT, SHADOWF), blur = make(TRI, BLUR), finish = make(TRI, FINISH), spark = make(SPARKV, SPARKF), back = sky ? make(TRI, HEAD + sky) : null;
    const tex = (w, h, int, fmt, type, filter) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, int, w, h); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, filter); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); return t; };
    // shadow map
    const sm = tex(shadow, shadow, gl.DEPTH_COMPONENT24, 0, 0, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
    const sfb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, sfb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, sm, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
    const plain = tex(4, 4, gl.RGBA8, 0, 0, gl.LINEAR); let print = plain;
    let W = 0, H = 0, t = null;
    const size = (w, h) => {
      if (w === W && h === H) return; W = canvas.width = w; H = canvas.height = h;
      if (t) { for (const k of ['col', 'dep', 'b1', 'b2']) gl.deleteTexture(t[k]); for (const k of ['rc', 'rd']) gl.deleteRenderbuffer(t[k]); for (const k of ['ms', 'rs', 'f1', 'f2']) gl.deleteFramebuffer(t[k]); }
      const F = hdr ? gl.RGBA16F : gl.RGBA8, n = Math.min(samples, gl.getParameter(gl.MAX_SAMPLES)), q = [Math.max(1, w >> 2), Math.max(1, h >> 2)];
      const fb = (c) => { const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); if (c) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, c, 0); return f; };
      const rb = (f) => { const r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, f, w, h); return r; };
      t = { q, col: tex(w, h, F, 0, 0, gl.LINEAR), dep: tex(w, h, gl.DEPTH_COMPONENT24, 0, 0, gl.NEAREST), b1: tex(...q, F, 0, 0, gl.LINEAR), b2: tex(...q, F, 0, 0, gl.LINEAR) };
      t.ms = fb(); t.rc = rb(F); t.rd = rb(gl.DEPTH_COMPONENT24);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, t.rc); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, t.rd);
      t.rs = fb(t.col); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, t.dep, 0);
      t.f1 = fb(t.b1); t.f2 = fb(t.b2);
    };
    // batches: one solid, many copies
    const STRIDE = 32, batches = [];
    const batch = (solid, max) => {
      // make every triangle face the way its corners say it does
      const V = solid.v, I = solid.i;
      for (let k = 0; k < I.length; k += 3) { const [p, q, r] = [I[k], I[k + 1], I[k + 2]].map((x) => V.slice(x * 9, x * 9 + 6)); const g = cross(sub(q, p), sub(r, p)); if (g[0] * (p[3] + q[3] + r[3]) + g[1] * (p[4] + q[4] + r[4]) + g[2] * (p[5] + q[5] + r[5]) < 0) [I[k + 1], I[k + 2]] = [I[k + 2], I[k + 1]]; }
      const vao = gl.createVertexArray(), data = new Float32Array(max * STRIDE); gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(solid.v), gl.STATIC_DRAW);
      [0, 1, 2].forEach((i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 36, i * 12); });
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(solid.i), gl.STATIC_DRAW);
      const ib = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, ib); gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
      for (let i = 0; i < 8; i++) { gl.enableVertexAttribArray(3 + i); gl.vertexAttribPointer(3 + i, 4, gl.FLOAT, false, STRIDE * 4, i * 16); gl.vertexAttribDivisor(3 + i, 1); }
      gl.bindVertexArray(null);
      const b = { vao, ib, data, n: 0, count: solid.i.length, dirty: true, shadow: true, show: true,
        // look: { a:[r,g,b], am, ar, b, bm, br, cutX, pattern, bits, glow }
        set(i, m, look) { const d = data, o = i * STRIDE; for (let k = 0; k < 12; k++) d[o + k] = m[k]; if (look) { const L = look, bb = L.b || L.a; d.set([L.a[0], L.a[1], L.a[2], L.am || 0, bb[0], bb[1], bb[2], L.bm ?? (L.am || 0), L.ar ?? 0.4, L.br ?? L.ar ?? 0.4, L.cutX ?? -1, L.pattern || 0, ...(L.bits || [0, 0, 0, 0, 0]).slice(0, 5), 0, L.glow || 0, 0], o + 12); } b.n = Math.max(b.n, i + 1); b.dirty = true; },
        cut(i, x) { data[i * STRIDE + 22] = x; b.dirty = true; },
      };
      batches.push(b); return b;
    };
    // sparks
    const SMAX = 900, sd = new Float32Array(SMAX * 8), svao = gl.createVertexArray(), sbuf = gl.createBuffer();
    gl.bindVertexArray(svao); gl.bindBuffer(gl.ARRAY_BUFFER, sbuf); gl.bufferData(gl.ARRAY_BUFFER, sd.byteLength, gl.DYNAMIC_DRAW);
    [0, 1].forEach((i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, i * 16); gl.vertexAttribDivisor(i, 1); }); gl.bindVertexArray(null);
    const empty = gl.createVertexArray();

    const draw = (s) => { // s: { cam:{eye,to,fov}, sun, sunCol, lamp, lampCol, spark, sparkCol, box:{at,w,h}, lens, focus, vig, sparks, time }
      const b = basis(s.cam.eye, s.cam.to), near = s.near || 1, far = s.far || 90, asp = W / H, vp = mm(persp(s.cam.fov, asp, near, far), viewOf(b));
      const c = s.box.at, sb = basis([0, 1, 2].map((e) => c[e] + s.sun[e] * 30), c), lvp = mm(ortho(s.box.w, s.box.h, 4, 60), viewOf(sb));
      for (const q of batches) if (q.dirty) { gl.bindBuffer(gl.ARRAY_BUFFER, q.ib); gl.bufferSubData(gl.ARRAY_BUFFER, 0, q.data, 0, q.n * STRIDE); q.dirty = false; }
      const go = (pr, sh) => { for (const q of batches) if (q.n && q.show && (!sh || q.shadow)) { gl.bindVertexArray(q.vao); gl.drawElementsInstanced(gl.TRIANGLES, q.count, gl.UNSIGNED_INT, 0, q.n); } };
      gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.depthMask(true);
      gl.bindFramebuffer(gl.FRAMEBUFFER, sfb); gl.viewport(0, 0, shadow, shadow); gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.useProgram(cast.p); gl.uniformMatrix4fv(cast.u.uVP, false, lvp); if (cast.u.uLight) gl.uniformMatrix4fv(cast.u.uLight, false, lvp);
      gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 2); go(cast, true); gl.disable(gl.POLYGON_OFFSET_FILL);
      gl.bindFramebuffer(gl.FRAMEBUFFER, t.ms); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      if (back) {
        gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.useProgram(back.p); const u = back.u, k = Math.tan(s.cam.fov / 2);
        if (u.uR) gl.uniform3fv(u.uR, b.r.map((v) => v * k * asp)); if (u.uU) gl.uniform3fv(u.uU, b.u.map((v) => v * k)); if (u.uF) gl.uniform3fv(u.uF, b.f); if (u.uSun) gl.uniform3fv(u.uSun, s.skySun || s.sun); if (u.uTime) gl.uniform1f(u.uTime, s.time || 0); if (u.uRes) gl.uniform2f(u.uRes, W, H);
        gl.bindVertexArray(empty); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.DEPTH_TEST); gl.depthMask(true);
      }
      gl.useProgram(main.p); const u = main.u, v3 = (n, v) => u[n] && gl.uniform3fv(u[n], v);
      gl.uniformMatrix4fv(u.uVP, false, vp); gl.uniformMatrix4fv(u.uLight, false, lvp); v3('uEye', s.cam.eye); v3('uSun', s.sun); v3('uSunCol', s.sunCol);
      v3('uLamp', s.lamp || [0, -99, 0]); v3('uLampCol', s.lampCol || [0, 0, 0]); v3('uSpark', s.spark || [0, -99, 0]); v3('uSparkCol', s.sparkCol || [0, 0, 0]);
      if (u.uTime) gl.uniform1f(u.uTime, s.time || 0); gl.uniform1f(u.uMode, mode);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, sm); gl.uniform1i(u.uShadow, 0); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, print); gl.uniform1i(u.uTex, 1);
      go(main, false);
      if (s.sparks && s.sparks.length) {
        let n = 0; for (const p of s.sparks) { if (n >= SMAX) break; sd.set([p.x, p.y, p.z, p.s, p.vx, p.vy, p.vz, p.h], n++ * 8); }
        gl.useProgram(spark.p); gl.uniformMatrix4fv(spark.u.uVP, false, vp); gl.uniform2f(spark.u.uRes, W, H); gl.bindBuffer(gl.ARRAY_BUFFER, sbuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, sd, 0, n * 8);
        gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false); gl.disable(gl.CULL_FACE); gl.bindVertexArray(svao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); gl.disable(gl.BLEND); gl.depthMask(true);
      }
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, t.ms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, t.rs);
      gl.blitFramebuffer(0, 0, W, H, 0, 0, W, H, gl.COLOR_BUFFER_BIT, gl.NEAREST); gl.blitFramebuffer(0, 0, W, H, 0, 0, W, H, gl.DEPTH_BUFFER_BIT, gl.NEAREST);
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.bindVertexArray(empty); gl.activeTexture(gl.TEXTURE0);
      gl.useProgram(blur.p); gl.uniform1i(blur.u.uA, 0); gl.viewport(0, 0, ...t.q);
      gl.bindFramebuffer(gl.FRAMEBUFFER, t.f1); gl.bindTexture(gl.TEXTURE_2D, t.col); gl.uniform1f(blur.u.uT, s.bloomFrom || 1.5); gl.uniform2f(blur.u.uD, 1 / t.q[0], 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindFramebuffer(gl.FRAMEBUFFER, t.f2); gl.bindTexture(gl.TEXTURE_2D, t.b1); gl.uniform1f(blur.u.uT, 0); gl.uniform2f(blur.u.uD, 0, 1 / t.q[1]); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.useProgram(finish.p); const f = finish.u;
      [t.col, t.b2, t.dep].forEach((x, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); }); gl.uniform1i(f.uA, 0); gl.uniform1i(f.uB, 1); gl.uniform1i(f.uZ, 2);
      gl.uniform2f(f.uPx, 1 / W, 1 / H); gl.uniform1f(f.uNear, near); gl.uniform1f(f.uFar, far); gl.uniform1f(f.uFocus, s.focus || 16); gl.uniform1f(f.uLens, (s.lens || 0) * H / 420); gl.uniform1f(f.uVig, s.vig || 0); gl.uniform1f(f.uGlow, s.glow ?? 0.35); gl.uniform1f(f.uExp, s.exp || 1);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const picture = (cv) => { print = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, print); gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE, cv); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); };
    // from a point on the canvas (0..1, y down) to a ray
    const ray = (cam, x, y) => { const b = basis(cam.eye, cam.to), k = Math.tan(cam.fov / 2), a = (x * 2 - 1) * k * W / H, c = (1 - y * 2) * k; return { o: cam.eye, d: norm([0, 1, 2].map((e) => b.f[e] + b.r[e] * a + b.u[e] * c)) }; };
    return { gl, size, batch, draw, picture, ray, lost: () => gl.isContextLost() };
  }

  window.Forge = { forge, lin, T, S, RX, RY, RZ, mul, at, norm, Solid, extrude, circle, roundRect, box, lathe, cyl, tube, spline, gear, plate, key, keyShape, oldKey, cutDepth, BLADE };
})();
