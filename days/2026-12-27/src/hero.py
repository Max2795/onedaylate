# The opening: the pen that will not sign, the stamp that comes down anyway.
#   blender -b -P hero.py -- wide|tall still|film|nopen|pen   (Q=0.4 for a draft)
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from desk import *
MORN=ARGS[0].startswith('m-'); VIEW,MODE=ARGS[0].replace('m-',''),ARGS[1]; FR=int(ARGS[2]) if len(ARGS)>2 else None
SIZE={'wide':(2000,1160),'tall':(1240,1300)}[VIEW]
FPS=24; T1,T2,T3=4.6,6.3,8.0; END=int(T3*FPS)
s=setup(*SIZE,int(os.environ.get('SPP','160')))
world('#4a5688',.45)
pad=box((-60,46),(-34,21),(-1,0),leather(),.25)
mesh('desk',[(-200,-120,-1),(200,-120,-1),(200,160,-1),(-200,160,-1)],[(0,1,2,3)],wood('#4a2413','#200c05',.22,.05))
th=plain('#f0d2a0',.8)                                     # stitching along the pad
for i in range(110):
    x=-59+i*.97
    if x<45: q=tube([(x,20.1,.03),(x+.55,20.1,.03)],.075,th); 
RZ=math.radians(7); C=Vector((3.0,9.2,0))                   # paper centre so that the signature line sits near the origin
R=Matrix.Rotation(RZ,3,'Z')
def P(x,y,z=0): v=R@Vector((x,y,0)); return Vector((v.x+C0.x,v.y+C0.y,z))
C0=Vector((2.0,-9.2,0)); C0=Vector((0,0,0))-(R@Vector((-2.0,-9.2,0)))
def lay(o,dx=0,dy=0,rz=0): o.rotation_euler=(0,0,RZ+rz); o.location=(C0.x+dx,C0.y+dy,o.location.z)
bl,_=tex_mat('t_blank.png','blank')
for k,(dx,dy,rz) in enumerate([(.5,.35,-.035),(-.35,.5,.022),(.2,.15,-.012)]):
    q=paper(21.6,28,bl,z=.02+.05*k,seed=3+k,wave=.05); lay(q,dx,dy,rz)
pm,MK=tex_mat('t_bill.png','bill','t_marksheet.png')
top=paper(21.6,28,pm,z=.19,seed=9,wave=.05,curl=((1,-1,.55),(-1,-1,.25)),n=110); lay(top)
pn=pen(); dp=drop(); dp.parent=pn
st,dr=stamp(scale=1.2)
B=bottle((12.0,-9.0,0) if VIEW=='wide' else (11.6,-11.6,0)); B.rotation_euler=(0,0,.5)
lamp((19.5,21.5,0),1,rz=math.radians(28),tilt=8)
area((23,14,24),(0,0,0),5,17500,'#ffd7a8',spread=130).rotation_euler=(Vector((2,-1,0))-Vector((23,14,24))).to_track_quat('-Z','Y').to_euler()
area((-60,-30,55),(0,0,0),50,6500,'#a9b8ff').rotation_euler=(Vector((0,0,0))-Vector((-60,-30,55))).to_track_quat('-Z','Y').to_euler()
area((0,60,40),(0,0,0),40,6000,'#ffd9ae').rotation_euler=(Vector((0,0,0))-Vector((0,60,40))).to_track_quat('-Z','Y').to_euler()
# ---- what moves -----------------------------------------------------------------
sm=lambda t: 0 if t<=0 else 1 if t>=1 else t*t*t*(t*(6*t-15)+10)
seg=lambda t,a,b: sm((t-a)/(b-a))
def aim(d,roll=0): return Vector(d).normalized().to_track_quat('Z','Y')@Quaternion((0,0,1),roll)
LIE=(P(-9.6,-13.0-2.3,.70),aim((1,.10,-.004),math.radians(-60)))
AIR=(P(-3.4,-8.9,5.2),aim((.62,-.30,.86),math.radians(28)))
NIB=(P(-5.3,-9.16,.62),aim((.60,-.34,.80),math.radians(24)))
DROPT=P(-5.3,-9.16,0)
def pose(o,a,b,k,arc=0):
    o.location=a[0].lerp(b[0],k)+Vector((0,0,arc*math.sin(math.pi*k))); o.rotation_mode='QUATERNION'; o.rotation_quaternion=a[1].slerp(b[1],k)
HOME=P(6.9,-.7,.23); LAND=P(6.55,-8.2,.23)
def state(t):
    # pen: up 0.2-1.4, down to the line 1.4-2.2, shiver, away 3.2-4.4
    if t<1.4: pose(pn,LIE,AIR,seg(t,.15,1.35),1.5)
    elif t<3.15: pose(pn,AIR,NIB,seg(t,1.35,2.15))
    else: pose(pn,NIB,LIE,seg(t,3.15,4.45),4.2)
    if 2.0<t<3.2:
        k=seg(t,2.0,2.3)*(1-seg(t,3.0,3.2)); pn.location+=Vector((.035*math.sin(t*41),.02*math.sin(t*53),.05*math.sin(t*9)))*k
    r=.235*seg(t,1.7,2.9)*(1-seg(t,3.15,3.55)); dp.scale=(max(r,1e-4),max(r,1e-4),max(r*1.12,1e-4)); dp.rotation_mode='QUATERNION'
    dp.rotation_quaternion=pn.rotation_quaternion.inverted(); dp.location=pn.rotation_quaternion.inverted()@Vector((0,0,-r*.95))
    # wheels: 27 .. 1 between 4.5 and 5.75
    k=0
    for i in range(5): k+=seg(t,4.5+i*.22,4.5+i*.22+.19)
    turn(dr,'D',k); turn(dr,'M',seg(t,5.38,5.57)); turn(dr,'Y',seg(t,5.38,5.57))
    # stamp: rises, travels, slams at 6.3, rests, lifts off and goes home
    a,b=HOME,LAND
    if t<5.6: l,z,til=0,0,0
    elif t<6.12: q=seg(t,5.6,6.12); l,z,til=q,6.2*q,.10*q
    elif t<6.3: q=(t-6.12)/.18; l,z,til=1,6.2*(1-q*q),.10*(1-q)
    elif t<6.72: q=(t-6.3)/.42; l,z,til=1,max(0,.0),0
    elif t<7.75: q=seg(t,6.72,7.75); l,z,til=1-q,5.0*math.sin(math.pi*min(1,q*1.0)),.08*math.sin(math.pi*q)
    else: l,z,til=0,0,0
    p=a.lerp(b,l); st.location=(p.x,p.y,p.z+z); st.rotation_euler=(til,0,RZ+math.radians(5)*l-.05*(1-l))
    if MK: MK.outputs[0].default_value=1 if t>=6.3 else 0
    if 6.3<=t<6.8:                                     # everything on the desk jumps
        j=math.exp(-(t-6.3)*9)*abs(math.sin((t-6.3)*26)); pn.location.z+=.55*j; top.location.z=.10*j
    else: top.location.z=0
if MORN:                                                    # the same desk the next morning: lamp out, sun through a window
    for o in list(bpy.data.objects):
        if o.type=='LIGHT': o.hide_render=True
    world('#a9bfe8',.62); sun((58,0,-62),7.5,'#ffd9a6',.7)
    D=Matrix.Rotation(math.radians(-62),4,'Z')@Matrix.Rotation(math.radians(58),4,'X'); dv=(D@Vector((0,0,1))).normalized(); rt=(D@Vector((1,0,0))).normalized(); up=(D@Vector((0,1,0))).normalized(); ct=Vector((-2,-9,0))+dv*120
    def bar(u0,u1,v0,v1): mesh('gobo',[tuple(ct+rt*a+up*b) for a,b in ((u0,v0),(u1,v0),(u1,v1),(u0,v1))],[(0,1,2,3)],plain('#000000',1)).visible_camera=False
    for a in ((-300,-19,-300,300),(17,300,-300,300),(-19,17,-300,-13),(-19,17,17,300),(-1.8,-.3,-13,17),(-19,17,2.0,3.2)): bar(*a)
    sl,_=tex_mat('t_slip.png','slip'); q=paper(17,10.5,sl,z=.05,seed=21,wave=.10,curl=((1,1,.6),(1,-1,.25))); SZ=math.radians(-5); q.rotation_euler=(0,0,SZ); q.location=(-3.2,-15.0,0)
    LIE=(Vector((9.6,-19.5,.70)),aim((.30,1,-.004),math.radians(-60))); st.location=HOME; B.location=(-17.5,3,0); B.rotation_euler=(0,0,-.2); TL=.05
    if VIEW=='wide': look((-2,-41,30),(-8.6,-7.2,0),35,8,(0,-13,0))
    else: look((-1.5,-42,38),(-1.5,-9.6,0),50,8,(0,-13,0))
elif VIEW=='wide': look((-3.0,-29,27.5),(-4.6,1.3,0),36,5.6,(0,-1,1))
else: look((1.0,-29,29),(1.0,.9,0),46,5.6,(0,-1,1))
if MODE=='still':
    state(FR/FPS if FR is not None else T3); still(('morning-' if MORN else 'hero-')+f'{VIEW}'+('' if MORN else f'-{FR if FR is not None else "end"}'))
elif MODE=='nopen':
    state(0)
    for o in [pn]+list(pn.children): o.hide_render=True
    still(f'hero-{VIEW}-nopen')
elif MODE=='film':
    a=FR or 0; b=int(ARGS[3]) if len(ARGS)>3 else END
    for f in range(a,b+1):
        state(f/FPS); s.render.image_settings.file_format='PNG'; s.render.filepath=os.path.join(OUT,f'film-{VIEW}',f'{f:04d}.png'); bpy.ops.render.render(write_still=True)
from bpy_extras.object_utils import world_to_camera_view as wc
for n,p in (('lineL',P(-7.4,-9.2)),('lineR',P(2.8,-9.2)),('tl',P(-10.8,14)),('bl',P(-10.8,-14)),('br',P(10.8,-14)),('tr',P(10.8,14)),('nib',NIB[0]),('lie',LIE[0]),('mark',P(3.0,-8.2))):
    v=wc(s,s.camera,p); print('PT',n,round(v.x,4),round(1-v.y,4))

if MORN:
    Sm=Matrix.Rotation(SZ,3,'Z'); L_=lambda x,y: Sm@Vector((x-8.5,5.25-y,0))+Vector((-3.2,-15.0,.12))
    for n,p in (('slipL',L_(1.1,8.55)),('slipR',L_(15.9,8.55)),('slipTL',L_(1.1,5.6)),('slipTR',L_(15.9,5.6))): v=wc(s,s.camera,p); print('PT',n,round(v.x,4),round(1-v.y,4))
if MODE=='pen':                                              # the pen as a cut-out with its own shadow, for the reader's hand
    s.render.film_transparent=True
    for o in bpy.data.objects:
        if o.type in ('MESH','CURVE','FONT') and o.parent is not pn: o.hide_render=True
    state(2.6); dp.hide_render=True; cp=mesh('catch',[(-90,-60,.21),(90,-60,.21),(90,60,.21),(-90,60,.21)],[(0,1,2,3)],plain('#ffffff',1)); cp.is_shadow_catcher=True   # one plane, so the shadow runs on over the leather
    pn.location=P(-5.3,-9.16,.24); still(f'pen-{VIEW}'); v=wc(s,s.camera,pn.location); print('PT tip',round(v.x,4),round(1-v.y,4))
