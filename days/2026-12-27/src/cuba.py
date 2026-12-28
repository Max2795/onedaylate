# The order nobody has given: a folder open on the same desk, one blank sheet, the pen capped, the lamp turned low.
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from desk import *
VIEW=ARGS[0]; SIZE={'wide':(2100,1000),'tall':(1100,1000)}[VIEW]
s=setup(*SIZE,int(os.environ.get('SPP','260'))); world('#2c3868',.55)
box((-90,90),(-34,26),(-1,0),leather('#8a5a3c','#5f3820'),.25); mesh('desk',[(-300,-120,-1),(300,-120,-1),(300,260,-1),(-300,260,-1)],[(0,1,2,3)],wood('#3a2016','#1a0d08',.25,.05))
fo=leather('#31406e','#22305a',grain=7,bump=.22,rough=.5,name='folder'); lin_=paint('#c9c6dc',rough=.95,var=.03,bump=.1,scale=2,name='lining')
G=[]
G.append(box((-25,-.35),(-16.5,16.5),(.0,.42),fo,.18)); G.append(box((.35,25),(-16.5,16.5),(.0,.42),fo,.18)); G.append(box((-.6,.6),(-16.5,16.5),(-.02,.20),fo,.09))
G.append(box((-24,-1.1),(-15.5,15.5),(.40,.46),lin_,.02)); G.append(box((1.1,24),(-15.5,15.5),(.40,.46),lin_,.02))
bl,_=tex_mat('t_blank.png','blank'); p=paper(20.4,28,bl,z=.56,seed=5,wave=.10,curl=((1,-1,.9),(1,1,.35))); p.location=(12.6,0,0); p.rotation_euler=(0,0,-.012); G.append(p)
tube([(-.0,-16.5,.35),(.1,-8,.42),(-.1,4,.42),(.0,16.7,.35),(.6,20.5,.1),(1.6,23.5,.05)],.10,plain('#c5140a',.7)).data.bevel_depth=.13
g=group('F',G); g.rotation_euler=(0,0,math.radians(-7))
# the pen, capped
res=plain('#2440d8',.14,coat=1); go=brass(.18); c=[lathe([(0,-.1),(.45,0),(.6,.25),(.74,1.2),(.78,4.5),(.78,6.1)],res),lathe([(.78,6.05),(.84,6.1),(.84,6.5),(.78,6.55)],go),lathe([(.68,6.5),(.69,8.6),(.64,11.4),(.53,13),(.44,13.4)],res),lathe([(.44,13.35),(.47,13.4),(.45,13.6),(.2,13.75),(0,13.78)],go),tube([(0,-.80,.5),(0,-.98,1.1),(0,-.96,4.4)],.11,go),sphere((0,-.95,4.5),.18,go)]
pn=group('P',c); pn.rotation_mode='QUATERNION'; pn.rotation_quaternion=Vector((.25,1,0)).normalized().to_track_quat('Z','Y')@Quaternion((0,0,1),1.2); pn.location=(27.6,-8,.86)
lamp((40,24,0),.30,rz=math.radians(35),tilt=8,col='#ffbf78')
area((37,16,24),(0,0,0),4.5,5200,'#ffc78a',spread=120).rotation_euler=(Vector((14,-1,0))-Vector((37,16,24))).to_track_quat('-Z','Y').to_euler()
area((-60,40,60),(0,0,0),50,6200,'#8fa4ff').rotation_euler=(Vector((0,0,0))-Vector((-60,40,60))).to_track_quat('-Z','Y').to_euler()
if VIEW=='wide': look((3.5,-50,33),(3.5,1.0,0),33.5,4,(12,-4,0))
else: look((13,-48,38),(13.5,1.0,0),46,4,(12,-4,0))
still(f'cuba-{VIEW}',.45)
