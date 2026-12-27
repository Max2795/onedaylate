from ext import *
V=ARGS[0] if ARGS else 'wide'; s=reset(); s.render.film_transparent=False; rnd=random.Random(3)
fl=paint('#a9a49b',rough=.16,var=.10,bump=.015,scale=60,coat=.5); wall=paint('#c9c4b8',rough=.6,var=.03,bump=.03); st=plain('#55595d',.35,.8); dk=plain('#16181b',.4)
X=14
# floor, ceiling with slats, side walls
mesh('fl',[(-X,-14,0),(X,-14,0),(X,0,0),(-X,0,0)],[(0,1,2,3)],fl)
b=Batch()
for x in range(-X,X+1,2): b.box((x-.006,x+.006),(-14,0),(.0,.0012),st)
for y in range(-14,1,2): b.box((-X,X),(y-.006,y+.006),(.0,.0013),st)
for i in range(70): b.box((-X,X),(-14+i*.2,-14+i*.2+.09),(6.3,6.5),wall)
b.box((-X,X),(-14,0),(6.9,7),dk); b.box((-X-.3,-X),(-14,0),(0,7),wall); b.box((X,X+.3),(-14,0),(0,7),wall); b.box((-X,X),(-14.3,-14),(0,7),wall)
b.done()
# glass wall: tall mullions leaning outwards a little
for i in range(-6,7): box((i*2.2-.05,i*2.2+.05),(-.09,.12),(0,6.4),st,.01)
for z in (.12,2.6,4.7,6.3): box((-X,X),(-.05,.09),(z-.035,z+.035),st,.008)
gl,nt,bs=__import__('kit')._mat('pane'); nt.nodes.clear(); N=nt.nodes.new; o=N('ShaderNodeOutputMaterial'); mx=N('ShaderNodeMixShader'); g=N('ShaderNodeBsdfGlossy'); g.inputs['Roughness'].default_value=.0; tr=N('ShaderNodeBsdfTransparent'); fr=N('ShaderNodeFresnel'); fr.inputs[0].default_value=1.5
nt.links.new(fr.outputs[0],mx.inputs[0]); nt.links.new(tr.outputs[0],mx.inputs[1]); nt.links.new(g.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],o.inputs[0])
mesh('glass',[(-X,.02,0),(X,.02,0),(X,.02,6.4),(-X,.02,6.4)],[(0,1,2,3)],gl)
# rows of empty seats
seat=paint('#5c4a5e',rough=.5,var=.05,bump=.1); al=plain('#a9adb0',.25,1)
def seats(x,y,n,face=1):
    box((x-.1,x+n*.62+.1),(y-.03,y+.03),(.34,.40),al,.01)
    for i in range(n):
        xx=x+i*.62; box((xx+.03,xx+.57),(y-.24*face-.0-(.24 if face>0 else -.24)+.0,y-.24*face+(.24 if face>0 else -.24)) if face>0 else (y,y+.48),(.41,.47),seat,.025)
        bx=box((xx+.03,xx+.57),(y+.01,y+.06) if face>0 else (y-.06,y-.01),(.47,.98),seat,.025)
        for a in (xx,): box((a-.012,a+.012),(y-.40*face,y) if face>0 else (y,y+.4),(.60,.625),al,.004); box((a-.012,a+.012),(y-.05,y+.0),(.4,.62),al,.004)
    for a in (x+.3,x+n*.62-.3): box((a-.025,a+.025),(y-.03,y+.03),(.03,.36),al,.004); box((a-.03,a+.03),(y-.28,y+.28),(0,.03),al,.01)
seats(-5.6,-1.9,6); seats(.9,-1.9,8); seats(-9.5,-1.9,4); seats(7,-1.9,6)
if V=='wide': seats(3.6,-4.4,6)
# suitcases left standing
def case(x,y,w,h,d,c,a=0):
    e=bpy.data.objects.new('e',None); s.collection.objects.link(e); m=paint(c,rough=.4,var=.05,bump=.06,coat=.3); P=[]
    P.append(box((-w/2,w/2),(-d/2,d/2),(.05,.05+h),m,.045,seg=6))
    for i in range(6): xx=-w/2+w*(i+1)/7; P.append(box((xx-.008,xx+.008),(-d/2-.006,-d/2+.01),(.12,h-.02),m,.004))
    for xx in (-w*.25,w*.25): P.append(tube([(xx,d*.3,h+.03),(xx,d*.3,h+.42)],.008,al))
    P.append(tube([(-w*.25,d*.3,h+.42),(w*.25,d*.3,h+.42)],.014,dk))
    for xx in (-w*.38,w*.38):
        for yy in (-d*.3,d*.3): P.append(sphere((xx,yy,.028),.028,dk,seg=16))
    for p in P: p.parent=e
    e.location=(x,y,0); e.rotation_euler=(0,0,math.radians(a))
if V=='wide': case(-1.0,-2.7,.46,.68,.27,'#a8673c',14); case(-.35,-2.45,.38,.52,.22,'#3f6f78',-10); case(-1.35,-3.35,.34,.40,.2,'#b9a24a',30)
else: case(-.75,-2.9,.46,.68,.27,'#a8673c',14); case(-.12,-2.6,.38,.52,.22,'#3f6f78',-10)
# hanging departures board
bx0,bx1,bz0,bz1=(-5.2,-1.2,3.15,4.75) if V=='wide' else (-1.75,1.45,3.35,5.15)
by=-1.6; box((bx0,bx1),(by,by+.22),(bz0,bz1),dk,.03)
for x in (bx0+.6,bx1-.6): tube([(x,by+.1,bz1),(x,by+.1,6.4)],.018,st)
A=[];B=[]; am=emit('#ffb63d',3.0); wh=emit('#fff3da',3.2); dim=emit('#ffb63d',.10)
sz=.25 if V=='wide' else .21
A.append(text('Departures',(bx0+.18,by-.006,bz1-.36),sz,wh)); B.append(text('Departures',(bx0+.18,by-.006,bz1-.36),sz,wh))
rows=6; W=bx1-bx0
for r in range(rows):
    z=bz1-.60-r*(bz1-bz0-.72)/rows
    x=bx0+.18
    for wd in (.10,.36,.10,.2):
        n=int(W*wd*rnd.uniform(.6,.95)/.075)
        for k in range(n): A.append(box((x+k*.075,x+k*.075+.055),(by-.008,by),(z-.10,z-.02),am,0))
        x+=W*(wd+.045)
B.append(text('Sunday morning:',(bx0+.18,by-.006,bz1-.86),sz*1.12,am)); B.append(text('all flights stopped',(bx0+.18,by-.006,bz1-1.22),sz*1.12,am))
# ceiling lights: long strips
LA=[]
for i,y in enumerate((-2.2,-5.2,-8.4)):
    for x in (-9,-3.4,2.2,7.8): LA.append(area((x+.8,y,6.2),(0,0,0),3.4,95 if i else 60,'#ffe9cf',sizey=.16))
# outside: a dark apron, planes with nobody at them
ap=paint('#2b2f36',rough=.22,var=.3,scale=.1,bump=.05); mesh('ap',[(-400,.3,-3.6),(400,.3,-3.6),(400,900,-3.6),(-400,900,-3.6)],[(0,1,2,3)],ap)
pw=paint('#d3d5d6',rough=.28,var=.03,bump=0,coat=.4); win=plain('#0b0d10',.1)
def plane(x,y,scale=1,flip=1,tail='#7d8f9c'):
    e=bpy.data.objects.new('e',None); s.collection.objects.link(e); P=[]
    pr=[(0,-18.4),(.5,-18.1),(1.15,-17.1),(1.7,-15.4),(1.97,-13),(1.97,9),(1.7,13),(1.0,17.4),(.35,20),(0,20.2)]
    f=lathe(pr,pw,seg=48); f.rotation_euler=(0,math.pi/2,0); P.append(f)
    for i in range(34): xx=-12.6+i*.78; P.append(box((xx,xx+.26),(-1.99,-1.93),(.32,.72),win,.02))
    P.append(box((-17.2,-15.9),(-1.42,-1.25),(.55,.98),win,.05)); 
    P.append(mesh('wing',[(-2.5,-1.6,-.9),(3.6,-1.6,-.9),(8.2,-16.5,.5),(6.6,-16.5,.5),(-2.5,-1.6,-.55),(3.6,-1.6,-.6),(8.2,-16.5,.62),(6.6,-16.5,.62)],[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],pw))
    P.append(mesh('tail',[(13.2,-.14,1.5),(19.0,-.14,1.3),(21.0,-.10,7.8),(18.2,-.10,7.8),(13.2,.14,1.5),(19.0,.14,1.3),(21.0,.10,7.8),(18.2,.10,7.8)],[(0,1,2,3),(4,7,6,5),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)],paint(tail,rough=.35,var=.04,bump=0)))
    P.append(mesh('stab',[(16.2,-.6,1.1),(19.2,-.6,1.1),(20.8,-6.0,1.7),(19.2,-6.0,1.7)],[(0,1,2,3)],pw))
    e1=lathe([(0,-1.9),(1.0,-1.9),(1.12,-1.3),(1.1,.6),(.75,1.9),(0,1.9)],pw,(1.2,-5.4,-1.55),40); e1.rotation_euler=(0,math.pi/2,0); P.append(e1); e2=lathe([(0,0),(.92,0)],win,(-.72,-5.4,-1.55),32); e2.rotation_euler=(0,math.pi/2,0); P.append(e2)
    for xx,yy in ((-13.6,0),(3.2,-2.6),(3.2,2.6)):
        P.append(tube([(xx,yy,-1),(xx,yy,-3.1)],.12,al)); w=lathe([(0,-.18),(.48,-.18),(.52,-.1),(.52,.1),(.48,.18),(0,.18)],dk,(xx,yy,-3.15),24); w.rotation_euler=(math.pi/2,0,0); P.append(w)
    for p in P: p.parent=e
    e.location=(x,y,0); e.scale=(scale*flip,scale,scale); return e
plane(3,30); plane(-34,46,1,1,'#9c7f6a'); plane(46,52,1,-1,'#6d8a80')
for x in (-40,-14,14,40): 
    tube([(x,75,-3.6),(x,75,15)],.16,st); LA.append(point((x,74,14.6),.5,2600,'#ffd9a8'))
gb=Batch(); gb.box((-300,300),(140,150),(-3.6,3),plain('#1f232a',.9)); gb.done()
random.seed(5)
for i in range(110):
    x=random.uniform(-150,150); y=random.uniform(150,320); sphere((x,y,random.uniform(-2,18)*(y/200)),.18*(y/200),emit(random.choice(('#ffcf8a','#fff0d6','#ffc070')),14),seg=8)
world('#fff',.55,[(0,'#4a4f66'),(.08,'#333d5a'),(.4,'#1f2a48'),(1,'#141c36')])
if V=='wide': cam(13.2,(.2,-.4),(2.35,1.75),10.4,(2000,1000))
else: cam(5.1,(-.15,0),(2.62,1.75),10.4,(1080,1360))
show(B,False); render(f'hall-{V}-on',.35); show(B,True); show(A,False); render(f'hall-{V}-off',.35)
