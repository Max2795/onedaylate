# A polling station: a clear box filled to exactly the turnout, 33.2%, with October's 68.9% marked on the plastic.
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from desk import *
MODE=ARGS[0]; s=setup(1900,1080,int(os.environ.get('SPP','160'))); world('#cfd8ea',.9)
BW,BD,BH=38,30,44; TURN=.332; OCT=.689
wd=wood('#d8b48a','#b98c5e',.35,.06); box((-90,70),(-34,34),(-3,0),wd,.5)
wall_m=paint('#c3cdd8',rough=.9,var=.03,bump=.05,scale=.03,name='wall'); mesh('wall',[(-400,190,-90),(400,190,-90),(400,190,300),(-400,190,300)],[(0,1,2,3)],wall_m)
mesh('wains',[(-400,189,-90),(400,189,-90),(400,189,26),(-400,189,26)],[(0,1,2,3)],paint('#5f86a8',rough=.6,var=.04,scale=.05))
mesh('floor',[(-400,-200,-90),(400,-200,-90),(400,190,-90),(-400,190,-90)],[(0,1,2,3)],wood('#9a7450','#7a5636',.3,.02))
card=paint('#d6c3a3',rough=.9,var=.05,scale=.2,name='card')      # cardboard screens on school desks behind
for i,x in enumerate((-150,-78,-6,66,138)):
    box((x-28,x+28),(112,142),(-18,-14),wd,.4); 
    for a in (-26,26): box((x+a-1,x+a+1),(114,140),(-90,-18),plain('#39465a',.4),.2)
    box((x-24,x+24),(134,135),(-14,34),card,.1)
    for sgn in (-1,1): q=box((-.5,.5),(-15,15),(-14,34),card,.1); q.location=(x+sgn*24,121,0); q.rotation_euler=(0,0,sgn*.16)
ac=plain('#f2f8ff',.03,name='acryl',trans=1,ior=1.18); T=.5
for a in (((-BW/2,-BW/2+T),(-BD/2,BD/2),(0,BH)),((BW/2-T,BW/2),(-BD/2,BD/2),(0,BH)),((-BW/2+T,BW/2-T),(-BD/2,-BD/2+T),(0,BH)),((-BW/2+T,BW/2-T),(BD/2-T,BD/2),(0,BH)),((-BW/2+T,BW/2-T),(-BD/2+T,BD/2-T),(0,T))): box(*a,ac,.06)
lid=plain('#2440d8',.35,coat=.4,name='lid')
SL=(-7,7,-1.4,1.4)
for a in (((-BW/2-.8,SL[0]),(-BD/2-.8,BD/2+.8)),((SL[1],BW/2+.8),(-BD/2-.8,BD/2+.8)),((SL[0],SL[1]),(-BD/2-.8,SL[2])),((SL[0],SL[1]),(SL[3],BD/2+.8))): box(a[0],a[1],(BH,BH+1.8),lid,.0)
for a in (((-BW/2-.8,BW/2+.8),(-BD/2-.8,-BD/2)),((-BW/2-.8,BW/2+.8),(BD/2,BD/2+.8))): box(a[0],a[1],(BH-2.4,BH+1.8),lid,.12)
sealm=plain('#c5140a',.4)
for x in (-14,14): tube([(x,-BD/2-.9,BH-.4),(x+.6,-BD/2-1.6,BH-2.8),(x+.2,-BD/2-1.3,BH-4.6)],.16,sealm,kind='NURBS'); box((x-.9,x+1.3),(-BD/2-1.7,-BD/2-1.2),(BH-6.4,BH-4.4),sealm,.1)
def level(frac,txt,col):
    z=T+frac*(BH-T); m=plain(col,.5,name='tape'); box((-BW/2+T,BW/2-T),(-BD/2-.05,-BD/2-.01),(z-.16,z+.16),m,0)
    box((BW/2-13.6,BW/2-.8),(-BD/2-.10,-BD/2-.02),(z+.4,z+3.6),m,.0); c=text(txt,(BW/2-7.2,-BD/2-.13,z+1.15),2.15,plain('#ffffff',.6),align='CENTER'); c.data.font=bpy.data.fonts.load(os.path.join(FONTS,'libre-franklin-800.ttf'),check_existing=True)
level(TURN,'Sunday 33%','#c5140a'); level(OCT,'October 69%','#1d2f9e')
# ballots: folded slips
wh=[paint(c,rough=.8,var=.02,bump=.05,scale=.4,name='slip') for c in ('#f7f7fb','#eef0f8','#fbfbfb')]; pr=plain('#5d6480',.8)
# No physics engine: every slip lands on a height map of the pile below it, tilts to the slope it finds, and raises it.
import numpy as np
random.seed(8); TARGET=T+TURN*(BH-T); FR=120; gx,gy=np.meshgrid(np.arange(-18,18.5,.5),np.arange(-14,14.5,.5)); hm=np.full(gx.shape,T,float); slips=[]
while hm.mean()<TARGET-2.1 and len(slips)<900:
    w,h,op=random.uniform(9,11),random.uniform(6.2,7.4),random.uniform(.35,1.1); a=random.uniform(0,6.28)
    best=None
    for _ in range(5):                                      # falls towards the lower of a few places
        x,y=random.uniform(-14.2,14.2),random.uniform(-10.4,10.4); u=(gx-x)*math.cos(a)+(gy-y)*math.sin(a); v=-(gx-x)*math.sin(a)+(gy-y)*math.cos(a); M=(abs(u)<w/2)&(abs(v)<h/2)
        z=np.percentile(hm[M],70)
        if best is None or z<best[0]: best=(z,x,y,M,u,v)
    z,x,y,M,u,v=best; A=np.c_[u[M],v[M],np.ones(M.sum())]; c,*_=np.linalg.lstsq(A,hm[M],rcond=None); sx,sy=(max(-.55,min(.55,q+random.uniform(-.13,.13))) for q in c[:2]); z0=max(c[2],z-.3)+op*.45
    hm[M]=np.maximum(hm[M],z0+sx*u[M]+sy*v[M]+op*.32)
    ext=math.hypot(w,h)/2; x=max(-BW/2+T+ext*.86,min(BW/2-T-ext*.86,x)); y=max(-BD/2+T+ext*.86,min(BD/2-T-ext*.86,y))
    k=len(slips)
    vv=[(-w/2,0,0),(w/2,0,0),(w/2,h,op/2),(-w/2,h,op/2),(w/2,h,-op/2),(-w/2,h,-op/2)]; vv=[(p,q-h/2,r) for p,q,r in vv]
    o=mesh('slip',vv,[(0,1,2,3),(0,5,4,1)],wh[k%3]); so=o.modifiers.new('s','SOLIDIFY'); so.thickness=.07; so.offset=0
    zz=lambda q: .07+op/2*((q+h/2)/h)
    for c_ in range(3):
        q=-h*.25+c_*1.5; l=mesh('ln',[(-w*.36,q,zz(q)),(w*.2,q,zz(q)),(w*.2,q+.35,zz(q+.35)),(-w*.36,q+.35,zz(q+.35))],[(0,1,2,3)],pr); l.parent=o
    R=Matrix.Rotation(a,4,'Z')@Matrix.Rotation(-math.atan(sx),4,'Y')@Matrix.Rotation(math.atan(sy),4,'X')
    if random.random()<.3: R=R@Matrix.Rotation(math.pi,4,'X')
    slips.append((o,Vector((x,y,z0)),R.to_quaternion(),Vector((random.uniform(-3,3),0,BH+3)),Quaternion((random.uniform(-1,1),random.uniform(-1,1),.4),random.uniform(2,4))))
print('DBG',len(slips),hm.mean(),TARGET,hm.max())
def frame(i):
    n=len(slips)
    for k,(o,p,q,s0,tw) in enumerate(slips):
        t0=2+(FR-24)*(k/n); d=11; t=(i-t0)/d; o.rotation_mode='QUATERNION'; hid=t<0; o.hide_render=hid
        for c in o.children: c.hide_render=hid
        if t>=1: o.location=p; o.rotation_quaternion=q
        elif t>=0:
            e=t*t; o.location=(s0.x+(p.x-s0.x)*t,s0.y+(p.y-s0.y)*t,s0.z+(p.z-s0.z)*e); o.rotation_quaternion=(Quaternion((1,0,0),1.45)).slerp(tw@q,min(1,t*1.6)).slerp(q,t*t)
key=area((-70,-60,95),(0,0,0),50,95000,'#fff6e6'); key.rotation_euler=(Vector((0,0,15))-Vector((-70,-60,95))).to_track_quat('-Z','Y').to_euler()
area((90,10,70),(0,0,0),40,38000,'#d5e2ff').rotation_euler=(Vector((0,0,15))-Vector((90,10,70))).to_track_quat('-Z','Y').to_euler()
area((0,120,150),(0,0,0),160,120000,'#eaf0ff')
look((-14,-128,44),(-25,0,23),40,2.2,(0,-15,20))
if MODE=='still': f=int(ARGS[1]); frame(f); still(f'ballot-{f}')
else:
    for i in range(0,FR+1): frame(i); s.render.image_settings.file_format='PNG'; s.render.filepath=os.path.join(OUT,'ballot',f'{i:04d}.png'); bpy.ops.render.render(write_still=True)
