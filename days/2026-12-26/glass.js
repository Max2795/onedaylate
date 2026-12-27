/* Wet glass, written by hand in WebGL2, no libraries.
   One class, Pane, draws a real window: a room picture with holes where the glass is (path-traced from our own models),
   a view behind it, and on the glass a layer of mist that remembers where it was wiped, plus water drops with a little physics.
   All positions are in metres on the plane of the glass, x to the right and z up. */
(() => {
'use strict';
const VS = `#version 300 es
in vec2 p; out vec2 v; void main(){ v=p*.5+.5; gl_Position=vec4(p,0.,1.); }`;

const COMMON = `
float h1(vec2 p){ p=fract(p*vec2(234.34,435.345)); p+=dot(p,p+34.23); return fract(p.x*p.y); }
vec2 h2(vec2 p){ float n=h1(p); return vec2(n,h1(p+n+7.31)); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*vn(p); p=mat2(1.6,1.2,-1.2,1.6)*p+3.1; a*=.5; } return s; }
vec3 scr(vec3 a,vec3 b){ return 1.-(1.-a)*(1.-clamp(b,0.,1.)); }
`;
/* what is outside: shared by the glass and by every drop, which shows it upside down */
const OUTSIDE = `
uniform sampler2D uOutA,uOutB,uBlurA,uBlurB; uniform vec4 uOutR; uniform vec2 uOutK; uniform float uT,uFl; uniform vec2 uShift;
vec2 ouv(vec2 m){ return clamp((m+uShift-uOutR.xy)/uOutR.zw,.002,.998); }
float fl(vec2 u){ if(uFl<.5) return 1.; vec2 c=floor(u*vec2(17.,15.)); float r=h1(c+3.); return .82+.18*sin(uT*(1.3+r*2.7)+r*40.)*sin(uT*(3.1+r)+r*17.); }
vec3 sharp_(vec2 m){ vec2 u=ouv(m); return scr(texture(uOutA,u).rgb*uOutK.x,texture(uOutB,u).rgb*uOutK.y*fl(u)); }
vec3 soft_(vec2 m){ vec2 u=ouv(m); return scr(texture(uBlurA,u).rgb*uOutK.x,texture(uBlurB,u).rgb*uOutK.y*(1.+.5*uFl)); }
`;
const FS = `#version 300 es
precision highp float; in vec2 v; out vec4 o;
uniform sampler2D uRoomA,uRoomB,uMist; uniform vec4 uRoomR,uCrop,uGlass; uniform vec3 uK; uniform vec4 uCandle[2]; uniform float uMistK,uSalt,uOpen; uniform vec4 uPhone; uniform sampler2D uPhoneT; uniform vec4 uMug; uniform vec3 uFog;
${COMMON}${OUTSIDE}
float mistAt(vec2 g){ return texture(uMist,g).r; }
void main(){
  vec2 m=uCrop.xy+v*uCrop.zw;                                   // metres
  vec2 r=(m-uRoomR.xy)/uRoomR.zw;
  // flames lean a little
  vec2 rb=r;
  for(int i=0;i<2;i++){ vec2 d=m-uCandle[i].xy; float w=exp(-dot(d*vec2(1.,.6),d*vec2(1.,.6))/.0007)*smoothstep(-.012,.03,d.y); rb.x+=w*(.0035*sin(uT*5.1+float(i)*2.)+.002*sin(uT*11.7+float(i)))*(1.+d.y*30.)/uRoomR.z*uCandle[i].z; }
  vec4 A=texture(uRoomA,r),B=texture(uRoomB,rb);
  float al=max(A.a,B.a);
  vec3 room=scr(A.rgb*uK.x,B.rgb*uK.y);
  vec3 col=room;
  if(al<.999&&uOpen>.5){ col=mix(sharp_(m),room/max(al,.001),al); }
  else if(al<.999){
    vec2 g=(m-uGlass.xy)/uGlass.zw; vec2 e=vec2(.0030)/uGlass.zw;
    float mi=mistAt(g);
    float gx=mistAt(g+vec2(e.x,0.))-mistAt(g-vec2(e.x,0.)), gy=mistAt(g+vec2(0.,e.y))-mistAt(g-vec2(0.,e.y));
    float cl=fbm(m*7.), mott=fbm(m*vec2(60.,55.));
    // tiny beads left behind on wiped glass, and the grain of the mist itself
    vec2 q=m/.0062, id=floor(q), rn=h2(id); vec2 c=(fract(q)-.5)-(rn-.5)*.62; float rad=.07+.23*pow(h1(id+9.),3.); float present=step(.80,h1(id+31.))*smoothstep(1.,.25,mi);
    float bd=length(c*vec2(1.,.86))/rad; float bead=present*smoothstep(1.,.8,bd);
    mat2 tw=mat2(.83,.56,-.56,.83); vec2 q2=tw*m*430.; vec2 c2=vec2(vn(q2)-.5,vn(q2+37.)-.5); float grain=smoothstep(.45,.78,vn(q2*1.0+11.)*.6+vn(q2*2.1+4.)*.4);
    // clear glass: the street, slightly wavy where water still clings
    float wet=smoothstep(.02,.35,mi);
    vec2 wob=vec2(vn(m*vec2(140.,26.))-.5,vn(m*vec2(90.,22.)+9.)-.5)*.0028;
    vec2 off=wob-vec2(gx,gy)*.010;
    vec3 clear=mix(sharp_(m+off),soft_(m),.10+.35*wet);
    if(bead>0.){ vec2 n=c/rad; vec3 b=sharp_(m-n*.16-vec2(0.,.03)); b*=1.12-.7*smoothstep(.55,1.,bd); b+=smoothstep(.35,.0,length(n-vec2(-.35,.42)))*.28; clear=mix(clear,b,bead*.92); }
    // faint reflection of the room in dark glass
    vec3 refl=vec3(0.); for(int i=0;i<2;i++){ vec2 d=m-uCandle[i].xy-vec2(-.035,.028); refl+=vec3(1.,.62,.26)*exp(-dot(d*vec2(1.7,.85),d*vec2(1.7,.85))/.00012)*.55*uCandle[i].z; }
    clear=scr(clear,refl+uFog*.035*uK.x);
    // dried sea spray: a thin bloom at the edges, and a white ring where each drop dried
    if(uSalt>0.){ vec2 b=abs(g-.5)*2.; float edge=smoothstep(.55,1.05,max(b.x,b.y)+.22*(cl-.5)); float bl=.0; for(int k=0;k<2;k++){ float sc=k==0?.034:.013; vec2 sq=m/sc, si=floor(sq); vec2 sr=h2(si+float(k)*17.); vec2 sc2=(fract(sq)-.5)-(sr-.5)*.5; float R=.10+.26*h1(si+3.3); float dd=length(sc2+.05*(vec2(vn(m*220.),vn(m*220.+5.))-.5)*2.); float on=step(.62-.34*edge,h1(si+8.1)); bl+=on*(smoothstep(.05,.0,abs(dd-R))*.55+smoothstep(R,.0,dd)*.13); }
      float run=smoothstep(.62,.95,vn(vec2(m.x*46.,m.y*2.4)))*.12; clear=mix(clear,vec3(.93,.95,.95),clamp((bl*(.35+.65*edge)+edge*.20*(.5+cl)+run)*uSalt,0.,.75)); }
    // mist: scattered light from the street, warmed by the candles
    float glow=0.; for(int i=0;i<2;i++){ vec2 d=m-uCandle[i].xy; glow+=uCandle[i].z/(1.+dot(d,d)*38.); }
    float topd=smoothstep(-.1,1.2,g.y);
    vec3 fog=soft_(m)*.56+uFog*(.45-.08*topd);
    fog=scr(fog,vec3(1.,.62,.28)*glow*.34*uK.y);
    fog*=.93+.14*cl; fog*=.965+.045*mott+.055*(grain-.4);
    fog=mix(fog,sharp_(m-(c2)*.02),.10*grain);
    // where the mist is thick it is opaque, where it thins the beads show first
    float thick=clamp(mi*1.12-.08*(1.-cl),0.,1.);
    float a=smoothstep(.0,.95,thick)*.965*uMistK;
    a*=1.-.10*smoothstep(.55,1.,cl)*(1.-g.y);
    col=mix(clear,fog,a);
    // the ridge of water pushed to the edge of a wipe: dark on the upper side, bright on the lower
    float ed=clamp(length(vec2(gx,gy))*1.6,0.,1.); float li=clamp(gy*1.5,-1.,1.);
    col+= (li>0.? vec3(.10,.12,.15)*li : vec3(.12,.12,.13)*li)*smoothstep(.05,.7,ed)*(.35+.9*vn(m*240.));
    col=mix(col,room/max(al,.001),al);
  }
  if(uPhone.z>0.){ vec2 q=(m-uPhone.xy)/uPhone.zw; if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){ vec2 a2=vec2(uPhone.z/uPhone.w,1.); vec2 k=abs(q-.5)*a2-(a2*.5-.09); float rr=length(max(k,0.))-.09; vec3 pc=texture(uPhoneT,q).rgb*1.06; pc=mix(pc,vec3(.92,.16,.14),smoothstep(.055,.035,length((q-vec2(.075,.84))*a2))*(.55+.45*step(.5,fract(uT*.7)))); float bar=step(.30,q.x)*step(q.x,.70)*step(abs(q.y-.09),.008); pc=mix(pc,vec3(1.),bar*.85); pc+=.07*smoothstep(.35,.0,abs(q.x+q.y*.5-.95)); col=mix(col,pc,smoothstep(.012,-.004,rr)); } }
  // steam from the mug
  if(uMug.z>0.){ vec2 d=(m-uMug.xy); float hh=d.y/.34; if(hh>0.&&hh<1.&&abs(d.x)<.14){ float sw=.020*sin(d.y*26.-uT*.9)+.03*(vn(vec2(d.y*9.-uT*.35,uT*.12))-.5); float w=.012+.045*hh; float x=(d.x-sw*hh*1.6)/w; float s=exp(-x*x)*fbm(vec2(d.x*34.,d.y*15.-uT*.42)); s*=smoothstep(0.,.09,hh)*smoothstep(1.,.25,hh); col=scr(col,mix(vec3(.62,.66,.74),vec3(1.,.8,.6),uK.y*.35)*s*uMug.z); } }
  col+=(h1(gl_FragCoord.xy+fract(uT)*61.)-.5)*.016;
  o=vec4(col,1.);
}`;
/* one drop: a small lens. It turns the street upside down and catches the candle. */
const DVS = `#version 300 es
in vec2 p; in vec4 d; in vec4 e; uniform vec4 uCrop; out vec2 q; out vec2 m; flat out vec4 D; flat out vec4 E;
void main(){ q=p*1.25; vec2 w=vec2(d.z,d.z*e.x); m=d.xy+q*w+vec2(0.,d.z*(e.x-1.)*.55); D=d; E=e; gl_Position=vec4((m-uCrop.xy)/uCrop.zw*2.-1.,0.,1.); }`;
const DFS = `#version 300 es
precision highp float; in vec2 q; in vec2 m; flat in vec4 D; flat in vec4 E; out vec4 o;
uniform sampler2D uRoomA; uniform vec4 uRoomR; uniform vec4 uCandle[2]; uniform vec3 uK; uniform float uLens;
${COMMON}${OUTSIDE}
void main(){
  vec2 p=q; float tail=clamp(p.y*.5+.5,0.,1.);
  p.x*=1.+E.y*tail*tail*1.6;                                   // runners taper upwards
  float a=atan(p.y,p.x); float s=D.w*6.28; float wob=1.+.075*sin(a*2.+s)+.05*sin(a*3.+s*2.3)+.03*sin(a*5.+s*4.1);
  float d=length(p)/wob; if(d>1.12) discard;
  float aa=fwidth(d)*1.2+.01; float cov=smoothstep(1.,1.-aa,d);
  float h=sqrt(max(0.,1.-d*d)); vec2 n=p/wob*pow(clamp(d,0.,1.),1.15);
  vec3 c=mix(sharp_(D.xy-n*uLens-vec2(0.,.02)),soft_(D.xy-n*uLens),.25);
  c*=1.10-.78*smoothstep(.52,1.,d)*(.55+.45*smoothstep(-.6,.8,p.y));
  c+=vec3(.55,.63,.76)*smoothstep(.50,.92,d)*smoothstep(.1,-.95,p.y)*.34*uOutK.x;
  c=scr(c,vec3(.92,.96,1.)*smoothstep(.17,.03,length(p-vec2(-.30,.40)))*.85*(.35+.65*uOutK.x));
  for(int i=0;i<2;i++){ vec2 dir=uCandle[i].xy-D.xy; float L=length(dir); vec2 hp=dir/max(L,.001)*.58; c=scr(c,vec3(1.,.66,.28)*smoothstep(.20,.04,length(p-hp))*uCandle[i].z*uK.y*1.25/(1.+L*L*5.)); }
  float al=texture(uRoomA,(m-uRoomR.xy)/uRoomR.zw).a;
  // a soft shadow under the bead keeps it sitting on the mist
  float sh=smoothstep(1.12,.9,length(q-vec2(0.,-.10)))*.22;
  float A=max(cov,sh*(1.-cov))*E.z*(1.-al); o=vec4(c*cov,1.)*A; o.rgb=c*cov*E.z*(1.-al); 
}`;
/* stamps into the mist map */
const SVS = `#version 300 es
in vec2 p; in vec4 d; in vec4 e; uniform vec4 uGlass; out vec2 m; flat out vec4 D; flat out vec4 E;
void main(){ vec2 a=min(d.xy,d.zw)-e.x*1.5, b=max(d.xy,d.zw)+e.x*1.5; m=mix(a,b,p*.5+.5); D=d; E=e; gl_Position=vec4((m-uGlass.xy)/uGlass.zw*2.-1.,0.,1.); }`;
const SFS = `#version 300 es
precision highp float; in vec2 m; flat in vec4 D; flat in vec4 E; out vec4 o; ${COMMON}
void main(){ vec2 pa=m-D.xy, ba=D.zw-D.xy; float L=dot(ba,ba); float h=L>0.?clamp(dot(pa,ba)/L,0.,1.):0.; vec2 near=pa-ba*h; float d=length(near)/E.x;
  vec2 dir=L>0.?normalize(ba):vec2(1.,0.); float side=dot(m,vec2(-dir.y,dir.x));
  float rag=(vn(m/E.x*vec2(3.2)+E.z)-.5)*.20*E.w+(vn(m*260.)-.5)*.10*E.w;
  float streak=E.w*(.10*smoothstep(.62,.9,vn(vec2(side*230.,dot(m,dir)*7.)))+.05*vn(m*180.));
  float v=smoothstep(.80,1.08,d+rag); v=max(v,streak*E.y); if(E.y<0.) v=1.; o=vec4(v); }`;
const GFS = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform float uSeed,uAmt; uniform vec4 uGlass; ${COMMON}
void main(){ vec2 m=uGlass.xy+v*uGlass.zw; float n=.35+.9*fbm(m*6.); n*=1.25-.5*v.y; o=vec4(step(h1(floor(v*900.)+uSeed),n*uAmt)/255.); }`;
const BFS = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D t; uniform vec2 d; void main(){ vec3 s=vec3(0.); float w=0.; for(int i=-8;i<=8;i++){ float g=exp(-float(i*i)/28.); s+=texture(t,v+d*float(i)).rgb*g; w+=g; } o=vec4(s/w,1.); }`;

/* a sea seen from a window: height, wind and light are given, the rest is waves */
const SEAFS = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform vec4 uCrop; uniform vec4 uEye; uniform float uT,uWind,uCloud; uniform vec3 uSun,uDeep,uShal,uSkyT,uSkyH,uSunC; ${COMMON}
vec3 sky(vec3 d){ float h=max(d.z,0.); vec3 c=mix(uSkyH,uSkyT,1.-exp(-h*5.5)); vec2 p=d.xy/(h+.12); float n=fbm(p*vec2(.55,.8)+vec2(uT*.004,0.)); float cl=smoothstep(.62-uCloud*.30,.86-.1*uCloud,n)*smoothstep(.0,.06,h); c=mix(c,mix(uSkyH*.92+.05,vec3(1.),smoothstep(.5,.9,n)),cl*(.35+.4*uCloud)); return c; }
float wave(vec2 p,float t){ float a=0.,w=.5; vec2 dir=vec2(.8,-.6); for(int i=0;i<5;i++){ vec2 q=p+vec2(vn(p*.5+float(i)*3.)*.9); a+=w*(1.-abs(sin(dot(q,dir)+t*(1.+float(i)*.35))+ .6*(vn(q*1.3+t*.4)-.5))); p*=1.93; dir=mat2(.62,.78,-.78,.62)*dir; w*=.52; } return a; }
void main(){ vec2 m=uCrop.xy+v*uCrop.zw; vec3 d=normalize(vec3(m.x-uEye.x,uEye.z,m.y-uEye.y)); vec3 c;
  if(d.z>-.0008){ c=sky(d); }
  else { float t=min(uEye.w/-d.z,60000.); vec2 P=d.xy*t; float lod=1./(1.+t*.0016); float s=.060; float amp=(.16+1.05*uWind);
    vec2 e=vec2(.6+t*.0022,0.); float h0=wave(P*s,uT*.75),hx=wave((P+e.xy)*s,uT*.75),hy=wave((P+e.yx)*s,uT*.75);
    float swell=sin(dot(P,vec2(.018,.026))+uT*.45)*.03; vec3 n=normalize(vec3(-(hx-h0)/e.x*amp*4.2*lod+swell*lod,-(hy-h0)/e.x*amp*4.2*lod+swell*lod,1.));
    float gust=smoothstep(.38,.75,fbm(P*vec2(.0011,.0034)+vec2(uT*.012,uT*.02)));          // darker patches where a breath of wind touches the water
    float fr=pow(1.-max(dot(n,-d),0.),5.); fr=mix(.03,1.,fr)*mix(.92,.55,uWind); vec3 rf=reflect(d,n); rf.z=abs(rf.z);
    vec3 body=mix(uDeep,uShal,clamp(.18+h0*.32*amp+.25*lod,0.,1.)); c=mix(body,sky(rf),clamp(fr*(1.-.22*gust),0.,1.)); c*=1.-.13*gust*(1.-uWind*.6);
    float sp=pow(max(dot(rf,uSun),0.),mix(420.,90.,clamp(uWind+t*.0002,0.,1.))); c+=uSunC*sp*(1.1+1.6*step(.72,vn(P*mix(1.4,.05,clamp(t*.0004,0.,1.))+uT*2.)));
    float foam=smoothstep(.80,.93,h0+.16*(vn(P*.7)-.5))*smoothstep(.35,1.,uWind)*smoothstep(4500.,300.,t); c=mix(c,vec3(.95,.97,.98),foam*.75);
    c=mix(c,uSkyH,1.-exp(-t/uEyeHaze())); }
  o=vec4(c+(h1(gl_FragCoord.xy+uT)-.5)*.008,1.); }`.replace('uEyeHaze()', '14000.');
/* pictures standing on the sea: a ship, ninety-one yachts */
const PVS = `#version 300 es
in vec2 p; in vec4 d; in vec4 e; uniform vec4 uCrop; out vec2 u; out vec2 q; flat out vec4 E; void main(){ q=p*.5+.5; vec2 k=vec2(p.x,q.y)*d.zw; k=mat2(cos(e.z),sin(e.z),-sin(e.z),cos(e.z))*k; vec2 m=d.xy+k; u=vec2(e.x+q.x*e.y,q.y); E=e; gl_Position=vec4((m-uCrop.xy)/uCrop.zw*2.-1.,0.,1.); }`;
const PFS = `#version 300 es
precision highp float; in vec2 u; in vec2 q; flat in vec4 E; out vec4 o; uniform sampler2D uS; uniform vec4 uAir; void main(){ if(E.y<0.){ vec2 k=(q-.5)*2.; float a=smoothstep(1.,.1,length(k))*E.w; o=vec4(vec3(.96,.98,1.)*a,a); return; } vec4 c=texture(uS,u); c.rgb=mix(c.rgb,uAir.rgb*c.a,clamp(E.w*uAir.a,0.,1.)); o=c; }`;

const img = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
const rnd = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));

class Pane {
  /* o: { glass:[x,z,w,h], out:[x,z,w,h], candles, mug, fog, lens, panes:[[x0,x1,z0,z1]...], mistK } */
  constructor(canvas, o) { this.c = canvas; this.o = Object.assign({ lens: .26, fog: [.62, .72, .88], outK: [1, 1], k: [1, 1, 0], candles: [], simW: 768, regrow: 1, start: 1 }, o); this.drops = []; this.stamps = []; this.t = rnd(50); this.water = 0; }
  init() {
    const gl = this.gl = this.c.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!this.o.keep });
    if (!gl) return false;
    const prog = (vs, fs) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.bindAttribLocation(p, 0, 'p'); gl.bindAttribLocation(p, 1, 'd'); gl.bindAttribLocation(p, 2, 'e'); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p)); const u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); const nm = a.name.replace('[0]', ''); u[nm] = gl.getUniformLocation(p, a.name); } return { p, u }; };
    this.P = { main: prog(VS, FS), drop: prog(DVS, DFS), stamp: prog(SVS, SFS), grow: prog(VS, GFS), blur: prog(VS, BFS) };
    if (this.o.sea) { this.P.sea = prog(VS, SEAFS); this.P.spr = prog(PVS, PFS); }
    const quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    this.vq = gl.createVertexArray(); gl.bindVertexArray(this.vq); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.inst = gl.createBuffer(); this.vi = gl.createVertexArray(); gl.bindVertexArray(this.vi); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.inst); for (const i of [1, 2]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, (i - 1) * 16); gl.vertexAttribDivisor(i, 1); }
    const G = this.o.glass; this.sw = this.o.simW; this.sh = Math.round(this.sw * G[3] / G[2]);
    this.mist = this.target(this.sw, this.sh); gl.bindFramebuffer(gl.FRAMEBUFFER, this.mist.f); const s = this.o.start; gl.clearColor(s, s, s, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    return true;
  }
  target(w, h) { const gl = this.gl; const t = this.tex(); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t, f, w, h }; }
  tex() { const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; }
  load(im, pre) { const gl = this.gl, t = this.tex(); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!pre); if (im) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0])); return t; }
  blur(src, w, h, spread) { const gl = this.gl, a = this.target(w, h), b = this.target(w, h), P = this.P.blur; gl.useProgram(P.p); gl.bindVertexArray(this.vq); gl.disable(gl.BLEND); gl.viewport(0, 0, w, h); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(P.u.t, 0);
    let s = src; for (let i = 0; i < 3; i++) { gl.bindFramebuffer(gl.FRAMEBUFFER, a.f); gl.bindTexture(gl.TEXTURE_2D, s); gl.uniform2f(P.u.d, spread / w, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.bindFramebuffer(gl.FRAMEBUFFER, b.f); gl.bindTexture(gl.TEXTURE_2D, a.t); gl.uniform2f(P.u.d, 0, spread / h); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); s = b.t; } return b.t; }
  /* art: { room:[srcA,srcB], out:[srcA,srcB], rect:[x,z,w,h] } */
  async art(a) {
    const [ra, rb, oa, ob] = await Promise.all([a.room[0], a.room[1], a.out[0], a.out[1]].map((s) => (s ? img(s) : null)));
    const T = this.T = { ra: this.load(ra, 1), rb: this.load(rb, 1), oa: this.load(oa), ob: this.load(ob) }; this.rect = a.rect;
    if (this.o.sea) { const W = this.o.seaW || 1100; this.seaT = this.target(W, Math.round(W * this.o.out[3] / this.o.out[2])); T.oa = this.seaT.t; if (a.sprite) T.sp = this.load(await img(a.sprite), 1); if (a.over) T.ov = this.load(await img(a.over), 1); if (this.o.phone) { this.phT = this.target(560, Math.round(560 * this.o.phone[3] / this.o.phone[2])); } this.sea(); }
    const w = 220, h = Math.round(220 * this.o.out[3] / this.o.out[2]); T.ba = this.blur(T.oa, w, h, .9); T.bb = this.blur(T.ob, w, h, .7);
    this.size();
  }
  sea() {
    const gl = this.gl, T = this.T, s = this.o.sea, one = (t, crop, zoom) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, t.f); gl.viewport(0, 0, t.w, t.h); gl.disable(gl.BLEND); let P = this.P.sea, u = P.u; gl.useProgram(P.p); gl.bindVertexArray(this.vq);
      gl.uniform4fv(u.uCrop, crop); gl.uniform4fv(u.uEye, s.eye); gl.uniform1f(u.uT, this.t); gl.uniform1f(u.uWind, s.wind); gl.uniform1f(u.uCloud, s.cloud); for (const k of ['uSun', 'uDeep', 'uShal', 'uSkyT', 'uSkyH', 'uSunC']) gl.uniform3fv(u[k], s[k]); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      const list = s.sprites ? s.sprites(this.t, zoom) : []; P = this.P.spr; u = P.u; gl.useProgram(P.p); gl.uniform4fv(u.uCrop, crop); gl.uniform4fv(u.uAir, s.air || [0, 0, 0, 0]); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(u.uS, 0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.bindVertexArray(this.vi); gl.bindBuffer(gl.ARRAY_BUFFER, this.inst);
      const go = (tex, a) => { gl.bindTexture(gl.TEXTURE_2D, tex); gl.bufferData(gl.ARRAY_BUFFER, a, gl.DYNAMIC_DRAW); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, a.length / 8); };
      if (T.sp && list.length) go(T.sp, new Float32Array(list.flat()));
      if (T.ov) { const R = this.o.out; go(T.ov, new Float32Array([R[0] + R[2] / 2, R[1], R[2] / 2, R[3], 0, 1, 0, 0])); }
      gl.disable(gl.BLEND);
    };
    one(this.seaT, this.o.out, 0); if (this.phT) one(this.phT, s.zoom(this.t), 1);
  }
  size() {
    const r = this.c.getBoundingClientRect(); let d = Math.min(devicePixelRatio || 1, 2) * Pane.scale; d = Math.min(d, Math.sqrt(2.9e6 / Math.max(1, r.width * r.height)));
    const w = Math.max(2, Math.round(r.width * d)), h = Math.max(2, Math.round(r.height * d)); if (this.c.width !== w || this.c.height !== h) { this.c.width = w; this.c.height = h; }
    this.css = [r.width, r.height];
    // like object-fit: cover, with a focus point
    const R = this.rect, f = this.o.focus || [.5, .5], A = r.width / r.height, B = R[2] / R[3];
    if (A > B) { const hh = R[2] / A; this.crop = [R[0], R[1] + (R[3] - hh) * f[1], R[2], hh]; } else { const ww = R[3] * A; this.crop = [R[0] + (R[2] - ww) * f[0], R[1], ww, R[3]]; }
  }
  at(clientX, clientY) { const r = this.c.getBoundingClientRect(), c = this.crop; return [c[0] + (clientX - r.left) / r.width * c[2], c[1] + (1 - (clientY - r.top) / r.height) * c[3]]; }
  inPane(x, z) { return (this.o.panes || [[-9, 9, -9, 9]]).find((p) => x > p[0] && x < p[1] && z > p[2] && z < p[3]); }
  /* wipe from a to b, r metres wide each side; water is pushed to the lower edge */
  wipe(a, b, r, rough = 1, water = 1) {
    this.stamps.push([a[0], a[1], b[0], b[1], r, 1, rnd(90), rough]);
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]); this.water += L * r * 1500 * water;
    while (this.water > 1 && this.drops.length < 340) { this.water -= 1; const k = Math.random(), x = a[0] + (b[0] - a[0]) * k + rnd(-r, r) * .9, up = Math.random() < .16; const z = a[1] + (b[1] - a[1]) * k + (up ? 1 : -1) * Math.sqrt(Math.max(0, r * r - (x - a[0] - (b[0] - a[0]) * k) ** 2)) * rnd(.93, 1.06); if (this.inPane(x, z)) this.drops.push(this.drop(x, z, rnd(.0009, .0028) * (up ? .7 : 1))); }
  }
  drop(x, z, r) { return { x, z, r, g: rnd(.0002, .0011), v: 0, s: 1 + rnd(.12), t: 0, w: rnd(1), a: 0, crit: Math.random() < .3 ? rnd(.0040, .0062) : 1, max: rnd(.0016, .0040), ph: rnd(9), lx: x, lz: z, age: 0, life: rnd(26, 60) }; }
  /* a squeegee: a straight rubber blade, half as wide as L */
  blade(a, b, L) {
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / .012)); let px = a[0], pz = a[1];
    for (let i = 1; i <= n; i++) { const x = a[0] + (b[0] - a[0]) * i / n, z = a[1] + (b[1] - a[1]) * i / n; this.stamps.push([x - L, z, x + L, z, .013, 1, rnd(90), .5]); const lo = Math.min(z, pz) - .012, hi = Math.max(z, pz) + .012; for (const d of this.drops) if (d.x > x - L && d.x < x + L && d.z > lo && d.z < hi) d.r = 0; px = x; pz = z; }
    if (Math.random() < .5 && this.drops.length < 500) { const x = b[0] + (Math.random() < .7 ? (Math.random() < .5 ? -L : L) * rnd(.97, 1.02) : rnd(-L, L)); if (this.inPane(x, b[1])) { const d = this.drop(x, b[1] - .016, rnd(.003, .0055)); d.run = 1; this.drops.push(d); } }
  }
  shower(dt, rate) {
    this.rn = (this.rn || 0) + dt * rate; while (this.rn > 1) { this.rn--; if (this.drops.length > 620) break; const G = this.o.glass, x = G[0] + rnd(G[2]), z = G[1] + rnd(G[3]); if (!this.inPane(x, z)) continue; const big = Math.random() < .22, d = this.drop(x, z, big ? rnd(.0065, .0135) : rnd(.0020, .0058)); d.g = rnd(.00005, .0004); d.a = .7; d.life = rnd(14, 40); d.crit = big ? rnd(.0082, .0160) : Math.random() < .4 ? rnd(.0048, .0072) : 1; d.max = .0046; this.stamps.push([x, z, x, z, d.r * 1.25, 1, rnd(9), .2]); this.drops.push(d); }
  }
  step(dt) {
    const D = this.drops; let runs = 0; for (const d of D) if (d.run) runs++; this.t += dt;
    for (const d of D) {
      d.age += dt; d.a = Math.min(1, d.a + dt * 3);
      if (!d.run) { d.r += d.g * dt * (d.r < (d.crit < 1 ? d.crit * 1.08 : d.max) ? 1 : 0); if (d.r >= d.crit && runs < (this.o.maxRuns || 13)) { d.run = 1; d.v = 0; runs++; } if (d.age > d.life) { d.r -= dt * .0004; } }
      else {
        const stick = .5 + .5 * Math.sin(d.ph + d.z * 90) * Math.sin(d.z * 37 + d.ph * 3); const target = (d.r / .006) * (.012 + .15 * stick * stick); d.v += (target - d.v) * Math.min(1, dt * 3);
        d.lx = d.x; d.lz = d.z; d.z -= d.v * dt; d.x += Math.sin(d.z * 70 + d.ph) * d.v * dt * (.05 + .13 * d.w); d.s = 1.12 + Math.min(1.1, d.v * 7); d.t = Math.min(1, d.v * 9);
        d.r -= d.v * dt * .0052; this.stamps.push([d.lx, d.lz, d.x, d.z, d.r * .92, 1, d.ph, .25]);
        d.acc = (d.acc || 0) + d.v * dt; if (d.acc > .011 + d.w * .02) { d.acc = 0; if (Math.random() < .62 && D.length < 420) { const q = this.drop(d.x + rnd(-.3, .3) * d.r, d.z + d.r * 2.2, rnd(.0007, .0017)); q.g = rnd(.00001, .00006); D.push(q); } }
        for (const e of D) if (e !== d && !e.run && e.a > 0 && Math.abs(e.x - d.x) < d.r + e.r && e.z < d.z + d.r * .2 && d.z - e.z < d.r + e.r) { d.r = Math.min(this.o.maxR || .0098, Math.cbrt(d.r ** 3 + e.r ** 3)); e.r = 0; }
      }
      const p = this.inPane(d.x, d.z - d.r * .8); if (!p) { if (d.run) { d.run = 0; d.g = 0; d.v = 0; d.s = .8; d.r *= .9; d.crit = 1; d.life = d.age + rnd(4, 9); d.z += d.r * .5; } else if (d.age > .1 && !this.inPane(d.x, d.z)) d.r = 0; }
    }
    this.drops = D.filter((d) => d.r > .0005);
    // mist creeps back
    this.gt = (this.gt || 0) + dt; if (this.gt > .12) { this.grow = (this.grow || 0) + this.gt / .12; this.gt = 0; }
  }
  flush() {   // write the stamps and the returning mist into the map
    const gl = this.gl; if (!this.stamps.length && !this.grow) return; gl.bindFramebuffer(gl.FRAMEBUFFER, this.mist.f); gl.viewport(0, 0, this.sw, this.sh); gl.enable(gl.BLEND);
    if (this.grow) { const P = this.P.grow; gl.useProgram(P.p); gl.blendEquation(gl.FUNC_ADD); gl.blendFunc(gl.ONE, gl.ONE); gl.bindVertexArray(this.vq); gl.uniform1f(P.u.uSeed, rnd(99)); gl.uniform1f(P.u.uAmt, Math.min(3, this.grow) * this.o.regrow); gl.uniform4fv(P.u.uGlass, this.o.glass); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); this.grow = 0; }
    if (this.stamps.length) { const P = this.P.stamp; gl.useProgram(P.p); gl.blendEquation(gl.MIN); gl.bindVertexArray(this.vi); gl.bindBuffer(gl.ARRAY_BUFFER, this.inst); const a = new Float32Array(this.stamps.length * 8); this.stamps.forEach((s, i) => a.set(s, i * 8)); gl.bufferData(gl.ARRAY_BUFFER, a, gl.DYNAMIC_DRAW); gl.uniform4fv(P.u.uGlass, this.o.glass); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.stamps.length); this.stamps.length = 0; }
    gl.blendEquation(gl.FUNC_ADD);
  }
  fog(v) { const gl = this.gl; gl.bindFramebuffer(gl.FRAMEBUFFER, this.mist.f); gl.clearColor(v, v, v, 1); gl.clear(gl.COLOR_BUFFER_BIT); this.drops.length = 0; this.stamps.length = 0; }
  draw() {
    const gl = this.gl, T = this.T, o = this.o; if (!T || gl.isContextLost()) return; this.flush(); if (o.sea) this.sea();
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.c.width, this.c.height); gl.disable(gl.BLEND);
    const bind = (u, n, t, i) => { if (u[n] === undefined) return; gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u[n], i); };
    const cd = new Float32Array(8); o.candles.forEach((c, i) => cd.set([c[0], c[1], (c[2] ?? 1) * (1 + .10 * Math.sin(this.t * (7.3 + i)) * Math.sin(this.t * 2.9 + i * 2) + .05 * Math.sin(this.t * 17 + i)), 0], i * 4));
    const kb = o.k[1] * (o.candles.length ? 1 + .045 * Math.sin(this.t * 7.3) * Math.sin(this.t * 2.9) + .025 * Math.sin(this.t * 13.1) : 1);
    for (const P of [this.P.main, this.P.drop]) {
      gl.useProgram(P.p); const u = P.u;
      bind(u, 'uRoomA', T.ra, 0); bind(u, 'uRoomB', T.rb, 1); bind(u, 'uOutA', T.oa, 2); bind(u, 'uOutB', T.ob, 3); bind(u, 'uBlurA', T.ba, 4); bind(u, 'uBlurB', T.bb, 5); bind(u, 'uMist', this.mist.t, 6); if (this.phT) bind(u, 'uPhoneT', this.phT.t, 7); else if (u.uPhoneT !== undefined) gl.uniform1i(u.uPhoneT, 7);
      gl.uniform1f(u.uFl, o.noFlicker ? 0 : 1);
      gl.uniform4fv(u.uRoomR, this.rect); gl.uniform4fv(u.uCrop, this.crop); gl.uniform4fv(u.uOutR, o.out); gl.uniform2fv(u.uOutK, o.outK); gl.uniform1f(u.uT, this.t); gl.uniform2fv(u.uShift, this.shift || [0, 0]); gl.uniform3f(u.uK, o.k[0], kb, 0); gl.uniform4fv(u.uCandle, cd);
      if (P === this.P.main) { gl.uniform4fv(u.uGlass, o.glass); gl.uniform1f(u.uMistK, o.mistK ?? 1); gl.uniform1f(u.uSalt, o.salt || 0); gl.uniform1f(u.uOpen, o.open ? 1 : 0); gl.uniform4fv(u.uPhone, o.phone || [0, 0, 0, 0]); gl.uniform4fv(u.uMug, o.mug || [0, 0, 0, 0]); gl.uniform3fv(u.uFog, o.fog); gl.bindVertexArray(this.vq); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
      else if (this.drops.length) { gl.uniform1f(u.uLens, o.lens); const D = this.drops.slice().sort((a, b) => a.r - b.r), a = new Float32Array(D.length * 8); D.forEach((d, i) => a.set([d.x, d.z, d.r, d.w, d.s, d.t, d.a, 0], i * 8)); gl.bindVertexArray(this.vi); gl.bindBuffer(gl.ARRAY_BUFFER, this.inst); gl.bufferData(gl.ARRAY_BUFFER, a, gl.DYNAMIC_DRAW); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, D.length); gl.disable(gl.BLEND); }
    }
  }
  destroy() { const x = this.gl && this.gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); this.T = null; }
}
Pane.scale = 1; window.Pane = Pane;
})();
