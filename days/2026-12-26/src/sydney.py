from ext import *
V=ARGS[0] if ARGS else 'wide'; s=reset()
wall=plaster('#93c3e0',bump=.35,var=.03); white=paint('#f1f0ea',rough=.35,var=.03,bump=.08,scale=5,coat=.2); fl=wood('#b08a62','#80603f')
W=(-1.30,.42,.88,2.18); H=2.9 if V=='wide' else 3.8
room(-2.8,4.4,0,H,3.6,wall,fl); wall_with_hole(-2.8,4.4,0,H,[W],wall,.30,plaster('#e6eaec',bump=.3))
f=.05
for x in ((W[0],W[0]+f),(W[1]-f,W[1])): box(x,(.14,.24),(W[2],W[3]),white,.006)
box((W[0],W[1]),(.141,.24),(W[3]-f,W[3]),white,.006); box((W[0],W[1]),(.141,.24),(W[2],W[2]+f*.8),white,.006)
# two casements thrown open into the room, seen edge-on
def leaf(xh,sg):
    e=bpy.data.objects.new('e',None); s.collection.objects.link(e); w=.80; h0,h1=W[2]+f,W[3]-f; P=[]
    for a,b_ in ((0,.055),(w-.055,w)): P.append(box((a,b_),(0,.04),(h0,h1),white,.006))
    for a,b_ in ((h0,h0+.065),(h1-.055,h1)): P.append(box((0,w),(.001,.04),(a,b_),white,.006))
    P.append(box((0,w),(.008,.034),(1.72,1.745),white,.004))
    for p in P: p.parent=e
    e.location=(xh,.135,0); e.rotation_euler=(0,0,math.radians(-97 if sg>0 else -83)); 
leaf(W[0]+f,1); leaf(W[1]-f,-1)
box((W[0]-.10,W[1]+.10),(-.10,.15),(W[2]-.05,W[2]),white,.012,seg=5); Z=W[2]
# on the sill: a shell, a glass of water, a radio
g=plain('#ffffff',.01,trans=1,ior=1.45); gx=-.08; lathe([(0,.0),(.030,.0),(.036,.13),(.0345,.13),(.029,.010),(0,.010)],g,(gx,0.0,Z)); lathe([(0,.011),(.0288,.011),(.0335,.090),(0,.090)],plain('#fdf3d8',.0,trans=1,ior=1.33),(gx,0.0,Z))
lem=lathe([(0,0),(.022,0),(.024,.003),(.022,.006),(0,.006)],plain('#f0cf3c',.4),(gx+.03,0,Z+.128)); lem.rotation_euler=(0,1.45,.4)
rx=-.92; red=paint('#d9694a',rough=.3,var=.03,coat=.4,bump=.02); box((rx-.13,rx+.13),(-.035,.045),(Z,Z+.155),red,.022,seg=6); cr=plain('#f3ead6',.5); box((rx-.112,rx+.018),(-.040,-.02),(Z+.022,Z+.135),cr,.01); 
for i in range(9): box((rx-.105,rx+.010),(-.043,-.036),(Z+.030+i*.0115,Z+.034+i*.0115),plain('#b7a58c',.6),.001)
for z in (.105,.05): o=lathe([(0,0),(.022,0),(.022,.012),(.019,.015),(0,.015)],cr,(rx+.075,-.034,Z+z)); o.rotation_euler=(math.pi/2,0,0)
tube([(rx+.11,0,Z+.15),(rx+.21,0,Z+.40)],.0022,plain('#c9cdd0',.2,1))
def shell(x):
    v=[];F=[];n=90;m=18
    for i in range(n+1):
        t=i/n*6.2*math.pi; k=math.exp(-.105*t); r=.030*k; R=.034*k
        for j in range(m):
            a=2*math.pi*j/m; v.append(((R+r*math.cos(a))*math.cos(t),(R+r*math.cos(a))*math.sin(t)*.9,.0+r*math.sin(a)*1.1+.085*(1-k)))
    for i in range(n):
        for j in range(m): F.append((i*m+j,i*m+(j+1)%m,(i+1)*m+(j+1)%m,(i+1)*m+j))
    o=mesh('shell',v,F,paint('#e9cdb6',rough=.35,var=.2,scale=40,coat=.3),True); o.location=(x,.0,Z+.032); o.rotation_euler=(1.35,.2,.7)
shell(-.36)
cu=fabric('#f7f6f1',trans=.5,weave=600)
nt=cu.node_tree; o=nt.nodes['Material Output']; ms=nt.nodes.new('ShaderNodeMixShader'); tr=nt.nodes.new('ShaderNodeBsdfTransparent'); src=o.inputs[0].links[0].from_socket; ms.inputs[0].default_value=.80; nt.links.new(tr.outputs[0],ms.inputs[1]); nt.links.new(src,ms.inputs[2]); nt.links.new(ms.outputs[0],o.inputs[0])
top=2.5 if V=='wide' else 3.7
cloth(-1.86,-1.36,.42,top,-.12,cu,folds=7,depth=.028,seed=3,sway=.34,phase=1.2); cloth(.48,.96,.42,top,-.12,cu,folds=7,depth=.028,seed=9,sway=.22,phase=2.4)
if V=='wide':
    tube([(-1.98,-.12,2.52),(1.10,-.12,2.52)],.012,wood('#c49a6a','#9a7548'),res=6); sphere((1.13,-.12,2.52),.022,white)
world('#fff',1.5,[(0,'#8fb2c4'),(.03,'#e6f1f7'),(.3,'#a6cdec'),(1,'#4f93d2')]); sun((47,0,148),8.5,'#fff1d6',.6)
area((.4,-3,2.4),(75,0,0),2.4,70,'#fff8ee'); area((3.0,-3.0,1.7),(86,0,0),3.4,190,'#fffaf2'); area((.4,-3.1,.5),(98,0,0),3.4,90,'#fffaf2')
if V=='wide': cam(4.3,(.66,-.35),(1.50,1.55),2.8,(2100,1180))
else: cam(1.95,(-.44,-.44),(2.0,1.55),2.8,(1080,1500))
render(f'sydney-{V}',.0)
