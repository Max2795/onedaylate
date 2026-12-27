from kit import *
import kit
HAZE=[]
def haze(m,D=700,col='#8fa3c0',strength=1.0):
    """fade a material into the air with distance from the camera"""
    nt=m.node_tree; o=[n for n in nt.nodes if n.type=='OUTPUT_MATERIAL'][0]
    if not o.inputs[0].links: return m
    src=o.inputs[0].links[0].from_socket; N=nt.nodes.new
    cd=N('ShaderNodeCameraData'); a=N('ShaderNodeMath'); a.operation='DIVIDE'; a.inputs[1].default_value=-D; nt.links.new(cd.outputs['View Distance'],a.inputs[0])
    e=N('ShaderNodeMath'); e.operation='EXPONENT'; nt.links.new(a.outputs[0],e.inputs[0]); f=N('ShaderNodeMath'); f.operation='SUBTRACT'; f.inputs[0].default_value=1; nt.links.new(e.outputs[0],f.inputs[1])
    lp=N('ShaderNodeLightPath'); g=N('ShaderNodeMath'); g.operation='MULTIPLY'; nt.links.new(f.outputs[0],g.inputs[0]); nt.links.new(lp.outputs['Is Camera Ray'],g.inputs[1])
    em=N('ShaderNodeEmission'); em.inputs[0].default_value=lin(col); em.inputs[1].default_value=strength; HAZE.append(em)
    mx=N('ShaderNodeMixShader'); nt.links.new(g.outputs[0],mx.inputs[0]); nt.links.new(src,mx.inputs[1]); nt.links.new(em.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],o.inputs[0]); return m
def set_haze(col,strength):
    for e in HAZE: e.inputs[0].default_value=lin(col); e.inputs[1].default_value=strength
class Batch:
    """collects boxes and quads into one mesh per material, so a facade of thousands of parts stays light"""
    def __init__(s): s.d={}
    def box(s,x,y,z,mat):
        v,f=s.d.setdefault(mat,([],[])); n=len(v); (x0,x1),(y0,y1),(z0,z1)=x,y,z
        v+=[(x0,y0,z0),(x1,y0,z0),(x1,y1,z0),(x0,y1,z0),(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)]
        f+=[tuple(n+i for i in q) for q in ((0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7))]
    def quad(s,pts,mat):
        v,f=s.d.setdefault(mat,([],[])); n=len(v); v+=pts; f.append((n,n+1,n+2,n+3))
    def done(s,bevel=0):
        r=[]
        for m,(v,f) in s.d.items(): r.append(mesh('batch',v,f,m))
        return r
def tree(x,y,z,h,mat,seed=0,spread=.5,twig=.012,depth=6):
    rnd=random.Random(seed); c=bpy.data.curves.new('tree','CURVE'); c.dimensions='3D'; c.bevel_depth=1; c.bevel_resolution=1; c.materials.append(mat)
    def go(p,d,l,r,n):
        pts=[p]; q=p.copy(); dd=d.copy()
        for i in range(4):
            dd=(dd+Vector((rnd.uniform(-.16,.16),rnd.uniform(-.16,.16),rnd.uniform(-.02,.12)))).normalized(); q=q+dd*l/4; pts.append(q.copy())
        s=c.splines.new('POLY'); s.points.add(4)
        for i,(sp,pt) in enumerate(zip(s.points,pts)): sp.co=(*pt,1); sp.radius=max(twig,r*(1-.35*i/4))
        if n<=0: return
        for k in range(rnd.choice((2,3,3)) if n>1 else 3):
            b=pts[rnd.choice((2,3,4,4))] if k else pts[4]
            nd=(dd+Vector((rnd.uniform(-1,1),rnd.uniform(-1,1),rnd.uniform(-.15,.6)))*spread*(1.2 if k else .5)).normalized()
            go(b,nd,l*rnd.uniform(.62,.86),r*(.66 if k else .74),n-1)
    go(Vector((x,y,z)),Vector((0,0,1)),h*.3,h*.016,depth)
    o=bpy.data.objects.new('tree',c); bpy.context.scene.collection.objects.link(o); return o
