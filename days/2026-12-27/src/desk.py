# The desk: leather, brass, paper, pen, date stamp, ink bottle, blotter, lamp. Blender 5 (Cycles), 1 unit = 1 cm.
import bpy, math, os, sys, random
from mathutils import Vector, Matrix, Quaternion, noise
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from kit import *
from kit import _mat
H=os.path.dirname(os.path.abspath(__file__)); FONTS=os.path.join(H,'..','fonts')
BLUE='#2238c4'; TAN='#c67a3c'
def setup(w,h,samples,look='AgX - Medium High Contrast'):
    s=reset(); s.render.film_transparent=False; s.render.resolution_x=int(w*Q); s.render.resolution_y=int(h*Q)
    s.cycles.samples=samples; s.cycles.max_bounces=8; s.view_settings.look=look; s.cycles.use_adaptive_sampling=True; s.cycles.adaptive_threshold=.02
    try: s.cycles.denoising_use_gpu=True
    except Exception: pass
    s.render.use_persistent_data=True; return s
def leather(col=TAN,dark='#9a5524',grain=5.2,bump=.38,rough=.46,name='leather'):
    m,nt,b=_mat(name); N=nt.nodes.new; L=nt.links.new; tc=N('ShaderNodeTexCoord')
    n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=.09; n.inputs['Detail'].default_value=8; n.inputs['Roughness'].default_value=.62; L(tc.outputs['Object'],n.inputs['Vector'])
    r=N('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.28; r.color_ramp.elements[1].position=.70; r.color_ramp.elements[0].color=lin(dark); r.color_ramp.elements[1].color=lin(col); L(n.outputs[0],r.inputs[0])
    v=N('ShaderNodeTexVoronoi'); v.feature='DISTANCE_TO_EDGE'; v.inputs['Scale'].default_value=grain; v.inputs['Randomness'].default_value=1
    wn=N('ShaderNodeTexNoise'); wn.inputs['Scale'].default_value=3; wn.inputs['Detail'].default_value=4; L(tc.outputs['Object'],wn.inputs['Vector'])
    ad=N('ShaderNodeVectorMath'); ad.operation='MULTIPLY_ADD'; ad.inputs[1].default_value=(.28,.28,.28); L(wn.outputs[1],ad.inputs[0]); L(tc.outputs['Object'],ad.inputs[2]); L(ad.outputs[0],v.inputs['Vector'])
    mr=N('ShaderNodeMapRange'); mr.inputs[1].default_value=0; mr.inputs[2].default_value=.16; mr.interpolation_type='SMOOTHSTEP'; L(v.outputs[0],mr.inputs[0])
    mx=N('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=.22; L(r.outputs[0],mx.inputs[6]); L(mr.outputs[0],mx.inputs[7]); L(mx.outputs[2],b.inputs['Base Color'])
    f=N('ShaderNodeTexNoise'); f.inputs['Scale'].default_value=9; f.inputs['Detail'].default_value=6; L(tc.outputs['Object'],f.inputs['Vector'])
    ma=N('ShaderNodeMath'); ma.operation='MULTIPLY_ADD'; ma.inputs[1].default_value=.35; L(f.outputs[0],ma.inputs[0]); L(mr.outputs[0],ma.inputs[2])
    bp=N('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.03; L(ma.outputs[0],bp.inputs['Height']); L(bp.outputs[0],b.inputs['Normal'])
    b.inputs['Roughness'].default_value=rough; b.inputs['Coat Weight'].default_value=.12; b.inputs['Coat Roughness'].default_value=.35; return m
def brass(rough=.2,col='#d9a441',name='brass'):
    m,nt,b=_mat(name); N=nt.nodes.new; L=nt.links.new; b.inputs['Metallic'].default_value=1; b.inputs['Base Color'].default_value=lin(col)
    tc=N('ShaderNodeTexCoord'); n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=1.4; n.inputs['Detail'].default_value=9; L(tc.outputs['Object'],n.inputs['Vector'])
    mr=N('ShaderNodeMapRange'); mr.inputs[1].default_value=.35; mr.inputs[2].default_value=.7; mr.inputs[3].default_value=rough*.85; mr.inputs[4].default_value=rough*1.25; L(n.outputs[0],mr.inputs[0]); L(mr.outputs[0],b.inputs['Roughness'])
    return m
def tex_mat(img,name,mark=None,markcol='#a80a04',rough=.72):
    m,nt,b=_mat(name); N=nt.nodes.new; L=nt.links.new
    uv=N('ShaderNodeTexCoord'); t=N('ShaderNodeTexImage'); t.image=bpy.data.images.load(os.path.join(OUT,img)); L(uv.outputs['UV'],t.inputs[0]); src=t.outputs[0]; val=None
    if mark:
        k=N('ShaderNodeTexImage'); k.image=bpy.data.images.load(os.path.join(OUT,mark)); k.image.colorspace_settings.name='Non-Color'; L(uv.outputs['UV'],k.inputs[0])
        val=N('ShaderNodeValue'); val.name='MARK'; mu=N('ShaderNodeMath'); mu.operation='MULTIPLY'; L(k.outputs[0],mu.inputs[0]); L(val.outputs[0],mu.inputs[1])
        mx=N('ShaderNodeMix'); mx.data_type='RGBA'; L(mu.outputs[0],mx.inputs[0]); L(src,mx.inputs[6]); mx.inputs[7].default_value=lin(markcol); src=mx.outputs[2]
    L(src,b.inputs['Base Color']); b.inputs['Roughness'].default_value=rough; b.inputs['Subsurface Weight'].default_value=0
    tc=N('ShaderNodeTexCoord'); n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=14; n.inputs['Detail'].default_value=8; L(tc.outputs['Object'],n.inputs['Vector'])
    bp=N('ShaderNodeBump'); bp.inputs['Strength'].default_value=.12; bp.inputs['Distance'].default_value=.02; L(n.outputs[0],bp.inputs['Height']); L(bp.outputs[0],b.inputs['Normal'])
    return m,val
def turned(pts,n=7):
    """a smooth lathe profile through a few points"""
    q=[pts[0]]+list(pts)+[pts[-1]]; o=[]
    for i in range(1,len(q)-2):
        for j in range(n):
            t=j/n; o.append(tuple(max(0,.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3)) if k==0 else .5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3) for k,(a,b,c,d) in enumerate(zip(q[i-1],q[i],q[i+1],q[i+2]))))
    return o+[pts[-1]]
def paper(w,h,mat,z=.02,curl=((1,1,.0),),seed=1,name='paper',wave=.05,n=70,edge=.02):
    """a sheet centred on the origin; curl: (sx,sy,lift) per corner"""
    v=[];f=[];uv=[];nx=n;ny=int(n*h/w)
    for j in range(ny+1):
        for i in range(nx+1):
            a,b=i/nx,j/ny; x=(a-.5)*w; y=(b-.5)*h
            zz=z+wave*(noise.noise(Vector((a*2.2+seed,b*2.6,seed)))+.45)*(.25+.75*(4*(a-.5)**2+4*(b-.5)**2)/2)
            for sx,sy,l in curl:
                d=max(0,1-math.hypot((x-sx*w/2),(y-sy*h/2))/(.42*w)); zz+=l*d*d
            v.append((x,y,zz)); uv.append((a,b))
    for j in range(ny):
        for i in range(nx):
            a=j*(nx+1)+i; f.append((a,a+1,a+nx+2,a+nx+1))
    o=mesh(name,v,f,mat,True); u=o.data.uv_layers.new()
    for l in o.data.loops: u.data[l.index].uv=uv[l.vertex_index]
    s=o.modifiers.new('s','SOLIDIFY'); s.thickness=edge; s.offset=-1; return o
def group(name,objs,loc=(0,0,0)):
    e=bpy.data.objects.new(name,None); bpy.context.scene.collection.objects.link(e); e.location=loc
    for o in objs: o.parent=e
    return e
def pen(body='#2440d8'):
    """fountain pen, nib tip at the origin, barrel up along +z"""
    res=plain(body,.12,coat=1,name='resin'); go=brass(.16,'#e0b04c'); dk=plain('#0b0c12',.25,coat=.6,name='feed'); st=brass(.2,'#e9c878','nibgold'); o=[]
    # nib: a tongue bent round the axis
    v=[];f=[];n=36;m=16;Ln=2.35
    for i in range(n+1):
        t=i/n; z=t*Ln; w=.035+.47*math.sin(min(1,t*1.18)*math.pi/2)**1.25 if t<.72 else .035+.47*(1-.35*((t-.72)/.28)**1.6)
        for j in range(m+1):
            a=(j/m-.5)*2; th=a*w/.47*.95; R=.50; v.append((R*math.sin(th),-(R*math.cos(th)-R)-.02-.10*t+.13*(1-t)**2*0,z))
    for i in range(n):
        for j in range(m):
            q=i*(m+1)+j; f.append((q,q+1,q+m+2,q+m+1))
    nb=mesh('nib',v,f,st,True); s=nb.modifiers.new('s','SOLIDIFY'); s.thickness=.045; s.offset=0; o.append(nb)
    slit=box((-.012,.012),(-.075,-.02),(.05,1.35),dk,0); slit.rotation_euler=(.042,0,0); o.append(slit)
    o.append(sphere((0,-.125,1.38),.075,dk,(1,.6,1))); o.append(sphere((0,.0,.02),.045,plain('#c9ccd6',.15,1),(1,1,1.2)))
    o.append(lathe([(.02,.25),(.16,.5),(.30,1.2),(.36,2.3),(.36,2.6)],dk))
    o.append(lathe([(.0,2.2),(.40,2.2),(.43,2.28),(.45,2.5),(.47,3.6),(.52,4.6),(.55,4.9)],dk)); o.append(lathe([(.55,4.88),(.60,4.92),(.60,5.10),(.55,5.14)],go))
    o.append(lathe([(.57,5.12),(.62,5.3),(.67,7),(.68,8.6),(.665,8.9)],res)); o.append(lathe([(.665,8.88),(.72,8.92),(.72,9.1),(.70,9.14),(.70,9.22),(.72,9.26),(.72,9.34),(.67,9.38)],go))
    o.append(lathe([(.66,9.36),(.665,10.5),(.62,12.4),(.52,13.5),(.44,13.8)],res)); o.append(lathe([(.44,13.76),(.47,13.8),(.46,13.95),(.30,14.12),(0,14.18)],go))
    return group('PEN',o)
def drop():
    m,nt,b=_mat('ink'); b.inputs['Base Color'].default_value=lin('#1a2cc0'); b.inputs['Roughness'].default_value=.03; b.inputs['Coat Weight'].default_value=1; b.inputs['Coat Roughness'].default_value=.02
    pr=[(0,-1.0)]+[(math.sin(a)*1.0*(1-.0*a),-math.cos(a)) for a in [i*math.pi/22 for i in range(1,14)]]+[(.80,.62),(.55,1.05),(.32,1.45),(.14,1.8),(0,2.0)]
    o=lathe(pr,m,name='DROP'); o.modifiers.clear(); return o
def stamp(days=('27','28','29','30','31','1','2','3'),months=('DEC','JAN'),years=('2026','2027'),scale=1,specs=None,front=48):
    """date stamp. base centre at origin. three brass-and-enamel wheels in a sloping window turned to the reader"""
    br=brass(.24); br2=brass(.34,'#b98a35','brass2'); dk=plain('#15161c',.32,name='blk'); lac=plain('#2440d8',.14,coat=1,name='lacquer'); en=plain('#f3f3f0',.28,coat=.5,name='enamel'); red=plain('#c5281a',.35,name='rub'); o=[]
    W,D=6.3,4.3
    o.append(box((-W/2+.1,W/2-.1),(-D/2+.1,D/2-.1),(0,.32),red,.05)); o.append(box((-W/2,W/2),(-D/2,D/2),(.32,.95),br,.10))
    # side cheeks with a sloped front, made as an extruded outline
    prof=[(-D/2+.12,.95),(-D/2+.12,2.1),(-.62,4.35),(D/2-.25,4.35),(D/2-.12,3.9),(D/2-.12,.95)]
    def cheek(x0,x1,mat):
        n=len(prof); v=[(x0,y,z) for y,z in prof]+[(x1,y,z) for y,z in prof]; f=[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
        q=mesh('cheek',v,f,mat); b=q.modifiers.new('b','BEVEL'); b.width=.07; b.segments=3
        for p in q.data.polygons: p.use_smooth=True
        q.modifiers.new('w','WEIGHTED_NORMAL'); return q
    o+= [cheek(-W/2+.18,-W/2+.62,br),cheek(W/2-.62,W/2-.18,br)]
    o.append(box((-W/2+.5,W/2-.5),(-.35,D/2-.2),(.95,4.25),dk,.04)); o.append(box((-W/2+.5,W/2-.5),(-.62,D/2-.3),(4.2,4.62),br,.08))
    # bars of the window
    sl=Vector((0,-.62+D/2-.12,4.35-2.1)).normalized()
    a=box((-W/2+.45,W/2-.45),(-D/2+.14,-D/2+.42),(.95,1.55),br,.06); o.append(a)
    # wheels
    ax=(0,-.62,2.55); R=1.42; dr={}
    specs=specs or [('D',-2.44,-1.10,days,.94),('M',-.98,.86,months,.74),('Y',.98,2.44,years,.56)]
    for k,x0,x1,labs,size in specs:
        e=bpy.data.objects.new('DRUM_'+k,None); bpy.context.scene.collection.objects.link(e); e.location=((x0+x1)/2,ax[1],ax[2]); w=x1-x0; n=8
        c=[lathe([(0,-w/2),(R-.10,-w/2),(R,-w/2+.07),(R,w/2-.07),(R-.10,w/2),(0,w/2)],en,seg=96)]; c[0].rotation_euler=(0,math.pi/2,0)
        for s_ in (-1,1):
            for q in range(24):
                an=q*2*math.pi/24; t=box((-.03,.03),(-.05,.05),(-.03,.05),br2,.01); t.location=(s_*(w/2-.02),-math.sin(an)*(R-.02),math.cos(an)*(R-.02)); t.rotation_euler=(an,0,0); c.append(t)
        for q in range(n):
            lab=labs[q%len(labs)] if len(labs)>=n or k!='D' else (labs[q] if q<len(labs) else '')
            if not lab: continue
            cu=bpy.data.curves.new('t','FONT'); cu.body=lab; cu.size=size; cu.align_x='CENTER'; cu.align_y='CENTER'; cu.extrude=.012; cu.font=bpy.data.fonts.load(os.path.join(FONTS,'besley-800.ttf'),check_existing=True); cu.materials.append(dk)
            t=bpy.data.objects.new('T_%s_%d'%(k,q),cu); bpy.context.scene.collection.objects.link(t)
            th=q*2*math.pi/n                     # label q sits at angle th behind the front
            # front direction = towards reader and up, 45 degrees
            t.rotation_euler=(math.radians(front)-th,0,0); an=math.radians(front)-th
            t.location=(0,-math.sin(an)*(R+.004),math.cos(an)*(R+.004)); c.append(t)
        for q in c: q.parent=e
        dr[k]=e; o.append(e)
    # neck and handle
    o.append(lathe([(0,4.5),(1.05,4.55),(1.10,4.7),(.62,4.9),(.52,5.3),(.55,5.9),(.86,6.1),(.86,6.35),(.7,6.45)],br)); o.append(lathe(turned([(.7,6.4),(.95,6.6),(1.02,7.1),(.86,7.9),(.92,8.7),(1.35,9.6),(1.62,10.4),(1.55,11.2),(1.05,11.8),(.4,12.0),(0,12.02)]),lac)); o.append(lathe([(.93,8.5),(1.0,8.55),(1.02,8.7),(.97,8.8)],br))
    g=group('STAMP',o); g.scale=(scale,)*3; return g,dr
def turn(dr,k,pos,n=8): dr[k].rotation_euler=(pos*2*math.pi/n,0,0)      # pos counts labels, may be fractional
def bottle(loc,cap=True):
    gl=plain('#eef3ff',.02,name='glass',trans=1,ior=1.48); ik=plain('#1626b4',.05,coat=1,name='inkb'); br=brass(.22); o=[]
    o.append(lathe([(0,.05),(1.9,.05),(2.25,.3),(2.35,1.0),(2.3,2.2),(1.9,3.0),(1.1,3.35),(1.0,3.5),(1.0,4.1),(.86,4.12),(.84,3.45),(1.0,3.22),(1.75,2.88),(2.12,2.15),(2.17,1.0),(2.05,.45),(1.8,.28),(0,.28)],gl))
    o.append(lathe([(0,.285),(1.79,.285),(2.045,.46),(2.16,1.0),(2.11,2.05),(2.02,2.3),(0,2.3)],ik)); o.append(lathe([(1.0,3.55),(1.1,3.58),(1.1,3.75),(1.0,3.78)],br))
    lab=box((-1.0,1.0),(-2.40,-2.33),(.9,1.9),plain('#f4f4f2',.6),.02); o.append(lab)
    t=text('Ink',(0,-2.41,1.2),.72,plain(BLUE,.6),align='CENTER',extrude=.003); t.data.font=bpy.data.fonts.load(os.path.join(FONTS,'besley-800.ttf'),check_existing=True); o.append(t)
    if cap:
        c=lathe([(0,1.05),(.9,1.05),(1.2,.95),(1.28,.8),(1.28,.08),(1.15,0),(0,0)],br,loc=(3.6,-1.2,0)); o.append(c)
    return group('BOTTLE',o,loc)
def blotter(loc,rz):
    wd=wood('#5a2c14','#2c1208',.28,.5); br=brass(.2); o=[]; v=[];f=[];n=40;R=9.0;L=13.5;W=5.6
    pap=paint('#d9d6ee',rough=.95,var=.04,bump=.2,scale=3,name='blot')
    def arc(r,z0,mat,w,th):
        v=[];f=[];a0=math.asin(L/2/R)
        for i in range(n+1):
            a=-a0+2*a0*i/n
            for rr in (r,r-th):
                for y in (-w/2,w/2): v.append((rr*math.sin(a),y,z0-rr*math.cos(a)))
        for i in range(n):
            q=i*4; f+=[(q,q+1,q+5,q+4),(q+2,q+6,q+7,q+3),(q,q+4,q+6,q+2),(q+1,q+3,q+7,q+5)]
        f+=[(0,2,3,1),(n*4,n*4+1,n*4+3,n*4+2)]; m=mesh('arc',v,f,mat,True); m.modifiers.new('e','EDGE_SPLIT').split_angle=.6; return m
    o.append(arc(R,R+.02,pap,W-.2,.16)); o.append(arc(R-.16,R+.02,wd,W,.55)); 
    top=box((-L/2+.5,L/2-.5),(-W/2+.15,W/2-.15),(2.9,3.35),wd,.14); o.append(top); o.append(box((-L/2+1.2,L/2-1.2),(-W/2+.6,W/2-.6),(1.1,2.95),wd,.1))
    o.append(lathe(turned([(0,3.3),(1.0,3.35),(1.05,3.5),(.45,3.7),(.42,4.1),(.95,4.6),(1.15,5.2),(.95,5.8),(.4,6.05),(0,6.08)]),br)); g=group('BLOTTER',o,loc); g.rotation_euler=(0,0,rz); return g
def lamp(loc,on=1,rz=0,col='#ffce8f',tilt=0):
    """a brass desk lamp with a dome shade"""
    br=brass(.2); inn=plain('#fff4df',.5,name='inner'); o=[]
    o.append(lathe([(0,.02),(6.2,.02),(6.3,.3),(5.6,.9),(2.2,1.4),(1.0,2.2),(.75,3.2),(.62,4),(.62,30),(.9,30.3),(.9,31.2),(0,31.4)],br))
    sh=lathe([(8.4,-4.6),(8.6,-4.55),(8.5,-4.2),(7.9,-1.6),(6.2,.7),(3.6,2.0),(1.2,2.5),(1.1,3.3),(0,3.4)],br); sh2=lathe([(8.3,-4.5),(7.75,-1.65),(6.05,.55),(3.5,1.8),(0,2.2)],inn)
    bulb=sphere((0,0,-1.6),1.5,emit(col,38*on if on else .02,'bulb')); hd=group('HEAD',[sh,sh2,bulb],(0,-7,30)); hd.rotation_euler=(math.radians(tilt),0,0)
    arm=tube([(0,0,30.6),(0,-3,33.2),(0,-6.6,33.4),(0,-7,32.6)],.45,br,kind='NURBS'); g=group('LAMP',o+[hd,arm],loc); g.rotation_euler=(0,0,rz); return g
def look(loc,at,lens,fstop=None,focus=None,shift=(0,0),ortho=None):
    c=bpy.data.cameras.new('cam'); o=bpy.data.objects.new('cam',c); s=bpy.context.scene; s.collection.objects.link(o); s.camera=o
    o.location=loc; o.rotation_euler=(Vector(at)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); c.lens=lens; c.sensor_width=36; c.sensor_fit='HORIZONTAL'; c.clip_start=.5; c.clip_end=4000; c.shift_x,c.shift_y=shift
    if fstop: c.dof.use_dof=True; c.dof.aperture_fstop=fstop; c.dof.focus_distance=(Vector(focus)-Vector(loc)).length if focus else (Vector(at)-Vector(loc)).length
    return o
def video(name,crf='MEDIUM',gop=24):
    s=bpy.context.scene; i=s.render.image_settings; i.media_type='VIDEO'; i.color_mode='RGB'; f=s.render.ffmpeg; f.format='MPEG4'; f.codec='H264'; f.constant_rate_factor=crf; f.ffmpeg_preset='GOOD'; f.gopsize=gop; f.audio_codec='NONE'; s.render.filepath=os.path.join(OUT,name+'.mp4')
def still(name,exposure=0): render(name,exposure)
