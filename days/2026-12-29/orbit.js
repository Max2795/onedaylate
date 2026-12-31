/* orbit.js: the space station's spare pump and two astronauts with half an hour to wait. The scroll brings the sun up. */
(() => {
  'use strict';
  const F = window.Forge, stay = document.querySelector('.peep__stay'), canvas = document.getElementById('orbit-gl'); if (!F || !stay || !canvas) return;
  const { lin, T, S, RX, RY, RZ, mul } = F, still = matchMedia('(prefers-reduced-motion: reduce)').matches, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = (t) => { t = clamp(t); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
  const SKY = `in vec2 uv;out vec4 o;uniform vec3 uR,uU,uF,uSun;uniform float uTime;
float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n3(p);p=p*2.03+7.1;a*=.5;}return s;}
void main(){
  vec3 d=normalize(uF+uR*(uv.x*2.-1.)+uU*(uv.y*2.-1.)),q=vec3(0,1.0627,0);float b=dot(q,d),c=dot(q,q)-1.,k=b*b-c;vec3 col=vec3(0);float sd=max(dot(d,uSun),0.);
  float up=smoothstep(-.42,-.27,uSun.y);
  if(k>0.&&b<0.){float t=-b-sqrt(k);vec3 n=q+d*t;float a=uTime*.0016;vec3 p=vec3(n.x,n.y*cos(a)-n.z*sin(a),n.y*sin(a)+n.z*cos(a));
    vec3 E=normalize(uSun+vec3(0.,.62*smoothstep(-.46,-.27,uSun.y),0.));float l=dot(n,E),lit=smoothstep(-.1,.3,l);
    float w=fbm(p*7.+3.),cl=smoothstep(.5,.78,fbm(p*vec3(26,26,20)+fbm(p*13.)*2.6)),land=smoothstep(.53,.57,w);
    vec3 g=mix(vec3(.012,.055,.13),mix(vec3(.05,.08,.035),vec3(.2,.14,.075),smoothstep(.55,.7,fbm(p*30.))),land);
    vec3 tint=mix(vec3(1.5,.62,.28),vec3(1.25,1.18,1.08),smoothstep(.0,.3,l));
    float relief=fbm(p*vec3(26,26,20)+fbm(p*13.)*2.6+uSun*.12);
    vec3 s=g*tint*1.4+vec3(1.,.6,.3)*pow(max(dot(reflect(d,n),uSun),0.),40.)*(1.-land)*1.4;s=mix(s,tint*(.72+(.62-relief)*1.3),cl*.94);
    float city=pow(max(0.,n3(p*420.)-.35),2.)*smoothstep(.55,.72,fbm(p*22.+9.))*land*5.;
    col=s*lit+vec3(1.,.55,.18)*city*(1.-lit)*(1.-cl*.8)*2.2+vec3(.012,.02,.045)*(1.-lit)*(.4+cl);
    float rim=pow(1.-max(dot(n,-d),0.),3.2);vec3 air=mix(vec3(.9,.38,.14),vec3(.22,.5,1.),smoothstep(-.02,.3,l));col=mix(col,air*(lit*.95+.03),rim*.8);
  }else{float near=max(-b,0.),al=length(q+d*near)-1.;vec3 cp=normalize(q+d*near);float l=dot(cp,uSun),lit=smoothstep(-.2,.16,l);
    float a1=exp(-al/.0042),a2=exp(-al/.012);vec3 low=mix(vec3(1.5,.5,.12),vec3(.75,.85,1.),smoothstep(.02,.3,l));
    col=(low*a1*1.5+vec3(.12,.36,1.)*a2*.9)*lit+vec3(.03,.1,.12)*a1*.5;
    col+=(vec3(1.6,.7,.25)*pow(sd,60.)*a2*2.+vec3(1.,.5,.2)*pow(sd,10.)*a2*.5)*up;
    vec3 g=d*230.;vec3 id=floor(g);float s=h(id);vec3 f=fract(g)-.5;col+=vec3(.9,.95,1.1)*step(.9965,s)*smoothstep(.32,.0,length(f))*(1.-a2)*(1.-.75*up)*1.3;
    float hid=smoothstep(-.002,.004,al);col+=(vec3(60.,52.,42.)*smoothstep(.99965,.99985,sd)+vec3(2.6,1.9,1.2)*pow(sd,900.)+vec3(.5,.3,.18)*pow(sd,60.))*hid*up;}
  o=vec4(col,1.);}`;
  let g, men = [], W = 0, H = 0, raf = 0, on = false, last = 0, t = 0;
  const WHITE = [0.7, 0.7, 0.69], STEEL = [0.55, 0.56, 0.6], GOLD = [1, 0.62, 0.2], YELL = lin(0xffc21f), RED = lin(0xd3131f), DARK = [0.03, 0.03, 0.04];
  const ball = (r, n = 26) => F.lathe(Array.from({ length: 15 }, (_, i) => { const a = -Math.PI / 2 + i / 14 * Math.PI; return [Math.max(0.0001, Math.cos(a) * r), Math.sin(a) * r]; }), n, -1);
  const cloth = { a: WHITE, ar: 0.85, pattern: 7 }, steel = { a: STEEL, am: 1, ar: 0.32 }, white = { a: WHITE, ar: 0.5 };

  // a spacesuit from joints: shoulders, elbows, hands, hips, knees, feet
  const suit = (p) => {
    const w = new F.Solid(), grey = new F.Solid(), red = new F.Solid(), gold = new F.Solid(), I = T(0, 0, 0);
    w.add(F.box(0.92, 1.02, 0.62, 0.22, 0.2), I); w.add(F.box(1.0, 1.36, 0.52, 0.12, 0.09), T(0, 0.1, -0.52)); w.add(F.box(0.84, 0.3, 0.56, 0.12, 0.1), T(0, -0.55, 0));
    w.add(ball(0.43), mul(T(0, 0.86, 0.02), p.head || I)); gold.add(ball(0.375), mul(T(0, 0.86, 0.02), p.head || I, T(0, 0.02, 0.135), S(1)));
    grey.add(F.lathe([[0.3, -0.05], [0.36, -0.05], [0.36, 0.05], [0.3, 0.05]], 28), T(0, 0.5, 0)); grey.add(F.box(0.5, 0.36, 0.2, 0.05, 0.03), T(0, 0.02, 0.36)); w.add(F.box(0.16, 0.12, 0.14, 0.03, 0.02), T(-0.38, 1.12, 0.05)); w.add(F.box(0.16, 0.12, 0.14, 0.03, 0.02), T(0.38, 1.12, 0.05));
    const limb = (pts, r, s) => { const q = F.spline(pts, 7); s.add(F.tube(q, q.map((_, i) => r * (1 + 0.1 * Math.sin(i * 1.9)) * (1 - 0.18 * i / q.length)), 14), I); };
    p.arms.forEach((a) => { limb(a, 0.215, w); const e = a[a.length - 1], b = a[a.length - 2], d = F.norm(e.map((v, i) => v - b[i])); grey.add(ball(0.19, 16), T(...e.map((v, i) => v + d[i] * 0.1))); });
    p.legs.forEach((a) => { limb(a, 0.27, w); const e = a[a.length - 1]; w.add(F.box(0.36, 0.3, 0.62, 0.1, 0.09), mul(T(e[0], e[1] - 0.04, e[2]), p.foot || I, T(0, 0, 0.12))); if (p.stripe) { const m = a[1]; red.add(ball(0.285, 20), mul(T(...a[1].map((v, i) => mix(v, a[0][i], 0.35))), S(1))); } });
    return [[w, cloth], [grey, { a: STEEL, ar: 0.5, am: 0.4 }], [gold, { a: GOLD, am: 1, ar: 0.07 }], ...(p.stripe ? [[red, { a: RED, ar: 0.7 }]] : [])];
  };
  function build() {
    g = F.forge(canvas, { mode: 1, sky: SKY, shadow: innerWidth < 700 ? 1024 : 2048 }); if (!g) return false;
    const one = (s, m, look) => { const b = g.batch(s, 1); b.set(0, m, look); return b; };
    // the truss: long rails, struts and boxes
    const tr = new F.Solid(), L = 26, R1 = (x) => mul(x, RZ(Math.PI / 2));
    for (const y of [-0.95, 0.95]) for (const z of [-0.95, 0.95]) tr.add(F.cyl(0.095, L, 0.02, 12), R1(T(0, y, z)));
    const rod = (a, b, r = 0.055) => tr.add(F.tube([a, b], r, 8), T(0, 0, 0));
    for (let i = -6; i <= 6; i++) { const x = i * 2, s = i % 2 ? 1 : -1; for (const z of [-0.95, 0.95]) { rod([x, -0.95, z], [x, 0.95, z], 0.075); if (i < 6) rod([x, -0.95 * s, z], [x + 2, 0.95 * s, z]); } for (const y of [-0.95, 0.95]) { rod([x, y, -0.95], [x, y, 0.95], 0.075); if (i < 6) rod([x, y, -0.95 * s], [x + 2, y, 0.95 * s]); } }
    one(tr, T(0, 0, 0), { a: [0.7, 0.7, 0.7], am: 0.55, ar: 0.38 });
    [[-7, 0, 0, 1.7, 1.5, 1.5], [4.95, 0.05, -0.1, 1.5, 1.6, 1.6], [9, 0, 0, 1.8, 1.4, 1.5], [-10.6, 0.1, 0, 1.5, 1.7, 1.5]].forEach(([x, y, z, w, h, d], i) => { one(F.box(w, h, d, 0.12, 0.08), T(x, y, z), i % 2 ? { a: GOLD, am: 1, ar: 0.4, pattern: 7 } : cloth); });
    // cooling panels (the white wings) and a sun wing far off
    const fin = new F.Solid(); for (let i = 0; i < 7; i++) fin.add(F.box(2.7, 1.46, 0.08, 0.04, 0.03), mul(T(0, -1.2 - i * 1.5, i % 2 ? 0.1 : 0), RX(i % 2 ? 0.12 : -0.12)));
    for (const x of [-9.2, -6.3, -3.4]) one(fin, mul(T(x, -0.9, -3.4), RX(0.22)), { a: [0.62, 0.62, 0.6], ar: 0.35 });
    for (const [x, y] of [[13.5, 5.2], [17.6, 5.2]]) one(F.box(3.6, 10, 0.06, 0.05, 0.02), mul(T(x, y, -9), RY(-0.5), RX(0.14)), { a: [0.02, 0.045, 0.16], am: 0.2, ar: 0.22, pattern: 8 });
    one(F.cyl(0.14, 12, 0.02, 14), T(15.6, 4.6, -9.1), white);
    // the pump: a blanketed box in a frame, four pipes, yellow rails
    const P = [0.75, 1.5, 1.55];
    one(F.box(3.0, 2.15, 1.5, 0.12, 0.1), T(...P), cloth);
    const fr = new F.Solid(); for (const x of [-1.52, 1.52]) for (const z of [-0.78, 0.78]) fr.add(F.box(0.13, 2.4, 0.13, 0.03, 0.02), T(x, 0, z)); for (const y of [-1.14, 1.14]) { for (const z of [-0.78, 0.78]) fr.add(F.box(3.1, 0.13, 0.13, 0.03, 0.02), T(0, y, z)); for (const x of [-1.52, 1.52]) fr.add(F.box(0.13, 0.13, 1.6, 0.03, 0.02), T(x, y, 0)); } one(fr, T(...P), steel);
    one(F.box(1.15, 0.8, 0.06, 0.06, 0.02), T(P[0] + 0.62, P[1] + 0.42, P[2] + 0.77), { a: [0.62, 0.63, 0.66], am: 0.9, ar: 0.3 }); one(F.cyl(0.36, 0.2, 0.05, 32), mul(T(P[0] + 0.62, P[1] - 0.52, P[2] + 0.8), RX(Math.PI / 2)), steel);
    const rail = new F.Solid(); rail.add(F.tube(F.spline([[-1.2, 1.2, 0.5], [-1.2, 1.46, 0.5], [0, 1.5, 0.5], [1.2, 1.46, 0.5], [1.2, 1.2, 0.5]], 5), 0.055, 10), T(...P)); rail.add(F.tube(F.spline([[-1.6, 0.8, 0.82], [-1.86, 0.8, 0.86], [-1.9, 0, 0.88], [-1.86, -0.8, 0.86], [-1.6, -0.8, 0.82]], 5), 0.055, 10), T(...P)); one(rail, T(0, 0, 0), { a: YELL, ar: 0.35 });
    const pipes = new F.Solid(), cuffs = new F.Solid(), nuts = new F.Solid();
    for (let i = 0; i < 4; i++) { const y = P[1] + 0.72 - i * 0.44, a = [P[0] - 1.0 + (i % 2) * 0.05, y, P[2] + 0.72], q = F.spline([a, [a[0] + 0.02, y, a[2] + 0.36], [a[0] - 0.5 - i * 0.1, y - 0.22, a[2] + 0.62], [a[0] - 1.35 - i * 0.12, y - 1.0, a[2] + 0.3], [a[0] - 1.5 - i * 0.28, -0.55 - i * 0.1, 1.15]], 9); pipes.add(F.tube(q, q.map((_, k) => 0.1 + 0.008 * Math.sin(k * 2.4)), 12), T(0, 0, 0)); cuffs.add(F.cyl(0.165, 0.2, 0.03, 18), mul(T(a[0], a[1], a[2] + 0.2), RX(Math.PI / 2))); nuts.add(F.gear(0.2, 0.17, 12, 0.09, 0.02), T(a[0], a[1], a[2] + 0.09)); }
    one(pipes, T(0, 0, 0), { a: [0.84, 0.84, 0.82], ar: 0.55 }); one(cuffs, T(0, 0, 0), { a: YELL, ar: 0.35 }); one(nuts, T(0, 0, 0), steel);
    // one holds on, the other sits and enjoys the view
    const A = suit({ stripe: true, head: mul(RY(0.75), RX(-0.05)), arms: [[[0.42, 0.34, 0], [0.86, 0.3, 0.2], [1.2, 0.5, 0.38]], [[-0.42, 0.34, 0], [-0.78, 0.0, 0.2], [-0.6, -0.34, 0.5]]], legs: [[[0.24, -0.6, 0], [0.34, -1.25, 0.25], [0.3, -1.85, -0.12]], [[-0.24, -0.6, 0], [-0.36, -1.22, 0.32], [-0.5, -1.75, -0.2]]], foot: RX(0.45) });
    const B = suit({ head: mul(RY(-0.55), RX(-0.18)), arms: [[[0.42, 0.34, 0], [0.8, 0.5, -0.05], [0.55, 0.92, -0.28]], [[-0.42, 0.34, 0], [-0.76, -0.05, 0.08], [-0.72, -0.5, 0.18]]], legs: [[[0.24, -0.6, 0.05], [0.3, -0.68, 0.72], [0.32, -1.3, 0.95]], [[-0.24, -0.6, 0.05], [-0.28, -0.72, 0.7], [-0.3, -1.36, 0.72]]], foot: RX(0.25) });
    men = [[A, (s) => mul(T(-2.55, 1.75 + Math.sin(s * 0.55) * 0.06, 2.3), RZ(-0.16 + Math.sin(s * 0.4) * 0.025), RY(0.35))], [B, (s) => mul(T(3.85, 2.05, 1.5), RZ(Math.sin(s * 0.5) * 0.02), RY(-0.28), RX(-0.08))]].map(([parts, m]) => ({ m, parts: parts.map(([s, look]) => { const b = g.batch(s, 1); b.set(0, m(0), look); return b; }) }));
    one(F.tube(F.spline([[3.5, 1.4, 1.0], [2.9, 0.9, 1.9], [2.4, 0.3, 1.6], [1.9, 0.1, 1.05]], 8), 0.03, 6), T(0, 0, 0), { a: YELL, ar: 0.6 });
    return true;
  }
  const paint = () => {
    const p = window.Stage ? window.Stage.p : 1, k = ease((p - 0.42) / 0.58), asp = W / H, tall = asp < 1;
    men.forEach((m) => { const x = m.m(t); m.parts.forEach((b) => b.set(0, x)); });
    const el = mix(-0.5, -0.265, k), az = tall ? 0.17 : 0.37, sky = F.norm([Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)]);
    const y = mix(-0.2, 0.42, k), sun = F.norm([mix(0.95, 0.72, k), y, 0.52]), warm = ease((k - 0.25) / 0.75);
    const eye = [mix(1.6, 0.6, ease(p)), tall ? 9.4 : 7, tall ? 18.6 : 14], to = [tall ? 0.75 : 0.35, tall ? 0.2 : 0.35, 0];
    g.draw({ cam: { eye, to, fov: tall ? 0.98 : 0.76 }, sun, skySun: sky, sunCol: [mix(2.7, 2.0, warm), mix(1.25, 1.82, warm), mix(0.5, 1.6, warm)], lamp: [-0.4, 3.4, 5.2], lampCol: [4.6, 5, 5.8].map((v) => v * (1 - k * 0.85)), spark: [3.2, 3.6, 4.6], sparkCol: [3.2, 3.3, 3.8].map((v) => v * (1 - k * 0.9)), box: { at: [0, 0, 0], w: 13, h: 9 }, lens: 0, exp: 0.85, glow: 0.5, bloomFrom: 1.4, vig: 0.25, time: t, near: 3, far: 70 });
  };
  let calm = 1, late = 0;
  const fit = () => { const r = canvas.getBoundingClientRect(); let d = Math.min(2, devicePixelRatio || 1); d = Math.min(d, Math.sqrt(2.6e6 / Math.max(1, r.width * r.height))) * calm; W = Math.max(2, Math.round(r.width * d)); H = Math.max(2, Math.round(r.height * d)); g.size(W, H); };
  const tick = (now) => { raf = 0; const dt = Math.min(0.04, (now - last) / 1000 || 0.016); t += dt; last = now; late = Math.max(0, late + (dt > 0.027 ? 1 : -0.5)); if (late > 45 && calm > 0.5) { calm *= 0.75; late = 0; fit(); } paint(); if (on && !document.hidden) raf = requestAnimationFrame(tick); };
  const start = () => { if (g !== undefined) return; try { if (!build()) { g = null; return; } } catch (e) { g = null; console.warn('The orbit scene could not be drawn, so the still picture stays.', e); return; } fit(); new ResizeObserver(() => { fit(); paint(); }).observe(canvas); paint(); stay.classList.add('is-live'); };
  canvas.addEventListener('webglcontextlost', () => { stay.classList.remove('is-live'); on = false; });
  new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) start(); }, { rootMargin: '1400px' }).observe(stay);
  new IntersectionObserver((es) => { on = es[es.length - 1].isIntersecting && !still; if (on && !g) start(); on = on && !!g; if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }).observe(stay);
  document.addEventListener('visibilitychange', () => { if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } });
})();
