/* A small light engine for a flat wall, written for this page (WebGL2, no library).
   Everything on the wall is painted into three layers: colour, relief (height, glow, how much light it blocks) and surface.
   Every frame the glowing things send light across the wall ("radiance cascades": many short rays near a lamp,
   few long ones far away). Whatever stands in the way throws a soft shadow, and the relief catches the light from the right side. */
(() => {
  const QUAD_VS = `#version 300 es
layout(location=0) in vec2 q; layout(location=1) in vec4 rect; layout(location=2) in vec4 tex; layout(location=3) in vec4 m;
uniform vec4 view; out vec2 uv; flat out vec3 k; out float yy;
void main(){ vec2 p=(q-.5)*rect.zw; float c=cos(m.x),s=sin(m.x); p=vec2(c*p.x-s*p.y,s*p.x+c*p.y)+rect.xy;
 gl_Position=vec4((p-view.xy)/view.zw*2.-1.,0.,1.); uv=tex.xy+q*tex.zw; k=m.yzw; yy=p.y; }`;
  const PAINT_FS = `#version 300 es
precision highp float; in vec2 uv; flat in vec3 k; uniform sampler2D tA,tH,tM; uniform float only;
layout(location=0) out vec4 oA; layout(location=1) out vec4 oH; layout(location=2) out vec4 oM;
void main(){ vec4 a=texture(tA,uv)*k.z,h=texture(tH,uv)*k.z,m=texture(tM,uv)*k.z; if(only>.5&&m.g<.07) discard; float g=a.a>0.?h.g/a.a:0.;
 a.rgb*=mix(1.,.42+.58*min(k.x,1.),min(g*2.,1.)); oA=a; oH=vec4(h.r,min(h.g*k.x,a.a),h.b,h.a); oM=m; }`;
  const LAMP_FS = `#version 300 es
precision highp float; in vec2 uv; flat in vec3 k; uniform sampler2D tA,tH,tM; uniform float gain,only; uniform vec2 win; in float yy; out vec4 o;
void main(){ if(only>.5&&texture(tM,uv).g<.07) discard; float ed=smoothstep(0.,150.,min(yy-win.x,win.y-yy)); vec4 a=texture(tA,uv),h=texture(tH,uv); vec3 c=a.a>0.?a.rgb/a.a:vec3(0.); float g=a.a>0.?h.g/a.a:0.;
 o=vec4(c*c*(g*g+6.*pow(g,14.))*gain*ed*k.x*a.a*k.z, h.b*k.y*k.z); }`;
  const FULL_VS = `#version 300 es
layout(location=0) in vec2 q; void main(){ gl_Position=vec4(q*2.-1.,0.,1.); }`;
  const CASCADE_FS = `#version 300 es
precision highp float; precision highp int;
uniform sampler2D tL,tUp; uniform vec2 size; uniform float sp; uniform int lvl,last; uniform ivec2 ps; uniform vec2 upSize; uniform float L0; out vec4 o;
void main(){ ivec2 f=ivec2(gl_FragCoord.xy), t=f/ps, pr=f%ps; int q=2<<lvl; int di=t.y*q+t.x; int n=q*q;
 vec2 og=(vec2(pr)+.5)*sp; float a=6.2831853*(float(di)+.5)/float(n); vec2 d=vec2(cos(a),sin(a));
 float p4=pow(4.,float(lvl)); float t0=L0*(p4-1.)/3., len=L0*p4; float st=lvl<2?1.:2.; float lod=lvl<2?0.:1.;
 float in0=smoothstep(.15,.5,textureLod(tL,og/size,1.).a); float os=lvl==0?1.-in0:lvl==1?1.-.96*in0:lvl==2?1.-.75*in0:1.;
 vec3 r=vec3(0.); float T=1.; int cnt=int(ceil(len/st));
 for(int i=0;i<cnt;i++){ vec2 p=og+d*(t0+(float(i)+.5)*st); if(p.x<0.||p.y<0.||p.x>size.x||p.y>size.y) { o=vec4(r,1.); return; }
  vec4 s=textureLod(tL,p/size,lod); r+=T*s.rgb*st; T*=pow(1.-min(s.a*os,.995),st); if(T<.01) break; }
 if(lvl<last&&T>.01){ int q2=q*2; vec2 p2=vec2(ps/2); vec3 u=vec3(0.); vec2 b=clamp(og/(sp*2.),vec2(.5),p2-.5);
  for(int k=0;k<4;k++){ int dj=di*4+k; u+=texture(tUp,(vec2(dj%q2,dj/q2)*p2+b)/upSize).rgb; } r+=T*u*.25; }
 o=vec4(r,1.); }`;
  const SHOW_FS = `#version 300 es
precision highp float; uniform sampler2D tA,tH,tM,tL,tC; uniform vec2 res,lsize,cps,csize; uniform float rc,scale,expo,glow,time,sp; uniform vec3 amb,cold; uniform vec2 zone; uniform vec2 dark; uniform float y0; out vec4 o;
vec3 ray(vec2 b,vec2 t){ return texture(tC,(t*cps+b)/csize).rgb; }
float ht(ivec2 p){ return texelFetch(tH,clamp(p,ivec2(0),ivec2(res)-1),0).r; }
void main(){ ivec2 px=ivec2(gl_FragCoord.x,res.y-gl_FragCoord.y); vec4 a=texelFetch(tA,px,0); if(a.a<.5){ o=vec4(0.); return; }
 vec4 h=texelFetch(tH,px,0),m=texelFetch(tM,px,0); vec3 alb=a.rgb*a.rgb*(a.rgb*.3+.7);
 vec2 css=(vec2(px)+.5)/scale; vec2 lp=css/rc; vec2 lu=lp/lsize;
 vec2 g=vec2(ht(px+ivec2(1,0))-ht(px-ivec2(1,0)),ht(px+ivec2(0,1))-ht(px-ivec2(0,1)))*scale*9.;
 vec3 n=normalize(vec3(-g,1.));
 vec2 b=clamp(lp/sp,vec2(.5),cps-.5); vec3 f0=ray(b,vec2(0.,0.)),f1=ray(b,vec2(1.,0.)),f2=ray(b,vec2(0.,1.)),f3=ray(b,vec2(1.,1.));
 vec3 E=(f0+f1+f2+f3)*.25; vec3 w=vec3(.3,.55,.15); float l0=dot(f0,w),l1=dot(f1,w),l2=dot(f2,w),l3=dot(f3,w),ls=l0+l1+l2+l3+1e-5;
 vec2 D=(vec2(1,1)*l0+vec2(-1,1)*l1+vec2(-1,-1)*l2+vec2(1,-1)*l3)/ls; vec3 Lv=normalize(vec3(D*1.5,.62));
 float nl=max(dot(n,Lv),0.)/.62; float snow=smoothstep(zone.x-160.,zone.x+120.,css.y+y0)*(1.-smoothstep(zone.y-160.,zone.y+60.,css.y+y0));
 float occ=textureLod(tL,lu-vec2(0.,10./rc)/lsize,2.5).a; float ao=1.-.62*clamp(occ-h.b*.85,0.,1.);
 float dk=dark.x*(1.-smoothstep(dark.y,dark.y+420.,css.y+y0)); vec3 am=mix(amb,cold,snow)*(1.-.74*dk)*(.72-.5*n.y-.16*n.x)*ao;
 vec3 c=alb*(am+E*nl*expo*(1.-min(h.g*2.2,.9))); float sh=pow(max(dot(n,normalize(Lv+vec3(0.,0.,1.1))),0.),46.); c+=m.r*sh*E*expo*.6*(.3+.7*alb);
 c+=m.r*pow(max(dot(n,normalize(vec3(-.25,-.75,.9))),0.),30.)*mix(amb,cold,snow)*.28;
 float lum=dot(E,w)*expo; vec3 tint=mix(vec3(1.),(E+.02)/(max(max(E.r,E.g),E.b)+.02),.16*(1.-snow)); float lit=lum/(lum+.55);
 vec3 calm=a.rgb*a.rgb*(a.rgb*.3+.7)*mix(.74,1.1,mix(lit,.62,snow))*tint*(1.+.5*(nl-1.)*min(1.,length(g)*2.)); 
 c=mix(c,calm*(1.-.3*dk),m.g); c=mix(c,alb*(1.-.72*dk*(1.-min(h.g*6.,1.)))+alb*E*expo*.2+E*expo*vec3(.014,.012,.01),m.b);
 vec3 bl=vec3(0.); bl+=textureLod(tL,lu,1.).rgb*.55; bl+=textureLod(tL,lu,2.).rgb*.8; bl+=textureLod(tL,lu,3.).rgb*.9; bl+=textureLod(tL,lu,4.).rgb*.8;
 c+=(bl*.5*glow+E*expo*.012)*(1.-m.g*.93); c+=alb*h.g*(.8+1.5*h.g);
 vec3 x=max(c-.62,0.); c=min(c,.62)+.38*(1.-exp(-x/.38)); float over=max(max(x.r,x.g),x.b); c=mix(c,vec3(1.,.95,.8),.38*(1.-exp(-over*.4)));
 c=pow(c,vec3(1./2.2)); float r=fract(sin(dot(vec2(px),vec2(12.9898,78.233))+time)*43758.5453); c+=(r-.5)*.012; o=vec4(c,1.); }`;

  function start(canvas, opt) {
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'high-performance' });
    if (!gl || !gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) return null;
    const build = (vs, fs) => {
      const p = gl.createProgram();
      for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh)); gl.attachShader(p, sh); }
      gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
      const u = {}; for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) - 1; i >= 0; i--) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); }
      return { p, u };
    };
    const P = { paint: build(QUAD_VS, PAINT_FS), lamp: build(QUAD_VS, LAMP_FS), casc: build(FULL_VS, CASCADE_FS), show: build(FULL_VS, SHOW_FS) };
    const quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
    const inst = gl.createBuffer(), MAX = 2400, data = new Float32Array(MAX * 12);
    gl.bindBuffer(gl.ARRAY_BUFFER, inst); gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
    const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, inst);
    for (let i = 0; i < 3; i++) { gl.enableVertexAttribArray(i + 1); gl.vertexAttribPointer(i + 1, 4, gl.FLOAT, false, 48, i * 16); gl.vertexAttribDivisor(i + 1, 1); }
    const plain = gl.createVertexArray(); gl.bindVertexArray(plain); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const tex = (w, h, fmt, filter, mip) => {
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      if (w) gl.texStorage2D(gl.TEXTURE_2D, mip ? Math.floor(Math.log2(Math.max(w, h))) + 1 : 1, fmt, w, h);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : filter); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t;
    };
    const fbo = (...ts) => { const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); ts.forEach((t, i) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0)); gl.drawBuffers(ts.map((_, i) => gl.COLOR_ATTACHMENT0 + i)); return f; };
    const bind = (u, unit, t) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); if (u) gl.uniform1i(u, unit); };
    const upload = (cv, old) => {
      const t = old || gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cv); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t;
    };

    let T = null; // the frame's own textures, rebuilt when the size changes
    const LEVELS = 5;
    function size(W, H, scale, rc, sp) {
      if (T && T.W === W && T.H === H && T.scale === scale && T.rc === rc && T.sp === sp) return;
      if (T) { [T.a, T.h, T.m, T.l, T.c0, T.c1].forEach((t) => gl.deleteTexture(t)); [T.fg, T.fl, T.f0, T.f1].forEach((f) => gl.deleteFramebuffer(f)); }
      const w = Math.round(W * scale), h = Math.round(H * scale), step = sp * 16; canvas.width = w; canvas.height = h;
      const lw = Math.ceil(W / rc / step) * step, lh = Math.ceil(H / rc / step) * step, cw = lw / sp * 2, ch = lh / sp * 2;
      T = { W, H, scale, rc, sp, pw: w, ph: h, lw, lh, cw, ch };
      T.a = tex(w, h, gl.RGBA8, gl.NEAREST); T.h = tex(w, h, gl.RGBA8, gl.NEAREST); T.m = tex(w, h, gl.RGBA8, gl.NEAREST); T.fg = fbo(T.a, T.h, T.m);
      T.l = tex(lw, lh, gl.RGBA16F, gl.LINEAR, true); T.fl = fbo(T.l);
      T.c0 = tex(cw, ch, gl.RGBA16F, gl.LINEAR); T.f0 = fbo(T.c0); T.c1 = tex(cw, ch, gl.RGBA16F, gl.LINEAR); T.f1 = fbo(T.c1);
    }
    let n = 0;
    const put = (x, y, w, h, t, rot = 0, e = 1, op = 1, al = 1) => { if (n >= MAX) return; const i = n++ * 12; data[i] = x; data[i + 1] = y; data[i + 2] = w; data[i + 3] = h; data[i + 4] = t[0]; data[i + 5] = t[1]; data[i + 6] = t[2]; data[i + 7] = t[3]; data[i + 8] = rot; data[i + 9] = e; data[i + 10] = op; data[i + 11] = al; };
    const FULL = [0, 0, 1, 1];

    // one frame. tiles: [{y,h,w,A,H,M}] painted wall; sprites: [{x,y,w,h,uv,rot,e,op,al}]; atlas: {A,H,M}
    function frame(o) {
      const { y0, tiles, under, sprites, atlas } = o;
      n = 0; for (const t of tiles) put(t.w / 2, t.y + t.h / 2, t.w, t.h, FULL);
      const nt = n; for (const s of under) put(s.x, s.y, s.w, s.h, s.uv, s.rot, s.e, s.op, s.al);
      const nu = n; for (const s of sprites) put(s.x, s.y, s.w, s.h, s.uv, s.rot, s.e, s.op, s.al);
      gl.bindBuffer(gl.ARRAY_BUFFER, inst); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data.subarray(0, n * 12));
      gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(vao);
      const run = (prog, view, lamp) => {
        gl.useProgram(prog.p); gl.uniform4f(prog.u.view, ...view); gl.disable(gl.BLEND);
        gl.bindBuffer(gl.ARRAY_BUFFER, inst);
        const from = (i) => { for (let k = 0; k < 3; k++) gl.vertexAttribPointer(k + 1, 4, gl.FLOAT, false, 48, k * 16 + i * 48); };
        const walls = (only) => { gl.uniform1f(prog.u.only, only); tiles.forEach((t, i) => { bind(prog.u.tA, 0, t.A); bind(prog.u.tH, 1, t.H); bind(prog.u.tM, 2, t.M); from(i); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, 1); }); gl.uniform1f(prog.u.only, 0); };
        const things = (i, j) => { if (j <= i) return; gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); bind(prog.u.tA, 0, atlas.A); bind(prog.u.tH, 1, atlas.H); bind(prog.u.tM, 2, atlas.M); from(i); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, j - i); gl.disable(gl.BLEND); };
        walls(0); if (nu > nt) { things(nt, nu); walls(1); } things(nu, n); // the 6 passes behind the signs, in front of the wall
      };
      gl.clearColor(0, 0, 0, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, T.fg); gl.viewport(0, 0, T.pw, T.ph); gl.clear(gl.COLOR_BUFFER_BIT); run(P.paint, [0, y0, T.W, T.H], false);
      if (!o.keep) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, T.fl); gl.viewport(0, 0, T.lw, T.lh); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(P.lamp.p); gl.uniform1f(P.lamp.u.gain, opt.gain || 1); gl.uniform2f(P.lamp.u.win, ...o.win); run(P.lamp, [0, y0, T.lw * T.rc, T.lh * T.rc], true);
        gl.bindTexture(gl.TEXTURE_2D, T.l); gl.generateMipmap(gl.TEXTURE_2D);
        gl.bindVertexArray(plain); const C = P.casc; gl.useProgram(C.p); bind(C.u.tL, 0, T.l); gl.viewport(0, 0, T.cw, T.ch);
        gl.uniform2f(C.u.size, T.lw, T.lh); gl.uniform2f(C.u.upSize, T.cw, T.ch); gl.uniform1i(C.u.last, LEVELS - 1); gl.uniform1f(C.u.L0, 2 * T.sp);
        for (let i = LEVELS - 1; i >= 0; i--) { const to = i % 2 ? T.f1 : T.f0, up = i % 2 ? T.c0 : T.c1; gl.bindFramebuffer(gl.FRAMEBUFFER, to); bind(C.u.tUp, 1, up); gl.uniform1i(C.u.lvl, i); gl.uniform1f(C.u.sp, T.sp * 2 ** i); gl.uniform2i(C.u.ps, T.lw / (T.sp * 2 ** i), T.lh / (T.sp * 2 ** i)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
      }
      gl.bindVertexArray(plain); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, T.pw, T.ph); const U = P.show.u; gl.useProgram(P.show.p);
      bind(U.tA, 0, T.a); bind(U.tH, 1, T.h); bind(U.tM, 2, T.m); bind(U.tL, 3, T.l); bind(U.tC, 4, T.c0);
      gl.uniform2f(U.res, T.pw, T.ph); gl.uniform2f(U.lsize, T.lw, T.lh); gl.uniform2f(U.cps, T.lw / T.sp, T.lh / T.sp); gl.uniform2f(U.csize, T.cw, T.ch); gl.uniform1f(U.sp, T.sp);
      gl.uniform1f(U.rc, T.rc); gl.uniform1f(U.scale, T.scale); gl.uniform1f(U.expo, opt.expo || 1); gl.uniform1f(U.glow, opt.glow || 1); gl.uniform1f(U.time, o.time % 7); gl.uniform1f(U.y0, y0); gl.uniform2f(U.dark, ...(o.dark || [0, 0]));
      gl.uniform3f(U.amb, ...opt.amb); gl.uniform3f(U.cold, ...opt.cold); gl.uniform2f(U.zone, ...(o.zone || [1e9, 1e9])); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    return { gl, size, frame, upload, drop: (t) => gl.deleteTexture(t), get T() { return T; } };
  }
  window.LightWall = { start };
})();
