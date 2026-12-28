# The ten days: a close look at the wheels of the date stamp, Monday 21 December to Friday 1 January.
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from desk import *
VIEW,MODE=ARGS[0],ARGS[1]; SIZE={'wide':(1800,900),'tall':(1100,820)}[VIEW]; STEP=8
s=setup(*SIZE,int(os.environ.get('SPP','160'))); world('#4a5688',.5)
box((-60,60),(-40,40),(-1,0),leather(),.2)
DAYS=[('MON','21'),('TUE','22'),('WED','23'),('THU','24'),('FRI','25'),('SAT','26'),('SUN','27'),('MON','28'),('TUE','29'),('WED','30'),('THU','31'),('FRI','1')]
e8=tuple('x'*8)
st,dr=stamp(scale=1.2,front=38,specs=[('W',-2.44,-.74,e8,.70),('D',-.62,.74,e8,.98),('M',.86,2.44,e8,.70)])
rp=plain('#d0180c',.3,coat=.6)
for sx in (-1,1):
    q=mesh('ptr',[(sx*2.98,0,0),(sx*2.98,-.02,.34),(sx*2.52,-.05,.17),(sx*2.98,-.12,.17)],[(0,1,2),(0,3,2),(1,3,2),(0,1,3)],rp); q.parent=st; an=math.radians(38); q.location=(0,-.62-math.sin(an)*1.52,2.55+math.cos(an)*1.52-.2)
st.location=(0,0,.05); st.rotation_euler=(0,0,.10)
red=plain('#c5140a',.32,name='sunday'); blk=bpy.data.objects['T_W_0'].data.materials[0]
def show_at(k):
    for d in 'WDM':
        for q in range(8):
            i=q+8*round((k-q)/8); o=bpy.data.objects['T_%s_%d'%(d,q)]; ok=0<=i<12; o.hide_render=not ok
            if ok:
                o.data.body={'W':DAYS[i][0],'D':DAYS[i][1],'M':'JAN' if i==11 else 'DEC'}[d]; o.data.materials[0]=red if i==6 and d!='M' else blk
        turn(dr,d,k)
bm,_=tex_mat('t_bill.png','bill'); p=paper(21.6,28,bm,z=.03,seed=4); p.rotation_euler=(0,0,.35); p.location=(-15,9,0)
pn=pen(); pn.rotation_mode='QUATERNION'; pn.rotation_quaternion=Vector((.9,.55,0)).normalized().to_track_quat('Z','Y'); pn.location=(-15,-3.6,.72)
area((15,6,20),(0,0,0),6,9500,'#ffd7a8',spread=130).rotation_euler=(Vector((0,0,2))-Vector((15,6,20))).to_track_quat('-Z','Y').to_euler()
area((-30,-24,22),(0,0,0),22,3600,'#a9b8ff').rotation_euler=(Vector((0,0,2))-Vector((-30,-24,22))).to_track_quat('-Z','Y').to_euler()
area((-2,-26,16),(0,0,0),14,900,'#fff1dd').rotation_euler=(Vector((0,0,3))-Vector((-2,-26,16))).to_track_quat('-Z','Y').to_euler()
if VIEW=='wide': look((-1.5,-21,15.5),(-3.3,0,3.2),52,2.0,(0,-2,4.2))
else: look((-.8,-21,15.5),(-.2,0,3.3),62,2.0,(0,-2,4.2))
sm=lambda t: t*t*(3-2*t)
def at(f):
    i,r=divmod(f,STEP); k=i+(sm(min(1,r/(STEP-1.5)))*1.0 if r else 0); show_at(min(11,k))
if MODE=='still': at(int(ARGS[2])); still(f'dater-{VIEW}-{ARGS[2]}')
else:
    for f in range(0,11*STEP+1):
        at(f); s.render.image_settings.file_format='PNG'; s.render.filepath=os.path.join(OUT,f'dater-{VIEW}',f'{f:04d}.png'); bpy.ops.render.render(write_still=True)
