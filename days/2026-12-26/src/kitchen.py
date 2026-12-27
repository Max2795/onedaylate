from kit import *
import kit
VAR=ARGS[0] if ARGS else 'wide'; WALL=ARGS[1] if len(ARGS)>1 else '#844c66'; TAG=ARGS[2] if len(ARGS)>2 else ''
H=2.75 if VAR in('wide','end') else 4.4
LAYERS=(ARGS[3] if len(ARGS)>3 else 'dusk,candle').split(',')
s=reset(); random.seed(4)
wall=plaster(WALL,bump=.22,var=.07); white=paint('#d9d6cc',rough=.3,var=.05,bump=.10,scale=5,wear=1.0,wearcol='#93836c',coat=.25)
floor=wood('#6b4a34','#3d281a',axis='x'); ceil=plaster('#b9b2a6')
W=(-.28,1.24,.96,2.36)
room(-2.6,2.2,0,H,3.4,wall,floor,ceil)
wall_with_hole(-2.6,2.2,0,H,[W],wall,.24,plaster('#cfcabf',bump=.1))
# architrave
for x in ((W[0]-.075,W[0]+.004),(W[1]-.004,W[1]+.075)): box(x,(-.018,.02),(W[2]-.02,W[3]+.075),white,.006)
box((W[0]-.075,W[1]+.075),(-.019,.02),(W[3]-.004,W[3]+.075),white,.006)
# outer frame, two sashes, the right one with a little vent window on top
f=.045; y=.10
for x in ((W[0],W[0]+f),(W[1]-f,W[1])): box(x,(y,y+.10),(W[2],W[3]),white,.005)
box((W[0],W[1]),(y+.001,y+.10),(W[3]-f,W[3]),white,.005); box((W[0],W[1]),(y+.001,y+.10),(W[2],W[2]+f),white,.005)
mid=.80
box((mid-.03,mid+.03),(y,y+.10),(W[2]+f,W[3]-f),white,.006)
g1=sash(W[0]+f,mid-.03,W[2]+f,W[3]-f,y+.012,white,.058)
zt=1.92
box((mid+.03,W[1]-f),(y+.002,y+.10),(zt-.022,zt+.022),white,.006)
g2=sash(mid+.03,W[1]-f,W[2]+f,zt-.022,y+.012,white,.05)
g3=sash(mid+.03,W[1]-f,zt+.022,W[3]-f,y+.012,white,.05)
print('GLASS',g1,g2,g3)
brass=paint('#a88246',rough=.32,metal=1,var=.25,bump=.08,scale=30)
def handle(x,z,flip=1):
    lathe([(0,0),(.013,0),(.015,.004),(.011,.010),(0,.010)],brass,(x,y+.012,z)).rotation_euler=(math.pi/2,0,0)
    tube([(x,y+.004,z),(x,y-.022,z),(x+.004*flip,y-.030,z-.012),(x+.006*flip,y-.030,z-.075)],.0062,brass,kind='NURBS')
    box((x-.012,x+.012),(y+.008,y+.013),(z-.035,z+.03),brass,.002)
handle(mid+.052,1.42); handle(mid+.052,2.11); handle(mid-.056,1.60,-1)
for z in (1.12,1.78,2.2):   # hinges
    tube([(W[1]-f+.002,y+.008,z-.03),(W[1]-f+.002,y+.008,z+.03)],.006,white)
for z in (1.14,2.16): tube([(W[0]+f,y+.008,z-.03),(W[0]+f,y+.008,z+.03)],.006,white)
# sill
box((W[0]-.12,W[1]+.12),(-.23,.12),(W[2]-.045,W[2]),white,.012,seg=5)
SZ=W[2]
# candle in a jar
cx,cy=.985,-.09
if VAR!='wide': cx=.985
glass=plain('#ffffff',.02,trans=1,ior=1.45,name='glass')
wax=paint('#f0dfc0',rough=.45,var=.03,bump=.05,sss=.8)
lathe([(0,.004),(.034,.004),(.036,.01),(.036,.088),(.034,.092),(.0325,.088),(.0325,.013),(0,.011)],glass,(cx,cy,SZ))
lathe([(0,.012),(.0318,.012),(.0318,.046),(.028,.049),(.012,.046),(0,.046)],wax,(cx,cy,SZ))
tube([(cx,cy,SZ+.046),(cx+.001,cy,SZ+.054),(cx+.003,cy,SZ+.060)],.0011,plain('#1a1410',.9))
# a second, shorter one, on a saucer
c2x,c2y=.80,-.15
lathe([(0,.0),(.03,.0),(.05,.008),(.052,.010),(.048,.011),(.028,.004),(0,.004)],paint('#cfd6d6',rough=.15,coat=.6,var=.02,bump=0),(c2x,c2y,SZ))
lathe([(0,.004),(.0185,.004),(.0185,.05),(.016,.054),(.007,.051),(0,.051)],wax,(c2x,c2y,SZ))
tube([(c2x,c2y,SZ+.051),(c2x,c2y,SZ+.060)],.001,plain('#1a1410',.9))
def flame(x,yy,z,h):
    pr=[(0,0),(.0032,.003),(.0052,.009),(.0056,.014),(.0044,.021),(.0024,.028),(.0008,.034),(0,.037)]
    k=h/.037; m,nt,b=kit._mat('flame'); nt.nodes.clear(); N=nt.nodes.new
    o=N('ShaderNodeOutputMaterial'); e=N('ShaderNodeEmission'); tc=N('ShaderNodeTexCoord'); sx=N('ShaderNodeSeparateXYZ'); r=N('ShaderNodeValToRGB')
    nt.links.new(tc.outputs['Generated'],sx.inputs[0]); nt.links.new(sx.outputs['Z'],r.inputs[0]); nt.links.new(r.outputs[0],e.inputs[0]); nt.links.new(e.outputs[0],o.inputs[0]); e.inputs[1].default_value=22
    r.color_ramp.elements[0].color=lin('#5a3d6a'); r.color_ramp.elements[1].color=lin('#ffb050'); a=r.color_ramp.elements.new(.25); a.color=lin('#ff9a3c'); a=r.color_ramp.elements.new(.55); a.color=lin('#ffd890')
    ob=lathe([(p*k,q*k) for p,q in pr],m,(x,yy,z),32); ob.visible_diffuse=False; ob.visible_glossy=True; return ob
F=[flame(cx+.003,cy,SZ+.056,.040),flame(c2x,c2y,SZ+.057,.036)]
P=[point((cx+.003,cy,SZ+.078),.008,2.6,'#ffab58'),point((c2x,c2y,SZ+.080),.008,2.2,'#ffab58')]
# a battery lamp on the table behind us: steady, warm, low
LAMP=[area((-1.05,-1.75,1.25),(82,0,-8),.35,17,'#ffe2c2',name='lamp'),area((.3,-2.6,2.2),(70,0,0),1.6,3.5,'#ffe6cc',name='fill')]
if H>3: LAMP.append(area((-.2,-2.7,2.7),(97,0,0),2.2,26,'#ffe2c2',name='up'))
# enamel mug
mx,my=.14,-.11
en=paint('#e8e4da',rough=.16,var=.02,bump=.02,coat=.7,wear=0); rim=plain('#2f4a63',.2,coat=.6)
lathe([(0,.003),(.036,.003),(.040,.008),(.041,.082),(.0425,.084),(.039,.084),(.038,.012),(0,.008)],en,(mx,my,SZ))
bpy.ops.mesh.primitive_torus_add(location=(mx,my,SZ+.084),major_radius=.0408,minor_radius=.0019,major_segments=72,minor_segments=10); bpy.context.object.data.materials.append(rim)
lathe([(0,.066),(.0385,.066)],plain('#5a2a10',.05,coat=.5),(mx,my,SZ))
tube([(mx-.040,my,SZ+.070),(mx-.066,my-.004,SZ+.066),(mx-.070,my-.005,SZ+.040),(mx-.041,my,SZ+.022)],.0042,en,kind='NURBS')
# teaspoon and matches
box((.29,.342),(-.185,-.15),(SZ,SZ+.014),paint('#b9543a',rough=.7,var=.1),.0015).rotation_euler=(0,0,.0)
for a in (0,1): tube([(.365+.02*a,-.175-.006*a,SZ+.0015),(.41+.018*a,-.158+.012*a,SZ+.0015)],.0011,plain('#cda874',.8))
# geranium in a clay pot
px,py=-.12,-.075
clay=paint('#a5583a',rough=.85,var=.16,bump=.25,scale=14)
lathe([(0,.0),(.052,.0),(.070,.105),(.078,.106),(.080,.134),(.073,.135),(.066,.112),(0,.108)],clay,(px,py,SZ+.012))
lathe([(0,.0),(.062,.0),(.078,.014),(.074,.015),(.058,.005),(0,.005)],clay,(px,py,SZ))
leafm=paint('#4f6b3a',rough=.55,var=.35,bump=.2,scale=30); lb=leafm.node_tree.nodes['Principled BSDF']; lb.inputs['Transmission Weight'].default_value=.0; lb.inputs['Subsurface Weight'].default_value=.15
stem=plain('#6d7a45',.6)
def leaf(c,n,r):
    v=[(0,0,-.12*r)];K=30
    for i in range(K):
        a=2*math.pi*i/K; rr=r*(1-.55*math.exp(-((a-math.pi)/.35)**2))*(1+.07*math.cos(a*7)); v.append((rr*math.cos(a),rr*math.sin(a),.10*r*math.sin(a*3.5)+.12*r))
    o=mesh('leaf',v,[(0,1+i,1+(i+1)%K) for i in range(K)],leafm,True); sb=o.modifiers.new('s','SUBSURF'); sb.levels=1; sb.render_levels=2
    o.location=c; o.rotation_euler=Vector(n).to_track_quat('Z','X').to_euler(); return o
for i in range(30):
    a=random.uniform(0,6.28); h=random.uniform(.06,.27); r=.03+.09*math.sin(min(1,h/.2)*1.6)*random.uniform(.5,1.05)
    c=Vector((px+r*math.cos(a),py+.55*r*math.sin(a)-.01,SZ+.12+h)); b=Vector((px+.012*math.cos(a),py+.01*math.sin(a),SZ+.115))
    tube([b,b.lerp(c,.5)+Vector((0,0,.03)),c],.0018,stem,kind='NURBS')
    leaf(c,(math.cos(a)*.8+random.uniform(-.3,.3),-.7,random.uniform(.3,1.1)),random.uniform(.026,.046))
# radiator under the sill
rad=paint('#d6d1c4',rough=.34,var=.05,bump=.12,scale=6,wear=.8,wearcol='#7b6a58',coat=.2)
for i in range(16):
    x=-.12+i*.082
    for q in (-.022,.022): 
        o=tube([(x+q,-.105,.16),(x+q,-.105,.76)],.0155,rad,res=6)
    o=box((x-.040,x+.040),(-.145,-.065),(.735,.80),rad,.022,seg=6); o=box((x-.040,x+.040),(-.145,-.065),(.12,.185),rad,.022,seg=6)
    box((x-.012,x+.012),(-.13,-.08),(.16,.76),rad,.01)
tube([(1.16,-.105,.77),(1.42,-.105,.77),(1.42,-.06,.77),(1.42,-.06,2.75)],.0135,rad,res=6)
tube([(1.16,-.105,.15),(1.50,-.105,.15),(1.50,-.06,.15),(1.50,-.06,2.75)],.0135,rad,res=6)
lathe([(0,0),(.016,0),(.018,.006),(.018,.028),(.010,.032),(.006,.05),(0,.05)],brass,(1.31,-.105,.775))
# on the floor under the radiator: a pair of felt slippers and a rag rug
rug=fabric('#c9b28e',trans=0,weave=120,stripe=('#93604f',11,'Y',.72)); v=[(-1.05+2.1*i/60,-1.05+.72*j/14,.012+.004*math.sin(i*.9+j)+.003*math.sin(j*2.1)) for j in range(15) for i in range(61)]
ro=mesh('rug',v,[(j*61+i,j*61+i+1,j*61+i+62,j*61+i+61) for j in range(14) for i in range(60)],rug,True); ul=ro.data.uv_layers.new()
for l in ro.data.loops: k=l.vertex_index; ul.data[l.index].uv=((k%61)/60,(k//61)/14)
skirt=box((-2.6,2.2),(-.018,0),(0,.10),white,.006)
# tulle, drawn back to the right
tul=fabric('#d8d3cc',trans=.5); 
nt=tul.node_tree; o=nt.nodes['Material Output']; ms=nt.nodes.new('ShaderNodeMixShader'); tr=nt.nodes.new('ShaderNodeBsdfTransparent'); src=o.inputs[0].links[0].from_socket
ms.inputs[0].default_value=.62; nt.links.new(tr.outputs[0],ms.inputs[1]); nt.links.new(src,ms.inputs[2]); nt.links.new(ms.outputs[0],o.inputs[0])
cloth(1.13,1.56,.10,2.56 if H<3 else 4.3,-.075,tul,folds=8,depth=.022,seed=3,gather=.25)
if H<3:
    rod=paint('#7d5a3c',rough=.4,var=.2,scale=20)
    tube([(-.62,-.075,2.585),(1.74,-.075,2.585)],.011,rod,res=6); sphere((-.64,-.075,2.585),.021,rod)
    for i in range(9): 
        bpy.ops.mesh.primitive_torus_add(location=(1.14+i*.05,-.075,2.578),major_radius=.017,minor_radius=.002,rotation=(0,math.pi/2,0)); bpy.context.object.data.materials.append(rod)
if VAR=='wide': cam(3.06,(-.13,.2),(1.015,1.62),2.7,(1920,1850))
elif VAR=='end': cam(3.3,(-.24,.2),(1.32,1.62),2.7,(1920,1200))
elif VAR=='endtall': cam(1.72,(.42,.45),(1.95,1.62),2.7,(1080,2060))
elif VAR=='mid': cam(2.2,(.40,.45),(2.10,1.62),2.7,(1320,1650))
elif VAR=='tall': cam(1.62,(.50,.45),(2.41,1.62),2.7,(1080,2340))
for l in LAYERS:
    if l=='dusk': show(P+F,False); show(LAMP,True); world('#8fb0d8',1.5,[(0,'#8a97ab'),(.5,'#a9bcd6'),(.62,'#7f9fcb'),(1,'#4f78b4')]); render(f'kitchen-{VAR}{TAG}-dusk',.55)
    if l=='candle': show(P+F,True); show(LAMP,False); world('#000000',0); render(f'kitchen-{VAR}{TAG}-candle',1.0)
    if l=='morning':
        show(P+F,False); show(LAMP,False); mf=area((-.5,-2.7,2.2),(74,0,0),2.4,44,'#fff1e2'); world('#ffe9cf',2.2,[(0,'#cfc6bb'),(.52,'#fff0dc'),(.7,'#cfe0f2'),(1,'#7fb0e6')]); sn=sun((61,0,146),9,'#ffd6a0',.7); render(f'kitchen-{VAR}{TAG}-morning',.75); bpy.data.objects.remove(sn)
