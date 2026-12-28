# The race from straight above: open water, and two yachts as cut-outs with their shadows.  sea.py -- water|yacht1|yacht2
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from desk import *
from kit import _mat
M=ARGS[0]; SIZE={'water':(2200,2200),'yacht1':(900,900),'yacht2':(900,900)}[M]
s=setup(*SIZE,int(os.environ.get('SPP','200'))); world('#9cc3f2',.8)
sun((38,24,-50) if M=='water' else (17,-20,0),3.6,'#fff2dc',1.2 if M=='water' else 5)
c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); s.collection.objects.link(o); s.camera=o; o.location=(0,0,300); c.type='ORTHO'; c.clip_end=1000
if M=='water':
    c.ortho_scale=100; c.shift_x=0
    me=bpy.data.meshes.new('o'); w=link(bpy.data.objects.new('ocean',me)); q=w.modifiers.new('o','OCEAN'); q.geometry_mode='GENERATE'; q.repeat_x=q.repeat_y=3; q.resolution=q.viewport_resolution=22; q.spatial_size=60; q.size=1; q.wave_scale=1.5; q.wind_velocity=11; q.choppiness=1.15; q.wave_scale_min=.05; q.wave_alignment=.55; q.wave_direction=math.radians(75); q.random_seed=5; q.time=3
    w.location=(-60,-60,0); m,nt,b=_mat('water'); N=nt.nodes.new; L=nt.links.new; b.inputs['Roughness'].default_value=.12; b.inputs['IOR'].default_value=1.33
    ge=N('ShaderNodeNewGeometry'); sx=N('ShaderNodeSeparateXYZ'); L(ge.outputs['Position'],sx.inputs[0]); r=N('ShaderNodeMapRange'); r.inputs[1].default_value=-1.6; r.inputs[2].default_value=2.0; L(sx.outputs['Z'],r.inputs[0]); cr=N('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color=lin('#0d3f8f'); cr.color_ramp.elements[1].color=lin('#3f93d6'); L(r.outputs[0],cr.inputs[0]); L(cr.outputs[0],b.inputs['Base Color'])
    n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=2.2; n.inputs['Detail'].default_value=8; tc=N('ShaderNodeTexCoord'); L(tc.outputs['Object'],n.inputs['Vector']); bp=N('ShaderNodeBump'); bp.inputs['Strength'].default_value=.35; bp.inputs['Distance'].default_value=.3; L(n.outputs[0],bp.inputs['Height']); L(bp.outputs[0],b.inputs['Normal'])
    w.data.materials.append(m)
    for p in w.data.polygons: p.use_smooth=True
    still('water')
else:
    s.render.film_transparent=True; c.ortho_scale=34; c.shift_x=.04; c.shift_y=.17; o.rotation_euler=(math.radians(16),0,0); o.location=(0,-86,300)
    hull=plain('#f6f7fa',.2,coat=.8) if M=='yacht1' else plain('#c5140a',.2,coat=.8); dk=plain('#d9dce2',.55); teak=wood('#c99a63','#a97844',.5,1.4); car=plain('#1a1d26',.35)
    n=44; v=[];f=[]; Ln=17.0
    def half(t): return 2.35*(math.sin(min(1,t*1.32)*math.pi/2)**.85) if t<.76 else 2.35*(1-.16*((t-.76)/.24)**2)
    for i in range(n+1):
        t=i/n; x=Ln/2-t*Ln; h=half(t) if t>0 else 0
        v+=[(x,-h,1.0),(x,-h*.8,-.5),(x,h*.8,-.5),(x,h,1.0)]
    for i in range(n):
        q=i*4
        for k in range(3): f.append((q+k,q+k+1,q+k+5,q+k+4))
    P=[mesh('hull',v,f,hull,True)]; vd=[];fd=[]
    for i in range(n+1):
        t=i/n; x=Ln/2-t*Ln; h=(half(t) if t>0 else 0)*.95; vd+=[(x,-h,1.02+.10),(x,0,1.02+.28),(x,h,1.02+.10)]
    for i in range(n): q=i*3; fd+=[(q,q+1,q+4,q+3),(q+1,q+2,q+5,q+4)]
    P.append(mesh('deck',vd,fd,dk,True)); P.append(box((-6.9,-1.2),(-1.25,1.25),(1.2,1.36),teak,.2)); P.append(box((-.9,3.4),(-1.0,1.0),(1.2,1.95),hull,.45)); P.append(box((-.6,2.8),(-1.02,1.02),(1.5,1.75),car,.08))
    for y in (-.75,.75): P.append(tube([(-5.2+.62*math.cos(a*.3),y+.62*math.sin(a*.3)*.3,1.9+.62*math.sin(a*.3)) for a in range(21)],.07,car))
    for k in range(7): x=-6.2+k*.95; P.append(sphere((x,-1.72,1.85),.33,plain('#1d2f9e' if k%2 else '#e8a81c',.6),(1,.8,1.3))); P.append(sphere((x+.05,-1.55,2.35),.2,plain('#caa284',.6)))
    P.append(tube([(2.4,0,1.2),(2.4,0,19)],.16,car)); P.append(tube([(2.4,0,2.9),(-5.6,1.5,2.9)],.15,car))
    def sail(a,b,top,belly,m):
        v=[];f=[];nu=18;nv=26
        for j in range(nv+1):
            t=j/nv
            for i in range(nu+1):
                u=i/nu; A=Vector(a).lerp(Vector(top),t); Bp=Vector(b).lerp(Vector(top),t**1.25); p=A.lerp(Bp,u); p.y+=belly*math.sin(math.pi*u**.8)*(1-t)**.6*(.5+t)*1.3; v.append(tuple(p))
        for j in range(nv):
            for i in range(nu): q=j*(nu+1)+i; f.append((q,q+1,q+nu+2,q+nu+1))
        return mesh('sail',v,f,m,True)
    sm=fabric('#f7f8fb',.45,.7,'sail',40) if M=='yacht1' else fabric('#1c2440',.3,.6,'sail2',40)
    P.append(sail((2.3,0,3.1),(-5.5,1.5,3.1),(2.2,.1,18.8),1.1,sm)); P.append(sail((8.0,0,1.6),(1.2,2.2,2.0),(2.7,.1,17.5),1.3,sm))
    g=group('Y',P); g.rotation_euler=(math.radians(-19),0,0)
    cp=mesh('catch',[(-60,-60,-.4),(60,-60,-.4),(60,60,-.4),(-60,60,-.4)],[(0,1,2,3)],plain('#ffffff',1)); cp.is_shadow_catcher=True
    still(M)
