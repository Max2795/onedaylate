from ext import *
s=reset(); s.render.film_transparent=False; rnd=random.Random(81)
HZ=dict(D=900,col='#b9c2c6',strength=.62)
def ell(a,b,n=160): return [(a*math.cos(2*math.pi*i/n),b*math.sin(2*math.pi*i/n)) for i in range(n)]
def ring(r0,z0,r1,z1,mat,n=200):
    v=[];f=[]
    for i in range(n):
        t=2*math.pi*i/n; v+=[(r0[0]*math.cos(t),r0[1]*math.sin(t),z0),(r1[0]*math.cos(t),r1[1]*math.sin(t),z1)]
    for i in range(n): j=(i+1)%n; f.append((2*i,2*j,2*j+1,2*i+1))
    return mesh('ring',v,f,mat)
grass=paint('#5c8f4a',rough=.7,var=.12,scale=.3,bump=.15); nt=grass.node_tree; bs=nt.nodes['Principled BSDF']; src=bs.inputs['Base Color'].links[0].from_socket
g=nt.nodes.new('ShaderNodeNewGeometry'); sx=nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(g.outputs['Position'],sx.inputs[0]); m=nt.nodes.new('ShaderNodeMath'); m.operation='MULTIPLY'; m.inputs[1].default_value=.09; nt.links.new(sx.outputs[0],m.inputs[0]); fr=nt.nodes.new('ShaderNodeMath'); fr.operation='FRACT'; nt.links.new(m.outputs[0],fr.inputs[0]); gt=nt.nodes.new('ShaderNodeMath'); gt.operation='GREATER_THAN'; gt.inputs[1].default_value=.5; nt.links.new(fr.outputs[0],gt.inputs[0]); mx=nt.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; ml=nt.nodes.new('ShaderNodeMath'); ml.operation='MULTIPLY'; ml.inputs[1].default_value=.35; nt.links.new(gt.outputs[0],ml.inputs[0]); nt.links.new(ml.outputs[0],mx.inputs[0]); nt.links.new(src,mx.inputs[6]); mx.inputs[7].default_value=lin('#86b566'); nt.links.new(mx.outputs[2],bs.inputs['Base Color']); haze(grass,**HZ)
mesh('field',[(x,y,0) for x,y in ell(86,74)],[tuple(range(160))],grass)
rope=haze(plain('#f2f2ee',.8),**HZ); ring((79,67),.12,(79.6,67.6),.12,rope); ring((88,76),0,(88,76),1.1,haze(paint('#2f5a86',var=.3,scale=.2,bump=0),**HZ))
# the crowd: coloured specks on the terraces, never still enough to count
def crowd(dens):
    m,nt,b=__import__('kit')._mat('crowd'); N=nt.nodes.new; L=nt.links.new; tc=N('ShaderNodeNewGeometry'); vo=N('ShaderNodeTexVoronoi'); vo.inputs['Scale'].default_value=.95; L(tc.outputs['Position'],vo.inputs['Vector'])
    r=N('ShaderNodeValToRGB'); r.color_ramp.interpolation='CONSTANT'; cols=['#38424c','#e8e3d6','#c9a63a','#2f5f86','#a63e36','#5a6470','#e0ded8','#3c6a4a','#d7b98c','#1f262e','#8a9aa8']; E=r.color_ramp.elements
    E[0].position=0; E[0].color=lin(cols[0]); E[1].position=1/len(cols); E[1].color=lin(cols[1])
    for i,c in enumerate(cols[2:],2): e=E.new(i/len(cols)); e.color=lin(c)
    sp=N('ShaderNodeSeparateColor'); L(vo.outputs['Color'],sp.inputs[0]); L(sp.outputs[0],r.inputs[0]); mx=N('ShaderNodeMix'); mx.data_type='RGBA'; gt=N('ShaderNodeMath'); gt.operation='GREATER_THAN'; gt.inputs[1].default_value=dens; L(sp.outputs[1],gt.inputs[0]); L(gt.outputs[0],mx.inputs[0]); L(r.outputs[0],mx.inputs[6]); mx.inputs[7].default_value=lin('#7d868e'); L(mx.outputs[2],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.9; return haze(m,**HZ)
cr=crowd(.86); con=haze(paint('#a9adad',rough=.9,var=.06,bump=0),**HZ); dk=haze(plain('#2b3036',.8),**HZ); led=haze(emit('#dfe9f0',1.2),**HZ)
ring((90,78),1.4,(112,99),11,cr); ring((109,96),12.5,(109,96),14.2,con); ring((109,96),14.2,(126,112),23,cr); ring((123,109),25,(123,109),26.8,con); ring((123,109),26.8,(144,129),40,cr); ring((112,99),11,(112,99),12.5,dk); ring((126,112),23,(126,112),25,dk); ring((144,129),40,(146,131),50,dk)
roof=haze(paint('#c7ccce',rough=.5,var=.05,bump=0),**HZ); ring((114,100),49,(150,135),53,roof); ring((114,100),48.2,(114,100),49,con)
tb=Batch()
for i in range(48):
    t=2*math.pi*i/48; x,y=138*math.cos(t),123*math.sin(t); tb.box((x-.4,x+.4),(y-.4,y+.4),(30,52),con)
tb.done()
# light towers
st=haze(plain('#8d959a',.5,.5),**HZ)
for t in (35,68,112,145): 
    x,y=165*math.cos(math.radians(t)),150*math.sin(math.radians(t)); tube([(x,y,0),(x,y,88)],1.1,st)
    b=Batch(); 
    for r in range(6):
        for c in range(7): b.box((x-6.6+c*1.9,x-5.2+c*1.9),(y-1,y-.6),(80+r*1.9,81.4+r*1.9),haze(emit('#f4f8ff',9),**HZ) if False else LAMP) if 'LAMP' in globals() else None
    LAMP=globals().setdefault('LAMP',haze(emit('#f4f8ff',7),D=2600,col='#b9c2c6',strength=.62))
    b=Batch(); b.box((x-7.4,x+7.4),(y-.6,y+.4),(78.8,92),st)
    for r in range(6):
        for c in range(7): b.box((x-6.6+c*1.95,x-5.2+c*1.95),(y-1,y-.6),(80+r*1.95,81.4+r*1.95),LAMP)
    b.done()
# scoreboard
b=Batch(); b.box((-32,32),(108,110),(25,48),dk); b.done(); am=emit('#ffd873',2.2); wt=emit('#f3f6f8',2.0)
text('Australia',(-29,107.8,38.6),7.4,wt); text('81 for 3',(-29,107.8,28.6),9.6,am); text('29 overs',(7.5,107.8,29.0),5.0,wt); text('Rain',(13.5,107.8,38.8),6.4,am)
# covers over the pitch, with their wheels, and people pulling one more
cv=haze(paint('#dfe4e6',rough=.35,var=.06,scale=.3,bump=.25),**HZ); blu=haze(paint('#3f78a8',rough=.4,var=.12,scale=.4,bump=.4),**HZ)
mesh('sheet',[(-26,-16,.12),(26,-16,.12),(29,17,.12),(-28,17,.12)],[(0,1,2,3)],blu)
for i,x in enumerate((-14,-4.7,4.7,14)):
    o=mesh('hood',[(x-4.4,-4,.6),(x+4.4,-4,.6),(x+4.4,4,.6),(x-4.4,4,.6),(x-4.4,0,2.2),(x+4.4,0,2.2)],[(0,1,5,4),(2,3,4,5),(0,4,3),(1,2,5)],cv)
    for a in (-4,4):
        for c in (-4,4): w=lathe([(0,-.1),(.35,-.1),(.35,.1),(0,.1)],dk,(x+a,c,.35),16); w.rotation_euler=(math.pi/2,0,0)
ros=lathe([(0,-5),(1.1,-5),(1.1,5),(0,5)],cv,(36,-6,1.1),32); ros.rotation_euler=(0,math.pi/2,.2)
def man(x,y,c):
    b=Batch(); b.done(); m=haze(plain(c,.8),**HZ); box((x-.24,x+.24),(y-.15,y+.15),(.85,1.5),m,.12); box((x-.2,x-.02),(y-.1,y+.1),(0,.9),dk,.06); box((x+.02,x+.2),(y-.1,y+.1),(0,.9),dk,.06); sphere((x,y,1.68),.14,haze(plain('#b98b6a',.7),**HZ),seg=12)
for i in range(9): man(30+i*1.6,-4.4+rnd.uniform(-.3,.3),'#d9b43a')
for x,y in ((-40,-20),(-41.6,-19.6),(47,24)): man(x,y,'#f3f3f0')
world('#fff',1.0,[(0,'#cdd3d5'),(.1,'#b7c0c5'),(.5,'#97a3ab'),(1,'#87949d')])
c=cam(3.3,(0,0),(1.70,1.62),2.7,(1700,960)); c.location=(0,-90,20); c.data.clip_start=1; c.data.shift_x=0; c.data.shift_y=0; c.rotation_euler=(math.radians(89.5),0,0); c.data.lens=20; c.data.shift_y=.045
render('ground',.45)
