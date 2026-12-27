# seven lit windows in the block across the street, one for each trending story
from ext import *
import kit
WHICH=ARGS[0]; s=reset(); s.render.film_transparent=False; rnd=random.Random(int(ord(WHICH[0])))
wall=paint('#7c7488',rough=.9,var=.06,bump=.35,scale=6); stone=paint('#b3aeb8',rough=.7,var=.08,bump=.2)
frc={'snape':'#d8d2c2','ball':'#e3dfd3','many':'#5a3f33','laptop':'#dcd8cc','paper':'#3f5b52','read':'#d9d5c8','cat':'#efece4'}[WHICH]; fr=paint(frc,rough=.35,var=.05,bump=.1,scale=5,coat=.2,wear=.5)
W=(-.62,.62,.90,2.36) if WHICH!='cat' else (-.78,.78,.90,2.20)
wall_with_hole(-3,3,-1,4.2,[W],wall,.16,stone)
box((W[0]-.12,W[0]),(-.025,.05),(W[2]-.02,W[3]+.13),stone,.01); box((W[1],W[1]+.12),(-.025,.05),(W[2]-.02,W[3]+.13),stone,.01); box((W[0]-.14,W[1]+.14),(-.04,.05),(W[3],W[3]+.15),stone,.012); box((W[0]-.19,W[1]+.19),(-.16,.16),(W[2]-.09,W[2]),stone,.014,seg=5)
f=.045
for x in ((W[0],W[0]+f),(W[1]-f,W[1])): box(x,(.12,.2),(W[2],W[3]),fr,.005)
box((W[0],W[1]),(.121,.2),(W[3]-f,W[3]),fr,.005); box((W[0],W[1]),(.121,.2),(W[2],W[2]+f),fr,.005)
if WHICH=='cat':
    midz=1.58; box((W[0]+f,W[1]-f),(.10,.17),(midz-.022,midz+.022),fr,.005)
    for q in (-.26,.26): box((q-.011,q+.011),(.125,.165),(midz,W[3]-f),fr,.003)
    for zq in (1.26,1.89): box((W[0]+f,W[1]-f),(.126,.164),(zq-.011,zq+.011),fr,.003) if zq>1.5 else None
else:
    box((W[0]+f,W[1]-f),(.116,.2),(1.98-.022,1.98+.022),fr,.005)
gl,nt,bs=kit._mat('pane'); nt.nodes.clear(); N=nt.nodes.new; o=N('ShaderNodeOutputMaterial'); mx=N('ShaderNodeMixShader'); g=N('ShaderNodeBsdfGlossy'); g.inputs['Roughness'].default_value=.02; tr=N('ShaderNodeBsdfTransparent'); fn=N('ShaderNodeFresnel'); fn.inputs[0].default_value=1.45
nt.links.new(fn.outputs[0],mx.inputs[0]); nt.links.new(tr.outputs[0],mx.inputs[1]); nt.links.new(g.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],o.inputs[0]); mesh('gl',[(W[0],.15,W[2]),(W[1],.151,W[2]),(W[1],.1495,W[3]),(W[0],.15,W[3])],[(0,1,2,3)],gl)
def inner(col,flo='#7a5638',D=2.4,x=1.7,top=2.75):
    m=plaster(col,bump=.1); fm=wood(flo,'#3d2716')
    for q in ([(-x,D,0),(x,D,0),(x,D,top),(-x,D,top)],[(-x,.17,0),(-x,D,0),(-x,D,top),(-x,.17,top)],[(x,.17,0),(x,D,0),(x,D,top),(x,.17,top)],[(-x,.17,top),(x,.17,top),(x,D,top),(-x,D,top)]): mesh('iw',q,[(0,1,2,3)],m)
    mesh('if',[(-x,.17,0),(x,.17,0),(x,D,0),(-x,D,0)],[(0,1,2,3)],fm); box((W[0]-.03,W[1]+.03),(.2,.42),(W[2]-.035,W[2]),fr,.008)
Z=W[2]
def curt(col,w=.24,**k):
    c=fabric(col,trans=.45,weave=500); cloth(W[0]-.06,W[0]+w,.5,2.45,.30,c,folds=6,depth=.022,seed=2,**k); cloth(W[1]-w,W[1]+.06,.5,2.45,.30,c,folds=6,depth=.022,seed=6,**k)
def bottle(x,y,h,r,col,neck=.35,z=Z,fill=.7,cork=True):
    g=plain('#e9f2ee',.02,trans=1,ior=1.45); lathe([(0,0),(r,0),(r,h*(1-neck-.12)),(r*.35,h*(1-neck)),(r*.33,h),(r*.40,h),(r*.40,h+.006),(r*.26,h+.006)],g,(x,y,z)); 
    lq=plain(col,.0,trans=.85,ior=1.34); lq.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value=lin(col); lq.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=.35; lathe([(0,.004),(r*.93,.004),(r*.93,h*(1-neck-.12)*fill),(0,h*(1-neck-.12)*fill)],lq,(x,y,z))
    if cork: lathe([(0,h-.01),(r*.25,h-.01),(r*.32,h+.028),(0,h+.028)],paint('#a87b4c',rough=.9),(x,y,z))
if WHICH=='snape':
    inner('#3e4a3c'); curt('#3f3a4a',.16)
    for x,h,r,c in ((-.47,.25,.042,'#4fae6a'),(-.36,.17,.050,'#8b4fc0'),(-.22,.30,.034,'#d99a2b'),(-.12,.14,.040,'#c2413b'),(.12,.21,.052,'#3f8fc0'),(.24,.33,.034,'#6fc05a'),(.35,.15,.048,'#d9c23a'),(.47,.26,.038,'#b0457e')): bottle(x,.30+.02*math.sin(x*30),h,r,c)
    sh=wood('#6b4a30','#3a2414'); 
    for z in (1.55,): 
        box((-.9,.9),(1.9,2.2),(z,z+.03),sh,.004)
        for i in range(12): x=-.78+i*.14; bottle(x,2.04,rnd.uniform(.12,.28),rnd.uniform(.03,.05),rnd.choice(('#4fae6a','#8b4fc0','#d99a2b','#c2413b','#3f8fc0')),z=z+.03,cork=False)
    ir=paint('#2a2c30',rough=.5,metal=.6,bump=.3); lathe([(0,0),(.12,.01),(.19,.10),(.20,.18),(.165,.26),(.18,.28),(.17,.285),(.15,.26),(.18,.18),(0,.12)],ir,(.05,1.2,1.0)); lathe([(0,.235),(.158,.235)],emit('#7be08a',2.2),(.05,1.2,1.0)); point((.05,1.2,1.42),.12,14,'#8fe59a'); box((-.4,.5),(1.0,1.5),(.9,1.0),sh,.01)
    point((-.5,1.3,2.3),.08,34,'#ffc477')
if WHICH=='ball':
    inner('#7a5a4a'); curt('#b9553f',.20)
    # a television with a green pitch on it
    box((-.60,.60),(2.05,2.12),(1.25,1.95),plain('#0c0d10',.2),.012); p=emit('#3f9a4a',2.6); mesh('pitch',[(-.575,2.045,1.275),(.575,2.045,1.275),(.575,2.045,1.925),(-.575,2.045,1.925)],[(0,1,2,3)],p); wl=emit('#eafbe8',3.4)
    b=Batch(); b.box((-.006,.006),(2.040,2.043),(1.33,1.80),wl); b.box((-.54,.54),(2.040,2.043),(1.33,1.336),wl); b.box((-.44,.44),(2.040,2.043),(1.796,1.80),wl)
    for x,z,c in ((-.3,1.5,0),(-.12,1.62,0),(.1,1.45,1),(.24,1.6,0),(.36,1.47,1),(-.42,1.68,1),(.02,1.7,1)): b.box((x-.009,x+.009),(2.036,2.041),(z,z+.05),wl if c else emit('#2456c0',3))
    b.done(); st=emit('#7f93a8',1.0); mesh('stand',[(-.575,2.044,1.80),(.575,2.044,1.80),(.575,2.044,1.925),(-.575,2.044,1.925)],[(0,1,2,3)],st)
    t=0; circ=[(.13*math.cos(a/40*6.283),2.041,1.565+.075*math.sin(a/40*6.283)) for a in range(40)]; tube(circ,.003,wl,cyclic=True)
    box((-.8,.8),(1.95,2.3),(.85,1.2),wood('#6b4a30','#3a2414'),.01)
    # sofa back and two heads of cushions, a ball on the sill, a scarf over it
    so=paint('#3f5f6e',rough=.95,bump=.3,scale=30); box((-.75,.75),(.95,1.15),(.5,1.12),so,.06,seg=6)
    ico=bmesh.new(); bmesh.ops.create_icosphere(ico,subdivisions=5,radius=.105); me=bpy.data.meshes.new('ball'); ico.to_mesh(me); ico.free(); wh=paint('#f0efe9',rough=.35,coat=.3,var=.02); bk=plain('#17181a',.35,coat=.3); o=bpy.data.objects.new('ball',me); s.collection.objects.link(o); me.materials.append(wh); me.materials.append(bk)
    ph=(1+5**.5)/2; V12=[Vector(q).normalized() for q in ((0,1,ph),(0,-1,ph),(0,1,-ph),(0,-1,-ph),(1,ph,0),(-1,ph,0),(1,-ph,0),(-1,-ph,0),(ph,0,1),(-ph,0,1),(ph,0,-1),(-ph,0,-1))]
    for p_ in me.polygons: p_.use_smooth=True; p_.material_index=1 if max(p_.center.normalized().dot(q) for q in V12)>.935 else 0
    o.location=(.30,.31,Z+.105); o.rotation_euler=(.5,.3,.2)
    scf=fabric('#f2efe6',trans=.05,stripe=('#2f6fc0',9,'X',.5)); v=[];F=[]
    for i in range(61):
        for j in range(7): t=i/60; x=-.52+t*.52; v.append((x,.235+j/6*.13+.012*math.sin(t*14),Z+.010+.012*abs(math.sin(t*9))+(.004*math.sin(j*1.9+t*20))))
    for i in range(60):
        for j in range(6): a=i*7+j; F.append((a,a+7,a+8,a+1))
    sc=mesh('scarf',v,F,scf,True); ul=sc.data.uv_layers.new()
    for l in sc.data.loops: ul.data[l.index].uv=(v[l.vertex_index][0]+.52,0)
    point((0,1.9,1.6),.3,7,'#8fe8a0'); point((.9,.9,2.3),.08,26,'#ffbf80')
if WHICH=='many':
    inner('#2c3350'); dk=plain('#0f1115',.3)
    cols=['#4fc3d9','#f0b63f','#7fd07a','#e8735c','#b48ae0','#f2f2ea']
    def mon(x,y,z,w,h):
        box((x-w/2,x+w/2),(y,y+.03),(z,z+h),dk,.006); mesh('sc',[(x-w/2+.01,y-.002,z+.01),(x+w/2-.01,y-.002,z+.01),(x+w/2-.01,y-.002,z+h-.01),(x-w/2+.01,y-.002,z+h-.01)],[(0,1,2,3)],emit('#1c2a44',1.2)); b=Batch(); c=emit(rnd.choice(cols),2.6); c2=emit('#dfe8f2',1.6); b.box((x-w/2+.02,x+w/2-.02),(y-.006,y-.003),(z+h-.035,z+h-.02),c)
        for q in range(int((h-.07)/.022)): a=rnd.uniform(0,.12)*w; l=rnd.uniform(.2,.75)*w; b.box((x-w/2+.025+a,min(x+w/2-.03,x-w/2+.025+a+l)),(y-.006,y-.003),(z+.02+q*.022,z+.028+q*.022),rnd.choice((c,c2,c2)))
        b.done(); box((x-.012,x+.012),(y+.02,y+.03),(z-.07,z),dk,0)
    for z,ys in ((1.02,1.25),(1.42,1.55),(1.80,1.85)):
        for i in range(5): mon(-1.0+i*.5+rnd.uniform(-.03,.03),ys,z,.44,.29)
        box((-1.5,1.5),(ys-.15,ys+.35),(z-.10,z-.07),wood('#6b4a30','#3a2414'),.004)
    # empty chairs in front of all of it
    ch=paint('#c9c3b5',rough=.6)
    for x in (-.42,.36): 
        box((x-.17,x+.17),(.86,.90),(.98,1.30),ch,.035,seg=6); tube([(x,.88,.5),(x,.88,1.0)],.015,dk)
    for x,c in ((-.48,'#e8e0cf'),(-.36,'#d9694a')): lathe([(0,0),(.034,0),(.037,.085),(.034,.085),(.031,.006),(0,.006)],paint(c,rough=.3,coat=.4),(x,.31,Z))
    point((0,1.0,1.7),.4,16,'#a9cfe8'); point((1.0,.7,2.4),.08,10,'#ffc58a')
if WHICH=='laptop':
    inner('#8a6a4c'); curt('#e6d9bd',.22)
    al=plain('#b9bdc1',.28,1); lp=bpy.data.objects.new('e',None); s.collection.objects.link(lp); P=[]
    # turned a little so that both the screen and the keys can be seen from the street
    P.append(box((-.20,.20),(-.14,.14),(0,.014),al,.006)); P.append(box((-.18,.18),(-.03,.125),(.0142,.0152),plain('#1a1c20',.6),0))
    kb=Batch()
    for r in range(4):
        for c in range(12): kb.box((-.176+c*.0295,-.152+c*.0295),(-.02+r*.035,.008+r*.035),(.0152,.018),plain('#2b2e34',.6) if 'KK' not in globals() else KK)
    P+=kb.done()
    L=[box((-.20,.20),(0,.010),(0,.27),al,.006)]; sc=mesh('sc',[(-.19,-.001,.012),(.19,-.001,.012),(.19,-.001,.258),(-.19,-.001,.258)],[(0,1,2,3)],emit('#1e4a63',1.6)); L.append(sc); ln=emit('#eaf6f2',3.6); am=emit('#ffc24d',4)
    # its screen: two lines meeting, last year's best and this year's laptop
    L.append(tube([(-.16,-.004,.05),(-.05,-.004,.09),(.05,-.004,.15),(.15,-.004,.225)],.0026,ln)); L.append(tube([(-.05,-.004,.05),(.05,-.004,.09),(.15,-.004,.15)],.0026,am))
    for q in P+L: q.parent=lp
    for q in L: q.location=(0,.135,.012); q.rotation_euler=(math.radians(-14),0,0)
    lp.location=(0.06,.40,Z+.07); lp.rotation_euler=(math.radians(14),0,math.radians(16)); lp.scale=(1.5,1.5,1.5); box((-.40,.52),(.24,.62),(Z,Z+.03),wood('#8a5c3a','#54351f'),.006)
    lathe([(0,0),(.05,0),(.055,.09),(0,.09)],paint('#b5563c',rough=.8),(-.42,.31,Z)); 
    for i in range(16): a=i*2.4; r=.05+.02*(i%3); o=mesh('l',[(0,0,0),(.018,.006,.07),(0,0,.16),(-.018,-.006,.07)],[(0,1,2,3)],plain('#5f8a4c',.5)); o.location=(-.42+.02*math.cos(a),.31+.02*math.sin(a),Z+.085); o.rotation_euler=(.55*math.sin(a),.55*math.cos(a),a)
    for i,c in enumerate(('#d9b24a','#6a8f9a','#a8553c','#e7ddc6')): box((-.75+i*.07,-.69+i*.07),(2.0,2.2),(1.4,1.4+.2+.03*(i%2)),paint(c),.003)
    box((-.9,.9),(1.95,2.3),(1.36,1.39),wood('#6b4a30','#3a2414'),.003); point((.65,1.1,2.25),.10,32,'#ffc27c'); point((0.05,.22,1.15),.10,1.2,'#bfe4f2')
if WHICH=='paper':
    inner('#9a8a5e'); dkk=wood('#7a5030','#432813'); box((-.9,.9),(.22,.95),(.84,.90),dkk,.01)
    pp=paint('#f4f0e4',rough=.8,var=.03,bump=.05)
    for x,n in ((-.40,26),(-.12,14),(.18,34)):
        for i in range(n): o=box((-.105,.105),(-.145,.145),(0,.0045),pp,.0008,seg=1); o.location=(x+rnd.uniform(-.006,.006),.44+rnd.uniform(-.008,.008),.901+i*.0052); o.rotation_euler=(0,0,rnd.uniform(-.09,.09))
    rd=plain('#c8372d',.4)
    # one sheet held up to the glass with lines struck out
    sh=box((-.13,.13),(0,.002),(0,.36),pp,0); sh.location=(-.36,.225,1.40); sh.rotation_euler=(0,math.radians(-4),0); ink=plain('#5d6470',.9)
    for i in range(13):
        w=rnd.uniform(.12,.21); q=box((-.105,-.105+w),(-.0015,-.0005),(.32-i*.024,.3245-i*.024),ink,0); q.parent=sh
        if i in (3,4,8,10): q=box((-.112,-.095+w),(-.003,-.0018),(.3205-i*.024,.3240-i*.024),rd,0); q.parent=sh
    o=tube([(.36,.36,.915),(.52,.44,.915)],.006,rd); lathe([(0,0),(.006,0),(.0,.016)],pp,(.355,.357,.915))
    er=box((.34,.40),(.50,.53),(.90,.92),paint('#e9a5a0',rough=.8),.005)
    gr=paint('#2f6b52',rough=.25,coat=.6,var=.03); lathe([(0,0),(.075,0),(.078,.012),(.02,.022),(0,.022)],gr,(.42,.66,.90)); tube([(.42,.66,.91),(.44,.68,1.20),(.36,.60,1.42),(.26,.52,1.44)],.007,plain('#b08a45',.3,1),kind='NURBS'); h=lathe([(.018,.07),(.045,.05),(.085,-.03),(.080,-.03),(.04,.045),(0,.06)],gr,(.24,.505,1.42)); h.rotation_euler=(.1,.45,0); point((.215,.49,1.375),.03,15,'#ffd08c')
    point((-.8,1.5,2.3),.1,26,'#ffc27c')
if WHICH=='read':
    inner('#6a4f6e'); curt('#c9a978',.17)
    cs=['#b5483c','#d9b04a','#3f6f86','#e9dfc8','#5c7f58','#8a4a6e','#d98a4a','#2f4358']
    def stack(x,n,y=.31):
        z=Z
        for i in range(n):
            t=rnd.uniform(.022,.040); w=rnd.uniform(.20,.245); a=rnd.uniform(-.14,.14); c=paint(rnd.choice(cs),rough=.6,var=.06,bump=.1)
            for (q,zz,m) in (((-w/2,w/2),(0,t),c),): 
                o=box(q,(-.075,.075),zz,m,.003); o.location=(x,y,z); o.rotation_euler=(0,0,a)
            o=box((-w/2+.03,w/2-.03),(-.0765,-.074),(t*.3,t*.7),plain('#f1e6c8',.6),0); o.location=(x,y,z); o.rotation_euler=(0,0,a); z+=t+.0008
        return z
    stack(-.36,10); stack(.38,6); z=stack(.02,4)
    # one very small whale on the middle pile
    wm=paint('#e6ecef',rough=.35,coat=.4,var=.03,bump=.03); prof=[(0,-.085),(.020,-.080),(.036,-.062),(.043,-.035),(.040,0),(.028,.035),(.014,.062),(.007,.080),(0,.084)]
    w=lathe(prof,wm,(.02,.30,z+.050),48); w.rotation_euler=(0,math.radians(82),0); w.scale=(1.2,1.4,1.4)
    for sg in (-1,1): o=mesh('fl',[(0,0,0),(.030,sg*.045,.018),(.046,sg*.040,.022),(.018,0,.004)],[(0,1,2,3)],wm); o.location=(.125,.30,z+.066); o.scale=(1.4,1.4,1.4); m=o.modifiers.new('s','SOLIDIFY'); m.thickness=.006
    sphere((-.055,.247,z+.058),.0045,plain('#14161a',.1),seg=12)
    # bed with a lamp above it
    qu=paint('#cfd6d2',rough=.95,bump=.5,scale=14); box((-1.2,.9),(1.3,2.3),(.5,.95),qu,.10,seg=7); box((-1.15,-.55),(1.5,2.2),(.93,1.12),paint('#f1ede2',rough=.95,bump=.3),.08,seg=7); box((-1.45,-1.25),(1.2,2.35),(.3,1.5),wood('#8a5c3a','#4a2d18'),.02)
    lathe([(.10,0),(.065,.14)],fabric('#f2dcae',trans=.7),(.55,2.05,1.62)); point((.55,2.05,1.68),.03,34,'#ffc27c'); tube([(.55,2.05,1.3),(.55,2.05,1.7)],.007,plain('#b08a45',.3,1)); point((-.4,1.1,2.4),.12,16,'#ffc78c')
if WHICH=='cat':
    inner('#c9b98f',flo='#8a6a48'); 
    # a cat asleep on the sill, curled: body, head on paws, tail round the front
    tab=paint('#c9a27a',rough=.9,var=.1); bm=bmesh.new()
    def e(x,y,z,rx,ry,rz):
        r=bmesh.ops.create_uvsphere(bm,u_segments=40,v_segments=24,radius=1); 
        for q in r['verts']: q.co=Vector((x+q.co.x*rx,y+q.co.y*ry,z+q.co.z*rz))
    e(.10,0,.088,.185,.098,.090); e(.20,.0,.092,.108,.098,.094); e(-.03,0,.078,.13,.09,.078); e(-.155,-.030,.074,.068,.062,.056); e(-.200,-.050,.058,.034,.034,.026); e(-.10,-.075,.026,.085,.030,.024); e(-.07,-.05,.05,.07,.05,.045); e(.20,-.075,.044,.08,.045,.040)
    m0=bpy.data.meshes.new('c0'); bm.to_mesh(m0); bm.free(); co=bpy.data.objects.new('c0',m0); s.collection.objects.link(co)
    rm_=co.modifiers.new('r','REMESH'); rm_.mode='VOXEL'; rm_.voxel_size=.006; sm=co.modifiers.new('s','SMOOTH'); sm.factor=.5; sm.iterations=26
    bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(co.evaluated_get(dg)); bpy.data.objects.remove(co); cat=bpy.data.objects.new('catm',me); s.collection.objects.link(cat); print('PRINT cat',len(me.polygons),flush=True)
    for p_ in me.polygons: p_.use_smooth=True
    # coat: white below and on the face, brown tabby above
    m,nt,b=kit._mat('coat'); N=nt.nodes.new; L=nt.links.new; tc=N('ShaderNodeTexCoord'); wv=N('ShaderNodeTexWave'); wv.inputs['Scale'].default_value=14; wv.inputs['Distortion'].default_value=5; wv.inputs['Detail'].default_value=3; wv.inputs['Detail Scale'].default_value=2.5; L(tc.outputs['Object'],wv.inputs['Vector']); r=N('ShaderNodeValToRGB'); r.color_ramp.elements[0].color=lin('#5a4634'); r.color_ramp.elements[0].position=.25; r.color_ramp.elements[1].color=lin('#b08a62'); r.color_ramp.elements[1].position=.7; L(wv.outputs['Fac'],r.inputs[0])
    sx=N('ShaderNodeSeparateXYZ'); L(tc.outputs['Object'],sx.inputs[0]); n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=16; L(tc.outputs['Object'],n.inputs['Vector'])
    def ma(op,a,b_): 
        q=N('ShaderNodeMath'); q.operation=op
        for i,v_ in enumerate((a,b_)):
            if isinstance(v_,(int,float)): q.inputs[i].default_value=v_
            else: L(v_,q.inputs[i])
        return q.outputs[0]
    zz=ma('ADD',sx.outputs[2],ma('MULTIPLY',ma('SUBTRACT',n.outputs[0],.5),.05)); fac=ma('GREATER_THAN',zz,.066); snout=ma('LESS_THAN',sx.outputs[0],-.176); fac=ma('SUBTRACT',fac,snout); fac=ma('MAXIMUM',fac,0)
    mc=N('ShaderNodeMix'); mc.data_type='RGBA'; L(fac,mc.inputs[0]); mc.inputs[6].default_value=lin('#f1ece2'); L(r.outputs[0],mc.inputs[7]); L(mc.outputs[2],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.75; me.materials.clear(); me.materials.append(m)
    # ears, nose, closed eyes, tail
    P=[]
    for y_,a in ((-.072,-.30),(.004,.30)):
        o=lathe([(.0,.0),(.030,.0),(.020,.028),(.004,.054),(0,.056)],tab,(-.140,y_,.114),24); o.scale=(.55,1,1); o.rotation_euler=(a*.9,-.25,0); P.append(o)
    P.append(sphere((-.2340,-.066,.066),.0075,plain('#d98a86',.4),(.7,1.2,.8),seg=16))
    dkm=plain('#33261d',.6)
    for y_ in (-.086,): P.append(tube([(-.212,y_-.006,.090),(-.200,y_-.012,.084),(-.186,y_-.009,.088)],.0022,dkm,kind='NURBS'))
    P.append(tube([(.285,-.02,.05),(.27,-.095,.034),(.16,-.125,.026),(.03,-.125,.024),(-.06,-.112,.022)],.021,tab,kind='NURBS',res=8,radii=[1.1,1.1,1,.9,.55]))
    for i in range(4): P.append(tube([(-.222,-.078,.055+.004*i),(-.232,-.120,.050+.011*i)],.0005,plain('#f6f3ea',.4)))
    piv=bpy.data.objects.new('e',None); s.collection.objects.link(piv)
    for q in P+[cat]: q.parent=piv
    piv.location=(-.27,.34,Z+.004); piv.scale=(1.75,1.55,1.85)
    # fur
    pm=cat.modifiers.new('fur','PARTICLE_SYSTEM'); ps=cat.particle_systems[0].settings; ps.type='HAIR'; ps.count=int(26000); ps.hair_length=.016; ps.hair_step=3; ps.render_step=3; ps.child_type='INTERPOLATED'; ps.rendered_child_count=6; ps.child_length=1; ps.roughness_2=.004; ps.root_radius=.22; ps.tip_radius=.02; ps.radius_scale=.0022
    try: ps.tangent_factor=.012; ps.normal_factor=.002; ps.object_align_factor=(.012,-.002,-.010)
    except Exception as ex: print('PRINT fur',ex)
    # the scales he has been asked to use, with nobody on them
    st=plain('#c9cdd0',.2,1); red=paint('#c2433a',rough=.25,coat=.5,var=.02); X=.42
    box((X-.12,X+.12),(.24,.42),(Z,Z+.05),red,.018,seg=5); lathe([(.03,.05),(.09,.075),(.13,.090),(.133,.094),(.128,.095),(.088,.081),(0,.078)],st,(X,.33,Z)) 
    d=lathe([(0,0),(.062,0),(.064,.004),(.064,.018),(.055,.022),(0,.022)],plain('#f7f4ea',.35),(X,.235,Z+.115 if False else Z+.155)); d.rotation_euler=(math.pi/2,0,0); rm=lathe([(.060,0),(.068,0),(.068,.03),(.060,.03)],red,(X,.24,Z+.155)); rm.rotation_euler=(math.pi/2,0,0); box((X-.03,X+.03),(.235,.30),(Z+.04,Z+.11),red,.008)
    for i in range(12): a=i/12*2*math.pi; box((-.0016,.0016),(-.0005,.0005),(.044,.054),plain('#22252a',.6),0).matrix_world=__import__('mathutils').Matrix.Translation((X,.2125,Z+.155))@__import__('mathutils').Matrix.Rotation(a,4,'Y')
    box((-.0017,.0017),(-.001,.001),(-.01,.048),plain('#c2433a',.4),0).location=(X,.211,Z+.155)
    point((.3,1.4,2.3),.15,46,'#ffd29a'); point((-.9,.8,1.9),.15,14,'#ffd9ae'); area((-.5,-1.4,1.9),(80,0,-15),.6,5,'#ffe6cc')
world('#fff',.42,[(0,'#77788c'),(.3,'#5c6078'),(1,'#454a68')]); area((-1.8,-3.2,3.2),(58,0,-28),2.4,40,'#d6d9ee')
for o_ in bpy.data.objects:
    if o_.type=='LIGHT' and o_.data.type=='POINT': o_.data.energy*=2.3
cam(2.3,(0,0),(1.60,1.45),3.6,(1000,1000)); render('flat-'+WHICH,.45)
