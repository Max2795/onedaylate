from ext import *
s=reset(); H=dict(D=5200,col='#c3d6e4',strength=.85)
def head(edge,back,h,seed,sub=5):
    """a sandstone headland: a coastline drawn as points, pushed about by noise, with ledges in the face"""
    pts=[]
    for (a,b_) in zip(edge,edge[1:]):
        n=max(2,int((Vector(b_)-Vector(a)).length/sub))
        for i in range(n): p=Vector(a).lerp(Vector(b_),i/n); q=noise.fractal(Vector((p.x*.012,p.y*.012,seed)),1,2,6)*(26 if h>70 else 15)+noise.fractal(Vector((p.x*.06,p.y*.06,seed+4)),1,2,5)*7; pts.append(Vector((p.x+q,p.y+q*.6,0)))
    N=len(pts); nz=34; v=[];F=[]
    for i,p in enumerate(pts):
        d=(pts[min(N-1,i+1)]-pts[max(0,i-1)]).normalized(); out=Vector((d.y,-d.x,0)); hh=h*(1+.16*noise.noise(Vector((p.x*.006,p.y*.006,seed+2))))
        for k in range(nz+1):
            t=k/nz; led=.5*noise.noise(Vector((t*13,seed,i*.012)))+.35*noise.fractal(Vector((p.x*.05,p.y*.05,t*5)),1,2,4); o=(1-t)**2.2*9+led*5.5*(1 if t<.97 else .2); q=p+out*o; v.append((q.x,q.y,hh*t-1))
    for i in range(N-1):
        for k in range(nz): a=i*(nz+1)+k; F.append((a,a+nz+1,a+nz+2,a+1))
    rock,nt,b=__import__('kit')._mat('rock'); Nn=nt.nodes.new; L=nt.links.new; g=Nn('ShaderNodeNewGeometry'); mp=Nn('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.02,.02,.42); L(g.outputs['Position'],mp.inputs[0]); n=Nn('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=1; n.inputs['Detail'].default_value=9; n.inputs['Distortion'].default_value=.6; L(mp.outputs[0],n.inputs['Vector']); r=Nn('ShaderNodeValToRGB'); E=r.color_ramp.elements; E[0].position=.32; E[0].color=lin('#7d6248'); E[1].position=.68; E[1].color=lin('#ecd2a4'); e=E.new(.5); e.color=lin('#c99c68'); L(n.outputs[0],r.inputs[0]); L(r.outputs[0],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.9; haze(rock,**H); mesh('cliff',v,F,rock,True)
    # the scrub on top
    bush=haze(paint('#6f8248',rough=.95,var=.45,scale=.05,bump=.4),**H); tv=[];tf=[]; m=26
    for i,p in enumerate(pts):
        top=Vector(v[i*(nz+1)+nz]); 
        for k in range(m+1):
            t=k/m; q=top.lerp(Vector((back[0]+p.x*.25,back[1]+p.y*.25,top.z+14)),t**1.6); tv.append((q.x,q.y,q.z+(0 if k==0 else 3.4*abs(noise.fractal(Vector((q.x*.07,q.y*.07,seed)),1,2,5))+.6)))
    for i in range(N-1):
        for k in range(m): a=i*(m+1)+k; tf.append((a,a+m+1,a+m+2,a+1))
    mesh('top',tv,tf,bush,True)
head([(150,20),(78,90),(110,170),(84,260),(150,360),(120,480),(200,640),(175,800),(300,980),(520,1200)],(1200,600),64,3,3)
head([(-2300,2900),(-1200,2750),(-900,2850),(-820,2990),(-1000,3200),(-2300,3600)],(-2600,3200),84,8,12)
world('#fff',1.0,[(0,'#9cc0d8'),(.05,'#dceaf2'),(1,'#5a9ad6')]); sun((47,0,-62),5.2,'#fff0d2',.6)
c=cam(2.02,(-.44,-.44),(1.55,1.55),2.8,(1600,1160)); c.location.z=78; c.data.clip_end=20000; c.data.clip_start=2.9; c.data.shift_y=-.02
render('cliffs',.2)
