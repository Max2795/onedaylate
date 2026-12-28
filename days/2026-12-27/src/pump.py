# Outside the station: the new pump bolted down, four fluid lines not yet connected (they are drawn live on the page).
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from desk import *
from kit import _mat
VIEW=ARGS[0]; SIZE={'wide':(2100,1180),'tall':(1100,1240)}[VIEW]
s=setup(*SIZE,int(os.environ.get('SPP','200'))); world('#0b1350',.35); s.cycles.max_bounces=10
def cloth_m(col='#eef0f2',quilt=.62,name='blanket',cr=.5):
    m,nt,b=_mat(name); N=nt.nodes.new; L=nt.links.new; tc=N('ShaderNodeTexCoord'); b.inputs['Base Color'].default_value=lin(col); b.inputs['Roughness'].default_value=.62
    n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=.55; n.inputs['Detail'].default_value=6; n.inputs['Distortion'].default_value=1.4; L(tc.outputs['Object'],n.inputs['Vector'])
    f=N('ShaderNodeTexNoise'); f.inputs['Scale'].default_value=30; L(tc.outputs['Object'],f.inputs['Vector']); a=N('ShaderNodeMath'); a.operation='MULTIPLY_ADD'; a.inputs[1].default_value=.05; L(f.outputs[0],a.inputs[0]); L(n.outputs[0],a.inputs[2])
    bp=N('ShaderNodeBump'); bp.inputs['Strength'].default_value=cr; bp.inputs['Distance'].default_value=.55; L(a.outputs[0],bp.inputs['Height']); L(bp.outputs[0],b.inputs['Normal']); return m
def foil():
    m,nt,b=_mat('foil'); N=nt.nodes.new; L=nt.links.new; tc=N('ShaderNodeTexCoord'); b.inputs['Metallic'].default_value=1; b.inputs['Base Color'].default_value=lin('#e0a03a'); b.inputs['Roughness'].default_value=.22
    v=N('ShaderNodeTexNoise'); v.inputs['Scale'].default_value=.55; v.inputs['Detail'].default_value=3; v.inputs['Distortion'].default_value=2.2; L(tc.outputs['Object'],v.inputs['Vector']); bp=N('ShaderNodeBump'); bp.inputs['Strength'].default_value=.8; bp.inputs['Distance'].default_value=1.3; L(v.outputs[0],bp.inputs['Height']); L(bp.outputs[0],b.inputs['Normal']); return m
wh=cloth_m(); al=plain('#c9ced8',.38,.55,name='alu'); al2=plain('#8d95a6',.42,.5,name='alu2'); go=foil(); yel=plain('#e8a81c',.4,name='rail'); dk=plain('#1a1c22',.5,name='dk'); blu=plain('#2440d8',.3,coat=.5,name='port'); rd=plain('#c5140a',.4)
def rbox(x,y,z,mat,b=.35,puff=0): return box(x,y,z,mat,b,seg=6)
def strut(a,b,r,mat): return tube([a,b],r,mat,res=6)
# the truss running behind everything
X0,X1=-46,46
for y,z in ((9,14.5),(9,-3.5),(17,14.5),(17,-3.5)): strut((X0,y,z),(X1,y,z),.7,al)
for i in range(12):
    x=X0+i*8.4
    for y in (9,17): strut((x,y,-3.5),(x,y,14.5),.45,al); strut((x,y,-3.5),(x+8.4,y,14.5) if i%2 else (x+8.4,y,-3.5),.35,al2) ; strut((x,y,14.5),(x+8.4,y,-3.5),.35,al2)
    strut((x,9,14.5),(x,17,14.5),.4,al)
# the pump, in local coordinates round (0,0,0)
def pump(ox,oy,oz):
    o=[]
    def B(x,y,z,m,b=.35): q=rbox((x[0]+ox,x[1]+ox),(y[0]+oy,y[1]+oy),(z[0]+oz,z[1]+oz),m,b); return q
    B((-7,7),(0,9),(-9,9),wh,.7)
    for i in range(1,3): B((-7.04,7.04),(-.05,9.05),(-9+i*6-.07,-9+i*6+.07),al2,.02)
    for x in (-6.6,6.6): B((x-.35,x+.35),(-.5,.1),(-9.2,9.2),al,.1)
    for z in (-8.9,8.9): B((-6.9,6.9),(-.5,.1),(z-.35,z+.35),al,.1)
    B((-5.6,5.6),(-.35,.1),(1.2,7.9),go,.12)                            # foil panel
    B((-5.9,5.9),(-.7,.1),(-7.6,-.2),plain('#3d4660',.45),.2); 
    pts=[]
    for i in range(4):
        x=-4.2+i*2.8; z=-3.9
        c=lathe([(0,0),(1.12,0),(1.12,.35),(.92,.45),(.92,1.3),(1.05,1.35),(1.05,1.7),(.66,1.72),(.62,1.0),(0,1.0)],blu); c.rotation_euler=(math.pi/2,0,0); c.location=(x+ox,-.7+oy,z+oz)
        t=text(str(i+1),(x+ox,-.74+oy,z+oz+1.55),1.35,plain('#ffffff',.5),align='CENTER',extrude=.01); t.data.font=bpy.data.fonts.load(os.path.join(FONTS,'libre-franklin-800.ttf'),check_existing=True); pts.append((x+ox,-2.45+oy,z+oz))
    for x0,x1,z in ((-4,4,10.2),): tube([(x0+ox,-.2+oy,8.9+oz),(x0+ox,-1.6+oy,z-.4+oz),(x0+.6+ox,-1.8+oy,z+oz),(x1-.6+ox,-1.8+oy,z+oz),(x1+ox,-1.6+oy,z-.4+oz),(x1+ox,-.2+oy,8.9+oz)],.28,yel,res=6)
    for z0 in (-6,1): tube([(7+ox,1.5+oy,z0+oz),(8.3+ox,1.4+oy,z0+.5+oz),(8.3+ox,1.4+oy,z0+4.5+oz),(7+ox,1.5+oy,z0+5+oz)],.28,yel,res=6)
    # five cables, plugged in
    for i in range(5): tube([(-6.0+i*.9+ox,-.4+oy,8.2+oz),(-7.4+i*.4+ox,-1.4+oy,10.4+i*.35+oz),(-9.5+ox,3+oy,12.4+i*.3+oz),(-13+ox,9.5+oy,12.2+i*.3+oz),(-24+ox,10.5+oy,11.6+i*.3+oz)],.2,[dk,wh,dk,al2,wh][i],kind='NURBS')
    for x in (-5,5):
        for z in (-9.6,): c=lathe([(0,0),(.55,0),(.55,.5),(.3,.55),(0,.55)],al,seg=6); c.location=(x+ox,1.2+oy,z+oz)
    return pts
def manifold(ox,oy,oz,vert=False):
    pts=[]; rbox((ox-1.9,ox+1.9) if vert else (ox-6.2,ox+6.2),(oy,oy+2),(oz-6.2,oz+6.2) if vert else (oz-1.9,oz+1.9),al,.4)
    for i in range(4):
        d=-4.4+i*2.93; x,z=(ox,oz-d) if vert else (ox+d,oz); c=lathe([(0,0),(1.0,0),(1.0,.5),(.8,.6),(.8,1.3),(0,1.3)],al2); c.rotation_euler=(math.pi/2,0,0); c.location=(x,oy,z); pts.append((x,oy-1.3,z))
    return pts
# spacewalkers: a skin over a small skeleton
suit=cloth_m('#f3f4f5',name='suit',cr=.34); suit.node_tree.nodes['Noise Texture'].inputs['Scale'].default_value=1.1
def walker(loc,rot,pose,scale=1,stripe=None):
    J=dict(hip=(0,0,0),belly=(0,0,1.3),chest=(0,0,2.9),neck=(0,0,3.9)); R=dict(hip=.95,belly=1.05,chest=1.25,neck=.8); E=[('hip','belly'),('belly','chest'),('chest','neck')]
    for sd,(sh,el,ha,kn,fo) in pose.items():
        k=1 if sd=='r' else -1; J.update({'sh'+sd:(k*1.35,0,3.35),'el'+sd:el,'ha'+sd:ha,'th'+sd:(k*.65,0,-.6),'kn'+sd:kn,'an'+sd:fo,'to'+sd:(fo[0],fo[1]-.75,fo[2]-.15)})
        R.update({'sh'+sd:.72,'el'+sd:.55,'ha'+sd:.46,'th'+sd:.82,'kn'+sd:.66,'an'+sd:.56,'to'+sd:.5}); E+=[('chest','sh'+sd),('sh'+sd,'el'+sd),('el'+sd,'ha'+sd),('hip','th'+sd),('th'+sd,'kn'+sd),('kn'+sd,'an'+sd),('an'+sd,'to'+sd)]
    ks=list(J); me=bpy.data.meshes.new('w'); me.from_pydata([J[k] for k in ks],[(ks.index(a),ks.index(b)) for a,b in E],[]); o=link(bpy.data.objects.new('walker',me),suit)
    sk=o.modifiers.new('skin','SKIN'); sk.use_smooth_shade=True
    for i,k in enumerate(ks): me.skin_vertices[0].data[i].radius=(R[k],R[k]); 
    me.skin_vertices[0].data[0].use_root=True; su=o.modifiers.new('su','SUBSURF'); su.levels=3; su.render_levels=3
    P=[o]; vis=plain('#e8a63a',.06,1,name='visor')
    P.append(sphere((0,-.05,4.85),1.18,plain('#f4f5f6',.3,coat=.6))); v=sphere((0,-.42,4.86),1.0,vis,(1,.92,.86)); P.append(v); P.append(lathe([(1.02,-.12),(1.2,-.1),(1.2,.14),(1.02,.16)],al,loc=(0,0,3.86)))
    P.append(rbox((-1.45,1.45),(.95,2.35),(.5,4.9),suit,.35)); P.append(rbox((-.8,.8),(-1.55,-.95),(2.0,3.1),plain('#d5d8dc',.5),.12))
    for i in range(3): P.append(sphere((-.45+i*.45,-1.6,2.8),.12,rd if i==1 else dk))
    for sd in pose: P.append(sphere(J['ha'+sd],.5,plain('#5e6470',.6),(1,1,1)))
    if stripe:
        for sd,k in (('r',1),('l',-1)):
            a,b=Vector(J['th'+sd]),Vector(J['kn'+sd]); d=(b-a).normalized(); c=lathe([(.80,-.2),(.86,-.2),(.86,.2),(.80,.2)],stripe); c.location=a.lerp(b,.55); c.rotation_mode='QUATERNION'; c.rotation_quaternion=d.to_track_quat('Z','Y'); P.append(c)
    g=group('WALKER',P,loc); g.rotation_euler=[math.radians(a) for a in rot]; g.scale=(scale,)*3; return g
POSE1={'r':(0,(2.7,-.9,2.4),(3.3,-2.3,3.4),(1.0,-1.5,-2.4),(1.2,.4,-4.4)),'l':(0,(-2.7,-.7,2.5),(-2.8,-2.4,2.2),(-.9,-.9,-2.8),(-1.3,1.3,-4.4))}
POSE2={'r':(0,(2.8,-.6,3.8),(3.9,-1.6,5.0),(.9,-.4,-2.9),(1.0,1.6,-4.4)),'l':(0,(-2.7,-.9,2.5),(-3.4,-2.2,1.7),(-1.0,-1.4,-2.5),(-1.1,.6,-4.6))}
if VIEW=='wide':
    ports=pump(13,-2,3); outs=manifold(-23,4,6.2); walker((26.6,-5,2.2),(8,-14,-38),POSE1,1.5); walker((-34.5,-3,-7.5),(-6,24,40),POSE2,1.45,rd)
    look((-3,-74,9),(-3,0,1.0),37)
else:
    ports=pump(2,-2,-3.5); outs=manifold(-7.5,4,17.5); walker((14.5,-6,13),(6,-26,-30),POSE2,1.35,rd); look((0,-74,8),(0,0,5.0),58)
# Earth below, 420 km away
R=6371; e=sphere((0,0,0),1,None,seg=512); e.scale=(R,)*3; e.location=(-900,2300,-R-900)
m,nt,b=_mat('earth'); N=nt.nodes.new; L=nt.links.new; tc=N('ShaderNodeTexCoord'); mp=N('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(9,9,14); mp.inputs['Rotation'].default_value=(.3,.5,.9); L(tc.outputs['Object'],mp.inputs[0])
cl=N('ShaderNodeTexNoise'); cl.inputs['Scale'].default_value=1.7; cl.inputs['Detail'].default_value=15; cl.inputs['Roughness'].default_value=.62; cl.inputs['Distortion'].default_value=1.1; L(mp.outputs[0],cl.inputs['Vector'])
cr=N('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position=.47; cr.color_ramp.elements[1].position=.62; L(cl.outputs[0],cr.inputs[0])
oc=N('ShaderNodeTexNoise'); oc.inputs['Scale'].default_value=.8; L(mp.outputs[0],oc.inputs['Vector']); orr=N('ShaderNodeValToRGB'); orr.color_ramp.elements[0].color=lin('#03123f'); orr.color_ramp.elements[1].color=lin('#0a3486'); L(oc.outputs[0],orr.inputs[0])
mx=N('ShaderNodeMix'); mx.data_type='RGBA'; L(cr.outputs[0],mx.inputs[0]); L(orr.outputs[0],mx.inputs[6]); mx.inputs[7].default_value=(.62,.66,.74,1)
lw=N('ShaderNodeLayerWeight'); lw.inputs[0].default_value=.06; rr=N('ShaderNodeValToRGB'); rr.color_ramp.elements[0].position=.80; rr.color_ramp.elements[1].position=1; L(lw.outputs['Facing'],rr.inputs[0]); mz=N('ShaderNodeMix'); mz.data_type='RGBA'; L(rr.outputs[0],mz.inputs[0]); L(mx.outputs[2],mz.inputs[6]); mz.inputs[7].default_value=lin('#5b9cf0')
L(mz.outputs[2],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.7; em=mz.outputs[2]; L(em,b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=.02; e.data.materials.append(m)
at,nt,b=_mat('air'); nt.nodes.clear(); N=nt.nodes.new; o_=N('ShaderNodeOutputMaterial'); tr=N('ShaderNodeBsdfTransparent'); emi=N('ShaderNodeEmission'); emi.inputs[0].default_value=lin('#5aa2ff'); emi.inputs[1].default_value=1.5; ge=N('ShaderNodeNewGeometry'); dp=N('ShaderNodeVectorMath'); dp.operation='DOT_PRODUCT'; nt.links.new(ge.outputs['Normal'],dp.inputs[0]); nt.links.new(ge.outputs['Incoming'],dp.inputs[1])
ab=N('ShaderNodeMath'); ab.operation='ABSOLUTE'; nt.links.new(dp.outputs['Value'],ab.inputs[0]); mr=N('ShaderNodeMapRange'); mr.inputs[1].default_value=0; mr.inputs[2].default_value=.16; mr.inputs[3].default_value=0; mr.inputs[4].default_value=.6; nt.links.new(ab.outputs[0],mr.inputs[0]); ms=N('ShaderNodeMixShader'); nt.links.new(mr.outputs[0],ms.inputs[0]); nt.links.new(tr.outputs[0],ms.inputs[1]); nt.links.new(emi.outputs[0],ms.inputs[2]); nt.links.new(ms.outputs[0],o_.inputs[0])
a=sphere((0,0,0),1,at,seg=512); a.scale=(R+75,)*3; a.location=e.location; a.visible_shadow=False; a.visible_diffuse=False; a.visible_glossy=False
sun((52,18,-38),4.6,'#fff6e8',.5); area((-40,-60,-60),(0,0,0),90,26000,'#7fb0ff').rotation_euler=(Vector((0,0,0))-Vector((-40,-60,-60))).to_track_quat('-Z','Y').to_euler()
still(f'pump-{VIEW}')
from bpy_extras.object_utils import world_to_camera_view as wc
for n,l in (('port',ports),('out',outs)):
    print('PT',n,[(round(v.x,4),round(1-v.y,4)) for v in (wc(s,s.camera,Vector(p)) for p in l)])
