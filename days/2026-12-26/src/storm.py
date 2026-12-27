from ext import *
V=ARGS[0] if ARGS else 'wide'; s=reset(); s.render.film_transparent=False; rnd=random.Random(12)
wall=plaster('#7488a0',bump=.2,var=.05); white=paint('#dcdad2',rough=.35,var=.04,bump=.1,scale=5,coat=.2,wear=.5)
W=(-.95,.55,.90,2.12) ; H=2.7 if V=='wide' else 3.6
room(-3.2,4.6,0,H,3.4,wall,wood('#7a5a42','#47311f')); wall_with_hole(-3.2,4.6,0,H,[W],wall,.22,white)
for x in ((W[0]-.11,W[0]+.004),(W[1]-.004,W[1]+.11)): box(x,(-.025,.02),(W[2]-.02,W[3]+.11),white,.008)
box((W[0]-.13,W[1]+.13),(-.034,.02),(W[3]-.004,W[3]+.12),white,.01)
f=.04
for x in ((W[0],W[0]+f),(W[1]-f,W[1])): box(x,(.08,.2),(W[2],W[3]),white,.004)
box((W[0],W[1]),(.081,.2),(W[3]-f,W[3]),white,.004); mid=(W[2]+W[3])/2
def grid(x0,x1): w=x1-x0; return (x0+w/3,x0+2*w/3)
x0,x1=W[0]+f,W[1]-f; sash(x0,x1,W[2]+.01,mid+.02,.095,white,.045,muntx=grid(x0,x1),mw=.02); sash(x0,x1,mid-.02,W[3]-f,.135,white,.045,muntx=grid(x0,x1),mw=.02)
box((W[0]-.16,W[1]+.16),(-.13,.1),(W[2]-.04,W[2]),white,.012,seg=5); Z=W[2]
lathe([(0,0),(.018,0),(.018,.012),(0,.014)],plain('#b08a45',.3,1),((x0+x1)/2,.10,mid+.02))
# the lamp on a small table to the side of the window
tx=1.18 if V=='wide' else .74; ty=-.34; TZ=.92
tw=wood('#8a5c3a','#54351f',rough=.35); lathe([(0,0),(.24,0),(.245,.012),(.24,.028),(0,.028)],tw,(tx,ty,TZ-.028)); lathe([(0,0),(.028,0),(.024,.4),(.03,.86),(0,.86)],tw,(tx,ty,TZ-.9))
cer=paint('#4c7f86',rough=.12,var=.08,coat=.8,bump=.02); lathe([(0,0),(.058,0),(.062,.01),(.05,.02),(.078,.07),(.088,.12),(.070,.18),(.032,.225),(.020,.24),(.018,.27),(0,.27)],cer,(tx,ty,TZ))
br=plain('#b08a45',.25,1); lathe([(0,.27),(.012,.27),(.012,.33),(0,.33)],br,(tx,ty,TZ))
shade=fabric('#f1e4c6',trans=.72,weave=700); lathe([(.165,.29),(.105,.52)],shade,(tx,ty,TZ),seg=96); lathe([(.1655,.29),(.1665,.296),(.1640,.302)],br,(tx,ty,TZ)); lathe([(.1055,.514),(.1065,.52),(.1035,.523)],br,(tx,ty,TZ))
bulb=emit('#ffe0ae',18); sb=sphere((tx,ty,TZ+.385),.030,bulb); lp=point((tx,ty,TZ+.385),.035,75,'#ffd9ae')
if V=='wide':
    bk=['#a8553c','#d9cba4','#3f5a6e']; z=TZ
    for i,c in enumerate(bk): o=box((tx-.20+.01*i,tx-.045+.006*i),(ty-.20,ty-.08+.004*i),(z,z+.024),paint(c,rough=.6),.003); z+=.0245
fl2=area((2.7,-2.2,2.3),(66,0,14),1.8,26,'#ffe2bf')
# a torch that is no longer needed, lying on the sill
to=lathe([(0,0),(.017,0),(.017,.12),(.027,.145),(.027,.175),(0,.175)],plain('#c9a227',.35),(-.55,-.05,Z+.027)); to.rotation_euler=(0,math.pi/2,.25)
lathe([(0,.0),(.021,0),(.021,.055),(.018,.057),(0,.05)],paint('#efe3c8',sss=.6,rough=.5),(-.18,-.04,Z))
# the road outside: twelve houses, each for about 20,000 homes and businesses
sn=paint('#d7dde4',rough=.8,var=.05,scale=.4,bump=.3); haze(sn,D=300,col='#3a4866',strength=.35)
HZ=lambda y: -5.0+(0 if y<48 else (y-48)*.19 if y<74 else 4.94+(y-74)*.23)
v=[];F=[]; nx,ny=160,90
for j in range(ny+1):
    for i in range(nx+1):
        x=(i/nx-.5)*170; y=3+j/ny*150; z=HZ(y)+.25*noise.noise(Vector((x*.12,y*.12,0)))-.25*math.exp(-((y-47)/3)**2); v.append((x,y,z))
for j in range(ny):
    for i in range(nx): a=j*(nx+1)+i; F.append((a,a+1,a+nx+2,a+nx+1))
mesh('snow',v,F,sn,True)
def gz(x,y): return HZ(y)+.25*noise.noise(Vector((x*.12,y*.12,0)))
rf=haze(paint('#dfe5ec',rough=.8,var=.03,bump=.2),D=300,col='#3a4866',strength=.35); dkw=plain('#0c1118',.12,coat=1); WINS=[]; onm=emit('#ffbf6a',0); K=[n for n in onm.node_tree.nodes if n.type=='EMISSION'][0]
cols=['#8c4a3c','#5f7280','#b9a679','#6f7f68','#c2c4c0','#7a5a4a']
def house(x,y,on,k):
    z=gz(x,y)-.3; w=5.4; d=4.6; h=3.3+.5*(k%2); c=haze(paint(cols[k%6],rough=.8,var=.08,bump=.1),D=300,col='#3a4866',strength=.35); tr=haze(plain('#cfd3d6',.6),D=300,col='#3a4866',strength=.35)
    box((x-w/2,x+w/2),(y,y+d),(z,z+h),c,.03)
    mesh('gab',[(x-w/2,y,z+h),(x+w/2,y,z+h),(x,y,z+h+2.3)],[(0,1,2)],c)
    r=.45; 
    for sg in (-1,1): 
        X0=x; X1=x+sg*(w/2+r); Zt=z+h+2.45; Zb=z+h-.32
        q=[(X0,y-.4,Zt),(X1,y-.4,Zb),(X1,y+d+.4,Zb),(X0,y+d+.4,Zt)]; mesh('roof',q+[(a,b,c_+.22) for a,b,c_ in q],[(0,1,2,3),(7,6,5,4),(0,4,5,1),(1,5,6,2),(3,2,6,7)],rf)
    box((x+.9,x+1.5),(y+2,y+2.6),(z+h+.8,z+h+3.0),haze(paint('#7a4a3e',rough=.9),D=300,col='#3a4866',strength=.35),.02)
    m=onm if on else dkw
    for wx,wz,ww,wh in ((-1.7,1.0,1.0,1.25),(1.55,1.0,1.0,1.25),(-1.45,h+.05-.55 if False else 2.35,.9,.95),(1.45,2.35,.9,.95),(0,h+.45,.7,.85)):
        if wz+wh>h+.1 and wx!=0: continue
        box((x+wx-ww/2-.09,x+wx+ww/2+.09),(y-.05,y+.02),(z+wz-.09,z+wz+wh+.09),tr,.01); mesh('win',[(x+wx-ww/2,y-.06,z+wz),(x+wx+ww/2,y-.06,z+wz),(x+wx+ww/2,y-.06,z+wz+wh),(x+wx-ww/2,y-.06,z+wz+wh)],[(0,1,2,3)],m)
        box((x+wx-.03,x+wx+.03),(y-.075,y-.05),(z+wz,z+wz+wh),tr,0); box((x+wx-ww/2,x+wx+ww/2),(y-.075,y-.05),(z+wz+wh/2-.03,z+wz+wh/2+.03),tr,0)
    box((x-.45,x+.45),(y-.07,y+.02),(z+.2,z+2.25),haze(plain('#3d4b52',.5),D=300,col='#3a4866',strength=.35),.01)
P=[]
# three rising rows of four, so all twelve can be counted
for r,(y,A) in enumerate(((52,(-.188,-.070,.048,.166)),(73,(-.130,-.012,.106,.206)),(99,(-.190,-.070,.050,.168)))):
    for c in range(4): P.append((A[c]*y-.2,y,r,c))
OFF={(0,3),(1,1),(2,0),(2,3)}
for k,(x,y,r,c) in enumerate(P): house(x,y,(r,c) not in OFF,k)
bark=haze(plain('#20242c',.9),D=300,col='#3a4866',strength=.35)
for i,(x,y,h) in enumerate([(-34,118,12),(-13,122,12),(1,121,12),(12,123,11),(27,119,12),(6.2,41,5.5),(-14.2,76,7)]): tree(x,y,gz(x,y)-.2,h,bark,seed=i+3,depth=6,twig=.02)
SKY=[(0,'#4a5a80'),(.05,'#3a4a72'),(.3,'#22305a'),(1,'#121c3c')]
if V=='wide': cam(4.5,(.98,-.2),(1.50,1.62),2.7,(2000,1060))
else: cam(1.95,(.02,-.2),(1.72,1.62),2.7,(1080,1300))
w=world('#fff',.8,SKY); moon=sun((52,0,-38),.35,'#b9cdf5',1.5); fill=area((-1.3,-2.6,2.2),(72,0,0),2.0,6,'#b4c4e4')
show([lp,sb,fl2],False); render(f'storm-{V}-dark',1.1)
w.inputs[1].default_value=0; moon.hide_render=True; fill.hide_render=True; show([lp,sb,fl2],True); render(f'storm-{V}-lamp',.75)
show([lp,sb,fl2],False); K.inputs[1].default_value=2.2; render(f'storm-{V}-houses',.5)
