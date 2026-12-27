from ext import *
import kit
LAYERS=(ARGS[0] if ARGS else 'dusk,lights').split(',')
s=reset(); s.render.film_transparent=False; rnd=random.Random(11)
P=[haze(paint(c,rough=.85,var=.16,bump=.3,scale=.5)) for c in ('#b3a898','#a99f94','#b9b0a5','#9fa3a3')]
JO=haze(plain('#6d665e',.9)); FR=haze(plain('#d8d6d0',.5)); FR2=haze(plain('#7c5a40',.6)); PAR=[haze(paint(c,rough=.7,var=.12,scale=1)) for c in ('#8fa3ad','#b0a184','#a8b0a0','#c4bdb0','#7f8f9a','#a98f80')]
GL=haze(plain('#0d1116',.04,coat=1)); g=GL.node_tree.nodes['Principled BSDF']; g.inputs['Specular IOR Level'].default_value=.9
CUR=[haze(fabric(c,weave=8)) for c in ('#b8b0a2','#9aa3a8','#a58d7c')]
DK=haze(plain('#15171b',.9)); ROOF=haze(plain('#4a4b4e',.9)); MET=haze(plain('#8d9296',.4,.6))
glassm,nt,bs=kit._mat('pane'); nt.nodes.clear(); o=nt.nodes.new('ShaderNodeOutputMaterial'); mx=nt.nodes.new('ShaderNodeMixShader'); gl=nt.nodes.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value=.03; tr=nt.nodes.new('ShaderNodeBsdfTransparent'); fr=nt.nodes.new('ShaderNodeFresnel'); fr.inputs[0].default_value=1.9
nt.links.new(fr.outputs[0],mx.inputs[0]); nt.links.new(tr.outputs[0],mx.inputs[1]); nt.links.new(gl.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],o.inputs[0]); haze(glassm)
LIT=[]; LAMPS=[]
def block(x0,y,cols,rows,bay=3.2,fl=2.8,seed=0,lit=(),balc=(2,5),z0=0,depth=12,pm=None):
    r=random.Random(seed); b=Batch(); pm=pm or P[seed%4]; X1=x0+cols*bay; H=rows*fl
    b.box((x0,X1),(y+1.2,y+depth),(z0,z0+H+1.0),pm); 
    b.box((x0-.1,X1+.1),(y-.1,y+depth+.1),(z0+H+.9,z0+H+1.15),ROOF)
    for i in range(cols//4): 
        cx=x0+bay*(4*i+2)+r.uniform(-1,1); b.box((cx-1.4,cx+1.4),(y+4,y+8),(z0+H+1,z0+H+3.1),pm)
        for a in (-.5,.2): b.box((cx+a,cx+a+.04),(y+3.9,y+3.94),(z0+H+1,z0+H+r.uniform(4,6.5)),DK)
    for j in range(rows):
        for i in range(cols):
            xa=x0+i*bay; za=z0+j*fl; k=(i%7)
            wide=k in balc
            wa,wb=(.55,bay-.55) if not wide else (.35,bay-.35); za0=za+(.85 if not wide else .1); za1=za+2.35
            L=(i,j) in lit
            # wall panel around the hole
            b.box((xa,xa+wa),(y,y+1.2),(za,za+fl),pm); b.box((xa+wb,xa+bay),(y,y+1.2),(za,za+fl),pm)
            b.box((xa+wa,xa+wb),(y,y+1.2),(za1,za+fl),pm); b.box((xa+wa,xa+wb),(y,y+1.2),(za,za0),pm)
            b.box((xa-.025,xa+.025),(y-.012,y+.1),(za,za+fl),JO); b.box((xa,xa+bay),(y-.012,y+.1),(za-.03,za+.03),JO)
            f=FR if r.random()<.72 else FR2; t=.055; gy=y+.12
            m=xa+wa+(wb-wa)*r.choice((.36,.5,.64))
            for q in ((xa+wa,xa+wa+t),(xa+wb-t,xa+wb),(m-t/2,m+t/2)): b.box(q,(gy,gy+.06),(za0,za1),f)
            for q in ((za0,za0+t),(za1-t,za1)): b.box((xa+wa,xa+wb),(gy,gy+.06),q,f)
            if r.random()<.5: b.box((xa+wa,m),(gy,gy+.06),(za1-.45,za1-.45+t*.7),f)
            tilt=r.uniform(-.006,.006)
            b.quad([(xa+wa,gy+.03,za0),(xa+wb,gy+.03+tilt*2,za0),(xa+wb,gy+.03+tilt*2+r.uniform(-.004,.004),za1),(xa+wa,gy+.03,za1)],glassm)
            b.box((xa+wa,xa+wb),(y+1.15,y+1.19),(za0,za1),DK if not L else CUR[0])
            if not L and r.random()<.75:
                c=r.choice(CUR); q=r.uniform(.25,.5)*(wb-wa)
                b.box((xa+wa+.03,xa+wa+q),(gy+.12,gy+.14),(za0,za1),c)
                if r.random()<.7: b.box((xa+wb-q*r.uniform(.6,1),xa+wb-.03),(gy+.12,gy+.14),(za0,za1),c)
            b.box((xa+wa-.05,xa+wb+.05),(y-.10,y+.05),(za0-.04,za0),MET)
            if wide:
                p=r.choice(PAR); b.box((xa+.18,xa+bay-.18),(y-1.0,y),(za-.02,za+.10),JO); b.box((xa+.18,xa+bay-.18),(y-1.02,y-.96),(za+.08,za+1.05),p)
                for q in (xa+.18,xa+bay-.24): b.box((q,q+.06),(y-1.0,y),(za+.08,za+1.05),p)
                if r.random()<.55:
                    for a in range(5): b.box((xa+.18+a*(bay-.42)/4,xa+.18+a*(bay-.42)/4+.05),(y-1.0,y-.95),(za+1.05,za+2.62),f)
                    b.box((xa+.18,xa+bay-.18),(y-1.0,y-.95),(za+2.56,za+2.64),f); b.quad([(xa+.2,y-.97,za+1.05),(xa+bay-.2,y-.97,za+1.05),(xa+bay-.2,y-.97,za+2.6),(xa+.2,y-.97,za+2.6)],glassm)
                    b.box((xa+.12,xa+bay-.12),(y-1.05,y),(za+2.62,za+2.68),MET)
                elif r.random()<.5:
                    b.box((xa+.18,xa+bay-.18),(y-1.0,y-.97),(za+1.5,za+1.51),DK)
                    for a in range(r.randint(1,4)): q=xa+.4+r.random()*2; b.box((q,q+.35),(y-.99,y-.98),(za+.95,za+1.5),r.choice(PAR))
            elif r.random()<.16: b.box((xa+.05,xa+.5),(y-.34,y),(za+.25,za+.8),FR)
            if L: LIT.append((xa+wa,xa+wb,y+.3,za0,za1,wide))
    b.done()
# main block opposite, a taller one behind, more in the distance
block(-3,92,12,9,seed=2,lit={(2,2),(5,5),(6,2),(9,6),(4,7),(9,1),(1,6),(7,8),(3,4),(7,4)})
block(-34,118,8,9,seed=5,lit={(6,3),(5,6)})
block(22,150,9,16,seed=9,lit={(2,10),(5,12)},balc=(1,4))
block(-70,190,14,12,seed=13,lit={(9,8)})
block(-2,230,10,16,seed=21,lit={(3,12)},balc=(0,3))
block(-46,280,8,16,seed=22,balc=(2,4)); block(60,260,8,16,seed=23,balc=(2,4))
for i,(x,y,c,r) in enumerate([(70,330,10,9),(118,360,6,16),(150,420,12,12),(230,500,8,16),(300,620,14,12),(-190,420,12,12),(-150,520,8,16),(-260,560,10,16),(110,640,16,9),(20,700,12,16),(420,700,10,16)]): block(x,y,c,r,seed=30+i,balc=(1,4))
# the heating plant: tall chimneys, a cooling tower, no steam
CH=haze(paint('#a39c94',rough=.9,var=.1,scale=.2)); RD=haze(plain('#8d3f36',.8))
def chimney(x,y,h,r0):
    n=18
    for i in range(n):
        a,b=i/n,(i+1)/n; ra=r0*(1-.42*a); rb=r0*(1-.42*b)
        lathe([(ra,h*a),(rb,h*b)],RD if (i>=11 and (i-11)%2==0) else CH,(x,y,0),40)
    lathe([(0,h*.99),(r0*.56,h*.99)],DK,(x,y,0),24)
    for q in (.62,.82,.985): lathe([(r0*(1-.42*q)*1.0,h*q),(r0*(1-.42*q)*1.25,h*q),(r0*(1-.42*q)*1.25,h*q+1.1),(r0*(1-.42*q)*1.2,h*q+1.1),(r0*(1-.42*q)*1.2,h*q+.2)],MET,(x,y,0),32)
chimney(-52,470,150,8); chimney(-18,500,158,8); chimney(-84,455,118,6.5)
b=Batch(); b.box((-120,10),(430,480),(0,34),CH); b.box((-100,-60),(425,470),(0,48),CH); b.done()
lathe([(33,0),(27,22),(23,48),(22,62),(23.5,76)],CH,(48,520,0),64); 
# street, trees, cars
gr=haze(paint('#3a3d42',rough=.25,var=.3,scale=.12,bump=.1)); mesh('g',[(-900,2,0),(900,2,0),(900,1500,0),(-900,1500,0)],[(0,1,2,3)],gr)
b=Batch(); lawn=haze(paint('#4a4a3c',rough=.95,var=.35,scale=.4)); b.box((-80,80),(70,88),(0,.14),lawn); b.box((-80,80),(20,46),(0,.14),lawn); b.done()
bark=haze(plain('#2a2522',.9))
for i,(x,y,h) in enumerate([(-9,60,17),(3.5,74,13),(13,66,15),(21,77,14),(-17,80,15),(-25,70,18),(30,70,16),(8.5,82,11),(-2,84,12)]): tree(x,y,0,h,bark,seed=i+40,depth=7,twig=.009)
def prism(pts,y0,y1,mat,bev=.05):
    n=len(pts); v=[(x,y0,z) for x,z in pts]+[(x,y1,z) for x,z in pts]
    o=mesh('prism',v,[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[(i+n,(i+1)%n+n,(i+1)%n,i) for i in range(n)],mat); m=o.modifiers.new('b','BEVEL'); m.width=bev; m.segments=3; m.limit_method='ANGLE'
    for p in o.data.polygons: p.use_smooth=True
    return o
TY=haze(plain('#101113',.8)); HUB=haze(plain('#8a8d90',.3,.8))
for i in range(9):
    if i in (2,7): continue
    x=-26+i*6.3+rnd.uniform(-.8,.8); c=haze(plain(rnd.choice(('#3c4654','#8b8f94','#5a2f2f','#c8c9c8','#24282d')),.25,.3,coat=1)); y=57+rnd.uniform(-.2,.2); f=rnd.choice((1,-1)); X=lambda u:(x+u if f>0 else x+4.3-u)
    body=[(0,.32),(4.3,.32),(4.28,.72),(4.1,.86),(3.35,.93),(2.6,1.44),(1.25,1.46),(.55,.98),(.08,.92),(0,.7)]
    prism([(X(u),z) for u,z in (body if f>0 else body[::-1])],y,y+1.75,c,.07)
    w1=[(.75,.98),(1.32,1.38),(1.95,1.39),(1.95,.98)]; w2=[(2.03,.98),(2.03,1.39),(2.55,1.37),(3.12,.98)]
    for w in (w1,w2): prism([(X(u),z) for u,z in (w if f>0 else w[::-1])],y-.012,y+.05,GL,.02)
    for u in (.85,3.4):
        for r,m,d in ((.33,TY,0),(.19,HUB,-.012)):
            o=lathe([(0,0),(r,0),(r,.2),(0,.2)],m,(X(u),y-.02+d,.33),32); o.rotation_euler=(-math.pi/2,0,0)
# the few lit windows
for i,(xa,xb,yy,za,zb,wide) in enumerate(LIT):
    x=xa+(xb-xa)*rnd.uniform(.3,.7)
    if i%4==3: LAMPS.append(point((x,yy+.35,zb-.35),.10,34,'#cfe0ff'))      # a torch pointed at the ceiling
    else: LAMPS.append(point((x,yy+.15,za+.42),.06,26,'#ff9d45'))
# view: the same eye as the kitchen, 14.5 m up
c=cam(1.80*1.42,(.56,.2),(1.74,1.62),2.7,(1700,1575)); c.location.z+=13; c.data.clip_start=2.8
# in the street scene the window plane is y=0 and the eye sits at y=-2.7
for l in LAYERS:
    if l=='dusk':
        show(LAMPS,False); set_haze('#8fa3c8',.60); world('#fff',1.0,[(0,'#d9b9a6'),(.035,'#c4b4b8'),(.10,'#93a3c4'),(.22,'#6d8cbf'),(.5,'#4c74b0'),(1,'#35598f')]); render('street-dusk',-.35)
    if l=='lights':
        show(LAMPS,True); set_haze('#000000',0); world('#000',0); render('street-lights',.6)
    if l=='morning':
        show(LAMPS,False); set_haze('#dcc9b8',.85); world('#fff',1.0,[(0,'#ffe0b8'),(.05,'#fbe3c8'),(.14,'#d3dde6'),(.3,'#9fc2e4'),(1,'#5f93cc')]); sn=sun((70,0,58),5.5,'#ffd2a0',.7); render('street-morning',-.25); bpy.data.objects.remove(sn)
