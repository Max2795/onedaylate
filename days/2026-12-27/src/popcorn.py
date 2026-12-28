# The cinema's accounts: 273 pieces of popcorn, one for every million dollars. popcorn.py -- wide|tall still|film
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from desk import *
VIEW,MODE=ARGS[0],ARGS[1]; SIZE={'wide':(1900,1080),'tall':(1100,1340)}[VIEW]; ROWS=[118,56,39,60]; NAMES=['Avengers: Doomsday','Jumanji: Open World','Dune: Part Three','All the others']; VAL=['$118 million','$56 million','$39.3 million','the rest']
s=setup(*SIZE,int(os.environ.get('SPP','160'))); world('#5a6796',.55)
box((-120,120),(-80,60),(-1.2,-.02),leather(),.25)
W,H,deep,dx=(66,43,4,1.72) if VIEW=='wide' else (40,56,6,1.62)
gr=paint('#cfe3cf',rough=.85,var=.02,bump=.06,scale=1.2,name='ledger'); ln=plain('#6f9c86',.8); rd=plain('#b5281c',.8); ink=plain('#1b2140',.7); bl=plain('#2238c4',.7)
box((-W/2-1.1,W/2+1.1),(-H/2-1.1,H/2+1.1),(-.02,.5),leather('#2c3f86','#1d2c66',grain=7,bump=.2,name='cover'),.2); box((-W/2,W/2),(-H/2,H/2),(.5,.95),gr,.04)
z=.955
def rect(x0,x1,y0,y1,m,zz=z): return mesh('q',[(x0,y0,zz),(x1,y0,zz),(x1,y1,zz),(x0,y1,zz)],[(0,1,2,3)],m)
k=0; y=H/2-1.7
while y>-H/2+1: rect(-W/2+.6,W/2-.6,y-.03,y+.03,ln); y-=1.75
for x in (-W/2+1.2,-W/2+1.45): rect(x-.04,x+.04,-H/2,H/2,rd)
def tx(t,x,y,size,m,f='besley-700.ttf',al='LEFT'): c=text(t,(x,y,z+.006),size,m,align=al,rot=(0,0,0)); c.data.font=bpy.data.fonts.load(os.path.join(FONTS,f),check_existing=True); return c
random.seed(5)
hull=paint('#c98a2e',rough=.4,var=.2,scale=3); puff=paint('#fbf1d2',rough=.62,var=.07,bump=.25,scale=1.6,name='puff',sss=.25)
KS=[]
for q in range(7):
    bm=bmesh.new(); r=random.Random(q)
    for b_ in range(r.randint(5,7)):
        a=r.uniform(0,6.28); e=r.uniform(-.5,1); d=.36; rr=r.uniform(.30,.44); mt=Matrix.Translation((d*math.cos(a)*math.cos(e),d*math.sin(a)*math.cos(e),d*math.sin(e)*.8)); bmesh.ops.create_icosphere(bm,subdivisions=3,radius=rr,matrix=mt)
    me=bpy.data.meshes.new('k'); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new('kern',me); bpy.context.scene.collection.objects.link(o); me.materials.append(puff); me.materials.append(hull)
    rm=o.modifiers.new('r','REMESH'); rm.mode='VOXEL'; rm.voxel_size=.055; rm.use_smooth_shade=True
    tq=bpy.data.textures.new('t','CLOUDS'); tq.noise_scale=.34; dq=o.modifiers.new('d','DISPLACE'); dq.texture=tq; dq.strength=.22; dq.mid_level=.5
    dg=bpy.context.evaluated_depsgraph_get(); m2=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); 
    for p in m2.polygons: p.material_index=1 if (p.center-Vector((.15,.1,-.32))).length<.20 else 0; p.use_smooth=True
    KS.append(m2); bpy.data.objects.remove(o)
K=[]; top=H/2-4.6 if VIEW=='wide' else H/2-4.4; rowh=(9.4 if VIEW=='wide' else 12.6)
tx('Christmas weekend',-W/2+2.3,H/2-1.55 if VIEW=='wide' else H/2-1.5,1.7 if VIEW=='wide' else 1.7,ink,'besley-800.ttf'); tx('one piece = $1 million',W/2-1.2,H/2-1.5,1.25,ink,'libre-franklin-400.ttf','RIGHT')
for r_,n in enumerate(ROWS):
    y0=top-r_*rowh; tx(NAMES[r_],-W/2+2.3,y0,1.5,ink); tx(VAL[r_],W/2-1.2,y0,1.5,bl,'libre-franklin-800.ttf','RIGHT')
    for i in range(n):
        c,rw=divmod(i,deep); x=-W/2+3.0+c*dx+random.uniform(-.16,.16); y=y0-2.05-rw*1.45*(1 if VIEW=='wide' else 1.0)+random.uniform(-.14,.14)
        o=bpy.data.objects.new('k',KS[random.randrange(7)]); bpy.context.scene.collection.objects.link(o); sc=random.uniform(1.02,1.24); o.scale=(sc,)*3; o.rotation_euler=[random.uniform(0,6.28) for _ in 'xyz']; K.append((o,Vector((x,y,z+.62*sc)),tuple(o.rotation_euler),[random.uniform(-3,3) for _ in 'xyz']))
# a tipped paper cup, striped
def cup(loc,rz):
    a=paint('#f7f7fa',rough=.5,var=.02); b=paint('#2440d8',rough=.5,var=.02); o=[]; n=20
    for i in range(n):
        v=[]; 
        for r,zz in ((3.6,0),(5.0,11.5)):
            for t in (i,i+1): an=t*2*math.pi/n; v.append((r*math.cos(an),r*math.sin(an),zz))
        q=mesh('s',v,[(0,1,3,2)],a if i%2 else b); m=q.modifiers.new('s','SOLIDIFY'); m.thickness=.08; o.append(q)
    o.append(lathe([(0,.1),(3.6,.1)],a)); g=group('CUP',o,loc); g.rotation_euler=(0,math.radians(73.5+16),rz); return g
if VIEW=='wide':
    cup((47.5,-13,4.4),math.radians(200)); 
    for i in range(16): o=bpy.data.objects.new('k',KS[i%7]); bpy.context.scene.collection.objects.link(o); o.location=(32+random.uniform(-4,1.5)*1.0+3.5,-17+random.uniform(-6.5,6.5)*.75,.6 if True else 0); o.rotation_euler=(i,i*2,i*3); o.location.x=max(o.location.x,35.6); o.location.z=.55
area((40,34,48),(0,0,0),7,56000,'#ffe0bb',spread=140).rotation_euler=(Vector((0,-2,0))-Vector((40,34,48))).to_track_quat('-Z','Y').to_euler()
area((-70,-40,70),(0,0,0),55,22000,'#b3c0ff').rotation_euler=(Vector((0,0,0))-Vector((-70,-40,70))).to_track_quat('-Z','Y').to_euler()
if VIEW=='wide': look((4,-46,66),(4,-1.0,0),36,8,(0,-2,1))
else: look((0,-34,80),(0,-.8,0),66,8,(0,0,1))
FR=66
def at(i):
    n=len(K)
    for j,(o,p,r,tw) in enumerate(K):
        t=(i-1-(FR-20)*(j/n))/11; o.hide_render=t<0
        if t<0: continue
        if t<.62: u=t/.62; h=34*(1-u*u)
        elif t<1: u=(t-.62)/.38; h=2.0*4*u*(1-u)
        else: h=0
        o.location=p+Vector((0,0,h)); g=max(0,1-t); o.rotation_euler=[a+b*g for a,b in zip(r,tw)]
if MODE=='still': at(int(ARGS[2]) if len(ARGS)>2 else FR); still(f'popcorn-{VIEW}')
else:
    for i in range(FR+1): at(i); s.render.image_settings.file_format='PNG'; s.render.filepath=os.path.join(OUT,f'popcorn-{VIEW}',f'{i:04d}.png'); bpy.ops.render.render(write_still=True)
