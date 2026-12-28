import bpy, math, random, sys, os
from mathutils import Vector, noise
import bmesh
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','out')
ARGS=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
Q=float(os.environ.get('Q','1'))     # 0.4 = quick draft
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene
    s.render.engine='CYCLES'
    p=bpy.context.preferences.addons['cycles'].preferences
    p.compute_device_type='OPTIX'; p.get_devices()
    for d in p.devices: d.use=(d.type=='OPTIX')
    s.cycles.device='GPU'
    s.cycles.use_denoising=True
    try: s.cycles.denoiser='OPTIX' if os.environ.get('DN')=='O' else 'OPENIMAGEDENOISE'
    except Exception as e: print('dn',e)
    s.cycles.samples=int(400*Q) if Q>=1 else 96
    s.cycles.max_bounces=10; s.cycles.transparent_max_bounces=24
    s.cycles.caustics_reflective=False
    s.cycles.sample_clamp_indirect=6
    s.render.film_transparent=True
    s.view_settings.view_transform='AgX'
    try: s.view_settings.look='AgX - Medium High Contrast'
    except Exception as e: print(e)
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True
    return s
def lin(c):
    if isinstance(c,str):
        c=c.lstrip('#'); c=c if len(c)==6 else ''.join(q*2 for q in c); c=[int(c[i:i+2],16)/255 for i in (0,2,4)]
    return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c[:3])+(1,)
def world(col,strength,top=None):
    w=bpy.context.scene.world; nt=w.node_tree; nt.nodes.clear()
    o=nt.nodes.new('ShaderNodeOutputWorld'); b=nt.nodes.new('ShaderNodeBackground')
    b.inputs[1].default_value=strength
    if top:
        tc=nt.nodes.new('ShaderNodeTexCoord'); sx=nt.nodes.new('ShaderNodeSeparateXYZ'); r=nt.nodes.new('ShaderNodeValToRGB')
        stops=top if isinstance(top,list) else [(0,col),(.6,top)]
        r.color_ramp.elements[0].position=stops[0][0]; r.color_ramp.elements[0].color=lin(stops[0][1])
        r.color_ramp.elements[1].position=stops[-1][0]; r.color_ramp.elements[1].color=lin(stops[-1][1])
        for pos,c in stops[1:-1]:
            e=r.color_ramp.elements.new(pos); e.color=lin(c)
        nt.links.new(tc.outputs['Generated'],sx.inputs[0]); nt.links.new(sx.outputs['Z'],r.inputs[0]); nt.links.new(r.outputs[0],b.inputs[0])
    else: b.inputs[0].default_value=lin(col)
    nt.links.new(b.outputs[0],o.inputs[0]); return b
def _mat(name):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree
    b=nt.nodes.get('Principled BSDF'); return m,nt,b
def paint(col,rough=.38,var=.10,bump=.12,scale=9,stretch=(1,1,1),wear=0,wearcol='#8a7a66',coat=0,name='paint',metal=0,sss=0):
    m,nt,b=_mat(name); N=nt.nodes.new; L=nt.links.new
    tc=N('ShaderNodeTexCoord'); mp=N('ShaderNodeMapping'); mp.inputs['Scale'].default_value=stretch; L(tc.outputs['Object'],mp.inputs[0])
    n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=scale; n.inputs['Detail'].default_value=8; L(mp.outputs[0],n.inputs['Vector'])
    r=N('ShaderNodeValToRGB'); c=lin(col)
    r.color_ramp.elements[0].position=.3; r.color_ramp.elements[1].position=.72
    r.color_ramp.elements[0].color=tuple(x*(1-var) for x in c[:3])+(1,); r.color_ramp.elements[1].color=tuple(min(1,x*(1+var)) for x in c[:3])+(1,)
    L(n.outputs[0],r.inputs[0]); src=r.outputs[0]
    if wear:
        bv=N('ShaderNodeBevel'); bv.inputs[0].default_value=.012; bv.samples=6
        g=N('ShaderNodeNewGeometry'); d=N('ShaderNodeVectorMath'); d.operation='DOT_PRODUCT'
        L(bv.outputs[0],d.inputs[0]); L(g.outputs['Normal'],d.inputs[1])
        n3=N('ShaderNodeTexNoise'); n3.inputs['Scale'].default_value=26; n3.inputs['Detail'].default_value=9; L(tc.outputs['Object'],n3.inputs['Vector'])
        ma=N('ShaderNodeMath'); ma.operation='SUBTRACT'; ma.inputs[0].default_value=1; L(d.outputs['Value'],ma.inputs[1])
        mb=N('ShaderNodeMath'); mb.operation='MULTIPLY'; L(ma.outputs[0],mb.inputs[0]); L(n3.outputs[0],mb.inputs[1])
        rr=N('ShaderNodeValToRGB'); rr.color_ramp.elements[0].position=.10/wear; rr.color_ramp.elements[1].position=.13/wear; L(mb.outputs[0],rr.inputs[0])
        mx=N('ShaderNodeMix'); mx.data_type='RGBA'; L(rr.outputs[0],mx.inputs[0]); L(src,mx.inputs[6]); mx.inputs[7].default_value=lin(wearcol); src=mx.outputs[2]
    L(src,b.inputs['Base Color'])
    b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if coat: b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.12
    if sss: b.inputs['Subsurface Weight'].default_value=sss; b.inputs['Subsurface Radius'].default_value=(.02,.01,.006)
    n2=N('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=scale*7; n2.inputs['Detail'].default_value=6; L(mp.outputs[0],n2.inputs['Vector'])
    bp=N('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.01; L(n2.outputs[0],bp.inputs['Height']); L(bp.outputs[0],b.inputs['Normal'])
    return m
def plaster(col,bump=.18,var=.05,name='plaster',rough=.8): return paint(col,rough=rough,var=var,bump=bump,scale=2.2,name=name)
def plain(col,rough=.5,metal=0,name='plain',trans=0,ior=1.45,coat=0,alpha=1):
    m,nt,b=_mat(name); b.inputs['Base Color'].default_value=lin(col); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if trans: b.inputs['Transmission Weight'].default_value=trans; b.inputs['IOR'].default_value=ior
    if coat: b.inputs['Coat Weight'].default_value=coat
    if alpha<1: b.inputs['Alpha'].default_value=alpha
    return m
def wood(col,dark,rough=.45,scale=1,axis='x',name='wood',bump=.15):
    m,nt,b=_mat(name); N=nt.nodes.new; L=nt.links.new
    tc=N('ShaderNodeTexCoord'); mp=N('ShaderNodeMapping'); s={'x':(1.2,22,22),'y':(22,1.2,22),'z':(22,22,1.2)}[axis]; mp.inputs['Scale'].default_value=[v*scale for v in s]
    L(tc.outputs['Object'],mp.inputs[0])
    n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=1.6; n.inputs['Detail'].default_value=9; n.inputs['Distortion'].default_value=1.2; L(mp.outputs[0],n.inputs['Vector'])
    r=N('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.34; r.color_ramp.elements[1].position=.66; r.color_ramp.elements[0].color=lin(dark); r.color_ramp.elements[1].color=lin(col)
    L(n.outputs[0],r.inputs[0]); L(r.outputs[0],b.inputs['Base Color']); b.inputs['Roughness'].default_value=rough
    bp=N('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.004; L(n.outputs[0],bp.inputs['Height']); L(bp.outputs[0],b.inputs['Normal'])
    return m
def fabric(col,trans=.35,rough=.9,name='fabric',weave=900,col2=None,stripe=None):
    m,nt,b=_mat(name); N=nt.nodes.new; L=nt.links.new
    o=nt.nodes.get('Material Output'); d=N('ShaderNodeBsdfDiffuse'); t=N('ShaderNodeBsdfTranslucent'); mx=N('ShaderNodeMixShader'); mx.inputs[0].default_value=trans
    c=lin(col); src=None
    if stripe:
        uv=N('ShaderNodeTexCoord'); sx=N('ShaderNodeSeparateXYZ'); L(uv.outputs['UV'],sx.inputs[0])
        ma=N('ShaderNodeMath'); ma.operation='MULTIPLY'; ma.inputs[1].default_value=stripe[1]; L(sx.outputs[stripe[2] if len(stripe)>2 else 'X'],ma.inputs[0])
        fr=N('ShaderNodeMath'); fr.operation='FRACT'; L(ma.outputs[0],fr.inputs[0])
        gt=N('ShaderNodeMath'); gt.operation='GREATER_THAN'; gt.inputs[1].default_value=stripe[3] if len(stripe)>3 else .7; L(fr.outputs[0],gt.inputs[0])
        mc=N('ShaderNodeMix'); mc.data_type='RGBA'; L(gt.outputs[0],mc.inputs[0]); mc.inputs[6].default_value=c; mc.inputs[7].default_value=lin(stripe[0]); src=mc.outputs[2]
    for s in (d,t):
        if src: L(src,s.inputs[0])
        else: s.inputs[0].default_value=c
    tc=N('ShaderNodeTexCoord'); w=N('ShaderNodeTexNoise'); w.inputs['Scale'].default_value=weave; L(tc.outputs['Object'],w.inputs['Vector'])
    bp=N('ShaderNodeBump'); bp.inputs['Strength'].default_value=.35; bp.inputs['Distance'].default_value=.002; L(w.outputs[0],bp.inputs['Height'])
    L(bp.outputs[0],d.inputs['Normal']); L(d.outputs[0],mx.inputs[1]); L(t.outputs[0],mx.inputs[2]); L(mx.outputs[0],o.inputs[0])
    return m
def emit(col,strength,name='emit',camera_only=False):
    m,nt,b=_mat(name); nt.nodes.clear(); o=nt.nodes.new('ShaderNodeOutputMaterial'); e=nt.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value=lin(col); e.inputs[1].default_value=strength
    nt.links.new(e.outputs[0],o.inputs[0]); return m
def link(o,mat=None,smooth=False):
    bpy.context.scene.collection.objects.link(o)
    if mat is not None: o.data.materials.append(mat)
    if smooth and o.type=='MESH':
        for p in o.data.polygons: p.use_smooth=True
    return o
def mesh(name,v,f,mat=None,smooth=False):
    me=bpy.data.meshes.new(name); me.from_pydata(v,[],f); me.update(); return link(bpy.data.objects.new(name,me),mat,smooth)
def box(x,y,z,mat,bevel=.004,name='box',seg=3):
    (x0,x1),(y0,y1),(z0,z1)=x,y,z
    v=[(x0,y0,z0),(x1,y0,z0),(x1,y1,z0),(x0,y1,z0),(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)]
    f=[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]
    o=mesh(name,v,f,mat)
    if bevel:
        b=o.modifiers.new('b','BEVEL'); b.width=min(bevel,.49*min(x1-x0,y1-y0,z1-z0)); b.segments=seg; b.limit_method='NONE'
        for p in o.data.polygons: p.use_smooth=True
        try: o.modifiers.new('wn','WEIGHTED_NORMAL').keep_sharp=True
        except Exception: pass
    return o
def lathe(profile,mat,loc=(0,0,0),seg=72,name='lathe',smooth=True):
    v=[];f=[]
    for i in range(seg):
        a=2*math.pi*i/seg
        for r,z in profile: v.append((r*math.cos(a),r*math.sin(a),z))
    n=len(profile)
    for i in range(seg):
        j=(i+1)%seg
        for k in range(n-1): f.append((i*n+k,j*n+k,j*n+k+1,i*n+k+1))
    o=mesh(name,v,f,mat,smooth); o.location=loc
    if smooth:
        e=o.modifiers.new('e','EDGE_SPLIT'); e.split_angle=math.radians(50)
    return o
def tube(pts,r,mat,name='tube',cyclic=False,res=4,radii=None,kind='POLY'):
    c=bpy.data.curves.new(name,'CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=res; c.use_fill_caps=True
    if kind=='NURBS':
        s=c.splines.new('NURBS'); s.points.add(len(pts)-1)
        for p,q in zip(s.points,pts): p.co=(*q,1)
        s.use_endpoint_u=True; s.order_u=3; s.resolution_u=8
        P=s.points
    else:
        s=c.splines.new('POLY'); s.points.add(len(pts)-1); P=s.points
        for p,q in zip(P,pts): p.co=(*q,1)
    s.use_smooth=True; s.use_cyclic_u=cyclic
    if radii:
        for p,q in zip(P,radii): p.radius=q
    o=bpy.data.objects.new(name,c); c.materials.append(mat); bpy.context.scene.collection.objects.link(o); return o
def sphere(loc,r,mat,scale=(1,1,1),name='s',seg=48):
    bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=seg,v_segments=seg//2,radius=r); me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    o=link(bpy.data.objects.new(name,me),mat,True); o.location=loc; o.scale=scale; return o
def cloth(x0,x1,z0,z1,y,mat,folds=9,depth=.035,seed=1,gather=0,nx=260,nz=90,hem=.0,phase=0,sway=0,name='curtain',thick=0):
    """hanging curtain. gather>0 pinches towards x0 at the bottom, sway pushes the hem into the room"""
    v=[];f=[];uv=[]
    for j in range(nz+1):
        t=j/nz                                  # 0 top .. 1 hem
        for i in range(nx+1):
            s=i/nx
            w=(x1-x0)*(1-gather*math.sin(min(1,t*1.15)*math.pi/2)**2)
            ph=s*folds*2*math.pi+seed
            wob=noise.noise(Vector((s*4+seed,t*1.6,seed)))
            wob2=noise.noise(Vector((s*11+seed,t*3.0+7,seed)))
            d=depth*(.55+.6*t)*(math.sin(ph+wob*2.4*t)+.35*math.sin(2.3*ph+wob2*3))
            x=x0+w*s+.012*wob*t
            yy=y+d-sway*(t**1.7)*(1+.35*math.sin(s*5+phase)+.2*math.sin(t*6-phase))-.006*wob2
            z=z1+(z0-z1)*t+sway*.35*t*t*(.6+.4*math.sin(s*4+phase))+hem*math.sin(ph)*t
            v.append((x,yy,z)); uv.append((s,t))
    for j in range(nz):
        for i in range(nx):
            a=j*(nx+1)+i; f.append((a,a+1,a+nx+2,a+nx+1))
    o=mesh(name,v,f,mat,True); ul=o.data.uv_layers.new()
    for l in o.data.loops: ul.data[l.index].uv=uv[l.vertex_index]
    return o
def cam(width,cx,cz,dist,res,y=0,vis=True,fstop=None,focus=None):
    s=bpy.context.scene; c=bpy.data.cameras.new('cam'); o=bpy.data.objects.new('cam',c); s.collection.objects.link(o)
    s.camera=o; s.render.resolution_x,s.render.resolution_y=[int(r*(Q if Q<1 else 1)) for r in res]
    c.sensor_fit='HORIZONTAL'; c.sensor_width=36; c.lens=36*dist/width; c.clip_end=5000; c.clip_start=.02
    o.rotation_euler=(math.pi/2,0,0); o.location=(cx[1],y-dist,cz[1])     # (aim, eye) pairs: lens shift keeps lines upright
    c.shift_x=(cx[0]-cx[1])/width
    c.shift_y=(cz[0]-cz[1])/width
    if fstop: c.dof.use_dof=True; c.dof.aperture_fstop=fstop; c.dof.focus_distance=focus or dist
    return o
def area(loc,rot,size,energy,col,name='area',spread=None,cam_vis=False,sizey=None):
    l=bpy.data.lights.new(name,'AREA'); l.energy=energy; l.color=lin(col)[:3]; l.size=size
    if sizey: l.shape='RECTANGLE'; l.size_y=sizey
    if spread: l.spread=math.radians(spread)
    o=bpy.data.objects.new(name,l); o.location=loc; o.rotation_euler=[math.radians(a) for a in rot]; bpy.context.scene.collection.objects.link(o); o.visible_camera=cam_vis; return o
def point(loc,r,energy,col,name='point'):
    l=bpy.data.lights.new(name,'POINT'); l.energy=energy; l.color=lin(col)[:3]; l.shadow_soft_size=r
    o=bpy.data.objects.new(name,l); o.location=loc; bpy.context.scene.collection.objects.link(o); o.visible_camera=False; return o
def sun(rot,energy,col,angle=1,name='sun'):
    l=bpy.data.lights.new(name,'SUN'); l.energy=energy; l.color=lin(col)[:3]; l.angle=math.radians(angle)
    o=bpy.data.objects.new(name,l); o.rotation_euler=[math.radians(a) for a in rot]; bpy.context.scene.collection.objects.link(o); return o
def wall_with_hole(x0,x1,z0,z1,holes,mat,thick=.2,revealmat=None,name='wall'):
    """wall in the plane y=0, going back to y=thick, with rectangular holes [(x0,x1,z0,z1)]"""
    xs=sorted({x0,x1,*[h[0] for h in holes],*[h[1] for h in holes]}); zs=sorted({z0,z1,*[h[2] for h in holes],*[h[3] for h in holes]})
    for a,b in zip(xs,xs[1:]):
        for c,d in zip(zs,zs[1:]):
            mx,mz=(a+b)/2,(c+d)/2
            if any(h[0]<mx<h[1] and h[2]<mz<h[3] for h in holes): continue
            o=mesh(name,[(a,0,c),(b,0,c),(b,0,d),(a,0,d)],[(0,1,2,3)],mat)
    r=revealmat or mat
    for h in holes:
        a,b,c,d=h
        for q in ([(a,0,c),(a,thick,c),(a,thick,d),(a,0,d)],[(b,0,c),(b,thick,c),(b,thick,d),(b,0,d)],[(a,0,d),(b,0,d),(b,thick,d),(a,thick,d)],[(a,0,c),(b,0,c),(b,thick,c),(a,thick,c)]): mesh('rev',q,[(0,1,2,3)],r)
        # rounded plaster edge
def room(x0,x1,z0,z1,depth,wallmat,floormat,ceil=None,back=True):
    c=ceil or wallmat
    mesh('floor',[(x0,-depth,z0),(x1,-depth,z0),(x1,0,z0),(x0,0,z0)],[(0,1,2,3)],floormat)
    mesh('ceil',[(x0,-depth,z1),(x1,-depth,z1),(x1,0,z1),(x0,0,z1)],[(0,1,2,3)],c)
    mesh('l',[(x0,-depth,z0),(x0,0,z0),(x0,0,z1),(x0,-depth,z1)],[(0,1,2,3)],wallmat)
    mesh('r',[(x1,-depth,z0),(x1,0,z0),(x1,0,z1),(x1,-depth,z1)],[(0,1,2,3)],wallmat)
    if back: mesh('b',[(x0,-depth,z0),(x1,-depth,z0),(x1,-depth,z1),(x0,-depth,z1)],[(0,1,2,3)],wallmat)
def sash(x0,x1,z0,z1,y,mat,w=.055,d=.045,muntx=(),muntz=(),mw=.026,putty=None,bevel=.006):
    """a wooden sash with a moulded inner edge; y is its front face"""
    box((x0,x0+w),(y,y+d),(z0,z1),mat,bevel); box((x1-w,x1),(y,y+d),(z0,z1),mat,bevel)
    box((x0+w,x1-w),(y+.0005,y+d),(z1-w,z1),mat,bevel); box((x0+w,x1-w),(y+.0005,y+d),(z0,z0+w*1.15),mat,bevel)
    a,b,c,e=x0+w,x1-w,z0+w*1.15,z1-w; t=.009
    # inner bead
    for q in (((a,a+t),(c,e)),((b-t,b),(c,e))): box(q[0],(y+.012,y+d),q[1],mat,.003)
    for q in (((a,b),(c,c+t)),((a,b),(e-t,e))): box(q[0],(y+.0125,y+d),q[1],mat,.003)
    for mx in muntx: box((mx-mw/2,mx+mw/2),(y+.006,y+d),(c,e),mat,.005)
    for mz in muntz: box((a,b),(y+.0065,y+d),(mz-mw/2,mz+mw/2),mat,.005)
    return (a+t,b-t,c+t,e-t)
def render(name,exposure=0,fmt='PNG'):
    s=bpy.context.scene; s.view_settings.exposure=exposure
    im=s.render.image_settings; im.file_format=fmt; im.color_mode='RGBA' if s.render.film_transparent else 'RGB'
    s.render.filepath=os.path.join(OUT,name+'.'+fmt.lower()); bpy.ops.render.render(write_still=True); print('WROTE',name,flush=True)
def show(objs,on):
    for o in objs: o.hide_render=not on
def rrect(x0,x1,z0,z1,r,n=14):
    p=[]
    for cx,cz,a0 in ((x1-r,z1-r,0),(x0+r,z1-r,90),(x0+r,z0+r,180),(x1-r,z0+r,270)):
        for i in range(n+1):
            a=math.radians(a0+90*i/n); p.append((cx+r*math.cos(a),cz+r*math.sin(a)))
    return p
def plate(outer,holes,y0,depth,mat,bevel=.004,res=4,name='plate'):
    """a flat plate in the window plane with holes; loops are lists of (x,z); front face at y0"""
    c=bpy.data.curves.new(name,'CURVE'); c.dimensions='2D'; c.fill_mode='BOTH'; c.extrude=max(0,depth/2-bevel); c.bevel_depth=bevel; c.bevel_resolution=res; c.offset=-bevel
    for l in [outer]+holes:
        s=c.splines.new('POLY'); s.points.add(len(l)-1); s.use_cyclic_u=True
        for p,q in zip(s.points,l): p.co=(q[0],q[1],0,1)
    c.materials.append(mat); o=bpy.data.objects.new(name,c); bpy.context.scene.collection.objects.link(o); o.rotation_euler=(math.pi/2,0,0); o.location=(0,y0+depth/2,0); return o
def text(s,loc,size,mat,font='bahnschrift.ttf',align='LEFT',extrude=0,rot=(90,0,0),spacing=1):
    c=bpy.data.curves.new('t','FONT'); c.body=s; c.size=size; c.align_x=align; c.extrude=extrude; c.space_character=spacing
    try: c.font=bpy.data.fonts.load('C:/Windows/Fonts/'+font,check_existing=True)
    except Exception as e: print(e)
    c.materials.append(mat); o=bpy.data.objects.new('t',c); bpy.context.scene.collection.objects.link(o); o.location=loc; o.rotation_euler=[math.radians(a) for a in rot]; return o
