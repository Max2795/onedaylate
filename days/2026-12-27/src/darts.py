# A dart's flight, filmed from behind it: into the treble twenty, where two are already waiting.
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from desk import *
MODE=ARGS[0]; s=setup(1800,1000,int(os.environ.get('SPP','160'))); world('#1b1f3a',.35)
ORD=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5]
sis=lambda c,n: paint(c,rough=.95,var=.18,bump=.8,scale=5,name=n)
bk,wt,rd,gr=sis('#17171c','sb'),sis('#efe4cb','sw'),sis('#c8181a','sr'),sis('#0f7a4a','sg'); wire=plain('#d9dde4',.25,1)
def ring(r0,r1,a0,a1,m,z=0,n=6):
    v=[];f=[]
    for i in range(n+1):
        a=a0+(a1-a0)*i/n
        for r in (r0,r1): v.append((r*math.sin(a),z,r*math.cos(a)))
    for i in range(n): f.append((2*i,2*i+1,2*i+3,2*i+2))
    return mesh('r',v,f,m)
w=math.pi/20
for i in range(20):
    a=i*2*w; d=i%2==0
    ring(1.59,9.9,a-w,a+w,bk if d else wt); ring(10.7,16.2,a-w,a+w,bk if d else wt); ring(9.9,10.7,a-w,a+w,rd if d else gr); ring(16.2,17,a-w,a+w,rd if d else gr)
    ring(17,22.5,a-w,a+w,bk); b=a+w; tube([(1.59*math.sin(b),-.06,1.59*math.cos(b)),(17.2*math.sin(b),-.06,17.2*math.cos(b))],.055,wire,res=2)
    t=text(str(ORD[i]),(0,0,0),2.7,plain('#eceff4',.5),align='CENTER',extrude=.03); t.data.align_y='CENTER'; t.data.font=bpy.data.fonts.load(os.path.join(FONTS,'libre-franklin-600.ttf'),check_existing=True); t.location=(19.7*math.sin(a),-.1,19.7*math.cos(a)); t.rotation_euler=(math.pi/2,a if False else 0,0)
ring(0,.64,0,2*math.pi,rd,n=40); ring(.64,1.59,0,2*math.pi,gr,n=40)
for r in (.64,1.59,9.9,10.7,16.2,17): tube([(r*math.sin(q*math.pi/60),-.06,r*math.cos(q*math.pi/60)) for q in range(120)],.055,wire,cyclic=True,res=2)
c=lathe([(22.5,0),(23.2,-.15),(23.4,.3),(23.4,3.5)],bk,seg=128); c.rotation_euler=(-math.pi/2,0,0)
c=lathe([(24.2,0),(24.5,-1.4),(31,-1.4),(31.6,-.8),(31.6,3.5)],paint('#2440d8',rough=.95,var=.06,bump=.5,scale=3,name='surround'),seg=128); c.rotation_euler=(math.pi/2,0,0); c.scale=(1,1,1)
mesh('wall',[(-400,3.6,-300),(400,3.6,-300),(400,3.6,300),(-400,3.6,300)],[(0,1,2,3)],paint('#7a2f1c',rough=.8,var=.08,bump=.2,scale=.08))
def dart(col='#2440d8'):
    st=plain('#c8ccd4',.2,1); br=brass(.25); pl=plain(col,.35,coat=.4); fl=plain(col,.4); o=[lathe([(0,0),(.05,.3),(.11,1.2),(.12,3.4)],st),lathe([(.12,3.35),(.24,3.5),(.33,4.0),(.33,8.2),(.24,8.6),(.2,8.7)],br),lathe([(.2,8.65),(.21,8.8),(.17,10.5),(.13,13.0),(0,13.1)],pl)]
    for i in range(9): o.append(lathe([(.33,4.1+i*.45),(.36,4.15+i*.45),(.36,4.3+i*.45),(.33,4.35+i*.45)],br))
    for i in range(4):
        a=i*math.pi/2+math.pi/4; p=[(0,11.0),(.0,14.6),(1.9,14.6),(2.15,13.9),(1.7,12.2)]; q=mesh('fl',[(r*math.cos(a),r*math.sin(a),z) for r,z in p],[(0,1,2,3,4)],fl); so=q.modifiers.new('s','SOLIDIFY'); so.thickness=.04; o.append(q)
    return group('DART',o)
def stick(d,x,z,dx,dz,roll=0,depth=1.1): d.rotation_mode='QUATERNION'; q=Vector((dx,-1,dz)).normalized(); d.rotation_quaternion=q.to_track_quat('Z','Y')@Quaternion((0,0,1),roll); d.location=Vector((x,0,z))-q*depth
A,B,C=dart(),dart(),dart(); stick(A,-1.05,10.25,-.10,.16,.3); stick(B,1.0,10.35,.12,.10,.9)
END=Vector((-.02,0,10.3)); ST=Vector((5,-170,-6))
# the lamp ring of the oche
for k in range(3): 
    a=2*math.pi*k/3+.5; area((44*math.cos(a),-46,44*math.sin(a)+8),(0,0,0),16,30000,'#fff0dc').rotation_euler=(Vector((0,0,2))-Vector((44*math.cos(a),-46,44*math.sin(a)+8))).to_track_quat('-Z','Y').to_euler()
area((30,-150,60),(0,0,0),60,90000,'#ffe9cf').rotation_euler=(Vector((0,-90,0))-Vector((30,-150,60))).to_track_quat('-Z','Y').to_euler()
cam_=look((9,-60,4),(0,0,8),50,1.6,(0,0,10)); cd=cam_.data
N=60; HIT=34
def at(f):
    t=min(1,f/HIT); y=ST.y*(1-t); x=ST.x*(1-t)+END.x*t; z=ST.z+(END.z-ST.z)*t+17*math.sin(math.pi*t)*(1-.28*t)
    dz=(17*math.pi*math.cos(math.pi*t)*(1-.28*t)+(END.z-ST.z))/170; q=Vector((-.035,-1,-dz)).normalized()
    wob=0 if f<HIT else .05*math.exp(-(f-HIT)*.22)*math.sin((f-HIT)*1.7)
    q=(q+Vector((wob*.6,0,wob))).normalized(); C.rotation_mode='QUATERNION'; C.rotation_quaternion=q.to_track_quat('Z','Y')@Quaternion((0,0,1),f*.09); p=Vector((x,y,z)); C.location=p-q*(1.1 if t>=1 else 0)
    # the camera chases the dart, then settles beside the board
    e=min(1,max(0,f-6)/44); e=e*e*(3-2*e); behind=Vector((x+5.5,y-27,z+5.2)); side=Vector((17,-46,9)); back=behind.lerp(side,e); back.y=min(back.y,-44); aimp=Vector((x-.6,y+14,z-1.2)).lerp(Vector((-2.2,0,11.4)),e)
    cam_.location=back; cam_.rotation_euler=(aimp-back).to_track_quat('-Z','Y').to_euler(); cd.dof.focus_distance=max(8,(p-back).length); cd.lens=30*(1-e)+50*e
if MODE=='still': at(int(ARGS[1])); still(f'darts-{ARGS[1]}')
else:
    for f in range(0,N+1):
        for g in (f-.25,f,f+.25):
            at(g)
            for o in (C,cam_): o.keyframe_insert('location',frame=int(g*4)); o.keyframe_insert('rotation_quaternion' if o is C else 'rotation_euler',frame=int(g*4))
            cd.keyframe_insert('lens',frame=int(g*4)); cd.dof.keyframe_insert('focus_distance',frame=int(g*4))
    s.render.use_motion_blur=True; s.render.motion_blur_shutter=2
    for f in range(0,N+1): s.frame_set(f*4); s.render.image_settings.file_format='PNG'; s.render.filepath=os.path.join(OUT,'darts',f'{f:04d}.png'); bpy.ops.render.render(write_still=True)
