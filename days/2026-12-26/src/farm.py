from ext import *
MODE=ARGS[0] if ARGS else 'still'; s=reset(); s.render.film_transparent=False; rnd=random.Random(8)
wall=paint('#a29a86',rough=.75,var=.05,bump=.12,scale=3); 
# printed wallpaper: small stems
nt=wall.node_tree; bs=nt.nodes['Principled BSDF']; N=nt.nodes.new; L=nt.links.new; src=bs.inputs['Base Color'].links[0].from_socket
g=N('ShaderNodeNewGeometry'); mp=N('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(9,1,6.2); L(g.outputs['Position'],mp.inputs[0]); sx=N('ShaderNodeSeparateXYZ'); L(mp.outputs[0],sx.inputs[0])
def M(op,a,b=None):
    m=N('ShaderNodeMath'); m.operation=op
    for i,v in enumerate((a,b)):
        if v is None: continue
        if isinstance(v,(int,float)): m.inputs[i].default_value=v
        else: L(v,m.inputs[i])
    return m.outputs[0]
row=M('FLOOR',sx.outputs[2]); u=M('SUBTRACT',M('FRACT',M('ADD',sx.outputs[0],M('MULTIPLY',row,.5))),.5); v=M('SUBTRACT',M('FRACT',sx.outputs[2]),.5)
stem=M('LESS_THAN',M('ABSOLUTE',M('SUBTRACT',u,M('MULTIPLY',M('SINE',M('MULTIPLY',v,5.)),.05))),.016); stem=M('MULTIPLY',stem,M('LESS_THAN',M('ABSOLUTE',v),.36))
def dot(cx,cy,r,ex=1.): return M('LESS_THAN',M('SQRT',M('ADD',M('POWER',M('MULTIPLY',M('SUBTRACT',u,cx),1.),2.),M('POWER',M('MULTIPLY',M('SUBTRACT',v,cy),ex),2.))),r)
p=stem
for cx,cy,r,ex in ((-.10,.02,.07,1.5),(.10,.12,.07,1.5),(-.08,-.17,.06,1.5),(.02,.33,.075,1.)): p=M('MAXIMUM',p,dot(cx,cy,r,ex))
mx=N('ShaderNodeMix'); mx.data_type='RGBA'; L(M('MULTIPLY',p,.75),mx.inputs[0]); L(src,mx.inputs[6]); mx.inputs[7].default_value=lin('#736a52'); L(mx.outputs[2],bs.inputs['Base Color'])
white=paint('#cfcabb',rough=.42,var=.07,bump=.16,scale=5,wear=1.3,wearcol='#7d6a4f')
W=(-.62,.62,.92,2.22); room(-2.2,2.2,0,3.2,3.2,wall,wood('#7a5a3c','#4a3320')); wall_with_hole(-2.2,2.2,0,3.2,[W],wall,.34,plaster('#c0b9a6',bump=.12))
for x in ((W[0]-.09,W[0]+.004),(W[1]-.004,W[1]+.09)): box(x,(-.02,.02),(W[2]-.02,W[3]+.09),white,.007)
box((W[0]-.09,W[1]+.09),(-.021,.02),(W[3]-.004,W[3]+.09),white,.007)
f=.045;y=.14
for x in ((W[0],W[0]+f),(W[1]-f,W[1])): box(x,(y,y+.1),(W[2],W[3]),white,.005)
box((W[0],W[1]),(y+.001,y+.1),(W[3]-f,W[3]),white,.005); box((W[0],W[1]),(y+.001,y+.1),(W[2],W[2]+f),white,.005)
mz=(1.37,1.77)
sash(W[0]+f,0,W[2]+f,W[3]-f,y+.012,white,.048,muntz=mz); g=sash(0,W[1]-f,W[2]+f,W[3]-f,y+.012,white,.048,muntz=mz)
box((W[0]-.12,W[1]+.12),(-.17,.15),(W[2]-.045,W[2]),white,.012,seg=5)
# panes: five whole, one gone with a jagged rim left in the putty
gl,nt,bs=__import__('kit')._mat('pane'); nt.nodes.clear(); N=nt.nodes.new; o=N('ShaderNodeOutputMaterial'); mxs=N('ShaderNodeMixShader'); gg=N('ShaderNodeBsdfGlossy'); gg.inputs['Roughness'].default_value=.02; tr=N('ShaderNodeBsdfTransparent'); fr=N('ShaderNodeFresnel'); fr.inputs[0].default_value=1.6
nt.links.new(fr.outputs[0],mxs.inputs[0]); nt.links.new(tr.outputs[0],mxs.inputs[1]); nt.links.new(gg.outputs[0],mxs.inputs[2]); nt.links.new(mxs.outputs[0],o.inputs[0])
yy=y+.035; X=[(W[0]+f+.048,-.048),(.048,W[1]-f-.048)]; Z=[(W[2]+f+.055,mz[0]-.013),(mz[0]+.013,mz[1]-.013),(mz[1]+.013,W[3]-f-.048)]
BR=(1,1)
for i,(a,b_) in enumerate(X):
    for j,(c,d) in enumerate(Z):
        if (i,j)!=BR: mesh('p',[(a,yy,c),(b_,yy+rnd.uniform(-.001,.001),c),(b_,yy,d),(a,yy+rnd.uniform(-.001,.001),d)],[(0,1,2,3)],gl)
shard,nt,bs=__import__('kit')._mat('shard'); bs.inputs['Base Color'].default_value=lin('#e4f2ee'); bs.inputs['Transmission Weight'].default_value=.72; bs.inputs['Roughness'].default_value=.12; bs.inputs['IOR'].default_value=1.45
def sh(pts,t=.0035):
    n=len(pts); vv=[(x,yy,z) for x,z in pts]+[(x,yy+t,z) for x,z in pts]; mesh('sh',vv,[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)],shard)
(a,b_),(c,d)=X[BR[0]],Z[BR[1]]
sh([(a,c),(a+.13,c),(a+.085,c+.05),(a+.055,c+.042),(a+.03,c+.15),(a,c+.19)]); sh([(b_,d),(b_-.16,d),(b_-.10,d-.05),(b_-.075,d-.035),(b_-.03,d-.17),(b_,d-.12)]); sh([(b_,c),(b_,c+.10),(b_-.03,c+.05),(b_-.11,c)]); sh([(a,d),(a+.06,d),(a+.02,d-.07),(a,d-.05)])
for k in range(9):
    x0,y0=a+rnd.uniform(-.02,.36),rnd.uniform(-.12,.09); r=rnd.uniform(.012,.034); pts=[(x0+r*rnd.uniform(.5,1.2)*math.cos(q),y0+r*rnd.uniform(.5,1.2)*math.sin(q)) for q in (0,1.6,3.2,4.7)]
    vv=[(p[0],p[1],W[2]+.001) for p in pts]+[(p[0],p[1],W[2]+.0045) for p in pts]; mesh('s',vv,[(3,2,1,0),(4,5,6,7)]+[(i,(i+1)%4,(i+1)%4+4,i+4) for i in range(4)],shard)
# curtains
rod=wood('#6b4a2c','#40291a'); tube([(-1.10,-.10,2.40),(1.10,-.10,2.40)],.013,rod,res=6)
for x in (-1.12,1.12): sphere((x,-.10,2.40),.025,rod)
cu=fabric('#d9cfb8',trans=.38,weave=500,stripe=('#8a6a52',1.0,'Y',.93))
cloth(-1.02,-.60,.70,2.39,-.10,cu,folds=7,depth=.026,seed=3)
MOV=None
# night outside: flat fields, a line of trees, a low sky
sk=ext_sky=None
gr=paint('#9aa0a6',rough=.9,var=.3,scale=.6,bump=.3); nt=gr.node_tree; bb=nt.nodes['Principled BSDF']; sr=bb.inputs['Base Color'].links[0].from_socket
gg_=nt.nodes.new('ShaderNodeNewGeometry'); wv=nt.nodes.new('ShaderNodeTexWave'); wv.inputs['Scale'].default_value=.30; wv.inputs['Distortion'].default_value=.6; nt.links.new(gg_.outputs['Position'],wv.inputs['Vector']); mm=nt.nodes.new('ShaderNodeMix'); mm.data_type='RGBA'; rmp=nt.nodes.new('ShaderNodeMath'); rmp.operation='MULTIPLY'; rmp.inputs[1].default_value=.32; nt.links.new(wv.outputs['Fac'],rmp.inputs[0]); nt.links.new(rmp.outputs[0],mm.inputs[0]); nt.links.new(sr,mm.inputs[6]); mm.inputs[7].default_value=lin('#565c66'); nt.links.new(mm.outputs[2],bb.inputs['Base Color'])
haze(gr,D=240,col='#6f7fa6',strength=.75); mesh('g',[(-900,1,-.8),(900,1,-.8),(900,1500,-.8),(-900,1500,-.8)],[(0,1,2,3)],gr)
wd=Batch()
for i in range(240): xx=-160+i*1.35+rnd.uniform(-.6,.6); hh=rnd.uniform(5,11); wd.box((xx-.7,xx+.7),(300,301),(-.8,hh),None or WD) if False else None
bark=haze(plain('#1d2026',.9),D=420,col='#6f7fa6',strength=.75)
for i in range(26): tree(-95+i*7.5+rnd.uniform(-4,4),170+rnd.uniform(-30,50),-.8,rnd.uniform(9,17),bark,seed=i,depth=6,twig=.045)
fb=Batch(); 
for i in range(9): fb.box((-8+i*2.2,-7.94+i*2.2),(16,16.06),(-.8,.35),bark)
fb.box((-8,10),(16,16.05),(.05,.12),bark); fb.box((-8,10),(16,16.05),(-.3,-.23),bark); fb.done()
world('#fff',1.0,[(0,'#8d97b4'),(.06,'#6d7fa8'),(.3,'#3d5486'),(1,'#22335e')])
area((-1.5,-2.3,2.3),(68,0,-22),.5,34,'#ffe8cc'); area((1.6,-2.6,2.0),(75,0,14),1.2,10,'#fff0dc')
cam(2.5,(0,.0),(1.56,1.55),2.9,(1100,1260)); s.cycles.samples=int(360*Q) if Q>=1 else 80
def right(phase,sw): return cloth(.56,1.02,.70,2.39,-.10,cu,folds=7,depth=.026,seed=6,phase=phase,sway=sw,nx=200,nz=70)
if MODE=='still': right(1.0,.16); render('farm',.55)
else:
    n=int(ARGS[1]); s.render.resolution_x,s.render.resolution_y=792,908; s.cycles.samples=90; s.cycles.seed=1; s.cycles.use_animated_seed=False if hasattr(s.cycles,'use_animated_seed') else None
    s.view_settings.exposure=.55; im=s.render.image_settings; im.file_format='PNG'; im.color_mode='RGB'
    for k in range(n):
        T=2*math.pi*k/n; o=right(T,.10+.055*math.sin(T)+.03*math.sin(2*T+.8)); s.render.filepath=OUT+f'/farmseq/f{k:03d}.png'; bpy.ops.render.render(write_still=True); m=o.data; bpy.data.objects.remove(o); bpy.data.meshes.remove(m)
    print('WROTE seq')
