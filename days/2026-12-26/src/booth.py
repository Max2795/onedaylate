from kit import *
V=ARGS[0] if ARGS else 'wide'; s=reset(); s.render.film_transparent=False
tile=paint('#cf7f6c',rough=.12,var=.18,bump=.04,scale=7,coat=.8); grout=plain('#d9d4c4',.8); brass=paint('#c39a4e',rough=.22,metal=1,var=.12,bump=.04,scale=20); mar=paint('#e6dfd2',rough=.14,var=.10,scale=3,coat=.5,bump=0)
R=.52; cz=1.62; bot=1.02
# tiles: an offset grid, with an arch left open for the window
b=[];f=[]
import itertools
def inside(x,z,m): return (abs(x)<R+m and bot-.10-m<z<=cz) or (z>cz and math.hypot(x,z-cz)<R+m)
v=[];F=[]; tw,th=.152,.076
import bmesh
for j in range(0,46):
    for i in range(-22,23):
        x=i*tw+(tw/2 if j%2 else 0); z=.1+j*th
        if inside(x,z+th/2,.11): continue
        n=len(v); g=.0025; e=.006; d=.007
        x0,x1,z0,z1=x-tw/2+g,x+tw/2-g,z+g,z+th-g
        v+=[(x0,0,z0),(x1,0,z0),(x1,0,z1),(x0,0,z1),(x0+e,-d,z0+e),(x1-e,-d,z0+e),(x1-e,-d,z1-e),(x0+e,-d,z1-e)]
        F+=[(n+4,n+5,n+6,n+7),(n,n+1,n+5,n+4),(n+1,n+2,n+6,n+5),(n+2,n+3,n+7,n+6),(n+3,n,n+4,n+7)]
mesh('tiles',v,F,tile)
arch=lambda r,bz: [(r,bz)]+[(r*math.cos(a),cz+r*math.sin(a)) for a in [math.pi*i/60 for i in range(61)]]+[(-r,bz)]
plate([(-4,-.2),(4,-.2),(4,4),(-4,4)],[arch(R+.10,bot-.09)[::-1]],.001,.02,grout,.0)
plate(arch(R+.14,bot-.1),[arch(R+.02,bot-.0)[::-1]],-.05,.10,brass,.012,6)
plate(arch(R+.03,bot-.1),[arch(R-.03,bot+.0)[::-1]],-.02,.16,brass,.008,5)
box((-R-.26,R+.26),(-.20,.20),(bot-.10,bot-.02),mar,.018,seg=6); box((-R-.20,R+.20),(-.12,.1),(bot-.17,bot-.10),mar,.012)
# bulbs round the arch
bl=emit('#ffd58a',9)
for i in range(17):
    a=math.pi*i/16; x,z=(R+.195)*math.cos(a),cz+(R+.195)*math.sin(a); lathe([(0,0),(.022,0),(.022,.012),(0,.012)],brass,(x,-.006,z),24).rotation_euler=(math.pi/2,0,0); sphere((x,-.038,z),.021,bl,seg=20)
    if i%2==0: point((x,-.10,z),.03,1.1,'#ffc77a')
for sg in (-1,1):
    for k in range(1,4): x,z=sg*(R+.195),cz-k*.135; lathe([(0,0),(.022,0),(.022,.012),(0,.012)],brass,(x,-.006,z),24).rotation_euler=(math.pi/2,0,0); sphere((x,-.038,z),.021,bl,seg=20)
# glass with a round grille to speak through and a slot to pass money
gl,nt,bs=__import__('kit')._mat('pane'); nt.nodes.clear(); N=nt.nodes.new; o=N('ShaderNodeOutputMaterial'); mx=N('ShaderNodeMixShader'); g=N('ShaderNodeBsdfGlossy'); g.inputs['Roughness'].default_value=.0; tr=N('ShaderNodeBsdfTransparent'); fr=N('ShaderNodeFresnel'); fr.inputs[0].default_value=1.45
nt.links.new(fr.outputs[0],mx.inputs[0]); nt.links.new(tr.outputs[0],mx.inputs[1]); nt.links.new(g.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],o.inputs[0])
hole=lambda x,z,r,n=40: [(x+r*math.cos(-2*math.pi*i/n),z+r*math.sin(-2*math.pi*i/n)) for i in range(n)]
sl=[(-.17,bot),(-.17,bot+.05)]+[(-.17+.04-.04*math.cos(a),bot+.05+.04*math.sin(a)) for a in (0,.5,1,1.57)]+[(.17-.04+.04*math.sin(a),bot+.05+.04*math.cos(a)) for a in (0,.5,1,1.57)]+[(.17,bot)]
plate(arch(R-.02,bot-.01),[hole(0,1.47,.075)],.06,.006,gl,.0)
plate(hole(0,1.47,.092)[::-1],[hole(0,1.47,.066)],.045,.02,brass,.005,5)
for i in range(-2,3): box((i*.024-.005,i*.024+.005),(.052,.058),(1.47-math.sqrt(.07**2-(i*.024)**2),1.47+math.sqrt(.07**2-(i*.024)**2)),brass,.002)
box((-.21,.21),(.04,.075),(bot-.02,bot+.004),brass,.004); 
for sg in (-1,1): box((sg*.19-.012,sg*.19+.012),(.045,.07),(bot,bot+.11),brass,.004)
box((-.20,.20),(.045,.07),(bot+.10,bot+.122),brass,.005)
tr_=lathe([(0,0),(.12,0),(.15,.010),(.152,.012),(.148,.013),(.118,.004),(0,.004)],brass,(0,-.07,bot-.02)); tr_.scale=(1,.7,1)
# inside: warm wooden booth, shelves, rolls of tickets, a popcorn box, a lamp
iw=wood('#a8683a','#6e3c1c',rough=.4,axis='z'); mesh('ib',[(-1,.95,.4),(1,.95,.4),(1,.95,2.6),(-1,.95,2.6)],[(0,1,2,3)],iw); 
for x in (-.95,.95): mesh('is',[(x,.1,.4),(x,.95,.4),(x,.95,2.6),(x,.1,2.6)],[(0,1,2,3)],iw)
mesh('it',[(-1,.1,2.3),(1,.1,2.3),(1,.95,2.3),(-1,.95,2.3)],[(0,1,2,3)],iw); box((-1,1),(.13,.95),(.92,.96),wood('#7a4a28','#4a2a14'),.006)
sh=wood('#8a5530','#5a331a'); 
for z in (1.50,1.80): box((-.9,.9),(.74,.95),(z,z+.022),sh,.004)
rc=['#d5534a','#e8c86a','#5f9ea0','#e9dcc0','#c97a9a']; rnd=random.Random(4)
for z,xs in ((1.522,(-.42,-.29,-.16,.20,.33,.46)),(1.822,(-.30,-.17,.05,.18,.31))):
    for x in xs: lathe([(.018,0),(.055,0),(.055,.052),(.018,.052)],paint(rnd.choice(rc),rough=.8,bump=.1),(x,.84,z)); 
for x in (-.02,):
    o=lathe([(.0,0),(.045,0),(.062,.15),(.060,.15),(.043,.004),(0,.004)],fabric('#f3ece0',trans=.1,stripe=('#c9473c',8,'X',.5)),(x,.84,1.522)); 
    for k in range(60): a=rnd.uniform(0,6.3); r=.055*math.sqrt(rnd.random()); sphere((x+r*math.cos(a),.84+r*math.sin(a),1.522+.148+.035*(1-(r/.055)**2)+rnd.uniform(-.004,.008)),rnd.uniform(.009,.013),paint('#f6e6b4',rough=.8,var=.1) if k==0 else bpy.data.materials['pop'],seg=10) if k else sphere((x,.84,1.69),.012,bpy.data.materials.get('pop') or __import__('kit').plain('#f6e6b4',.8,name='pop'))
# the ticket machine with three tickets half out
box((-.40,-.24),(.30,.50),(.96,1.13),paint('#6a3a5a',rough=.25,coat=.5,var=.02),.02,seg=5); box((.26,.42),(.30,.52),(.96,1.08),paint('#3a3f48',rough=.3),.012)
lathe([(0,0),(.10,0),(.085,.10),(.02,.15),(0,.15)],plain('#2f6a55',.25,coat=.6),(0,.62,2.10)); point((0,.62,2.06),.05,16,'#ffcf8e'); point((-.5,.4,2.1),.08,5,'#ffcf8e'); point((.5,.4,2.1),.08,5,'#ffcf8e')
sg=emit('#ffe9bd',1.6)
world('#fff',.25,[(0,'#5a5a78'),(1,'#2c3050')]); area((-1.6,-2.6,2.9),(58,0,-26),1.2,26,'#cfe0ff'); area((1.8,-2.4,1.2),(85,0,34),1.0,12,'#ffd3a8')
if V=='wide': cam(2.5,(0,0),(1.58,1.6),3.0,(1400,1050))
else: cam(1.7,(0,0),(1.62,1.6),3.0,(1000,1000))
render(f'booth-{V}',.25)
