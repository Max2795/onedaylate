from kit import *
V=ARGS[0] if ARGS else 'wide'; s=reset()
wall=plaster('#4d8290',bump=.2,var=.05); white=paint('#dfe3df',rough=.35,var=.05,bump=.12,scale=5,wear=.8,wearcol='#7d8a86',coat=.2)
C,Rw=(3,2) if V=='wide' else (2,3); W=(-1.42,1.42,.95,2.25) if V=='wide' else (-.74,.74,.95,2.42)
H=3.2 if V=='wide' else 3.6
room(-3,3,0,H,3.2,wall,wood('#6b4a34','#3d281a')); wall_with_hole(-3,3,0,H,[W],wall,.2,white)
for x in ((W[0]-.09,W[0]+.004),(W[1]-.004,W[1]+.09)): box(x,(-.022,.02),(W[2]-.02,W[3]+.09),white,.007)
box((W[0]-.10,W[1]+.10),(-.026,.02),(W[3]-.004,W[3]+.10),white,.008)
w=(W[1]-W[0])/C; h=(W[3]-W[2])/Rw; G=[]
for i in range(C):
    for j in range(Rw): G.append(sash(W[0]+i*w+.004,W[0]+(i+1)*w-.004,W[2]+j*h+.004,W[2]+(j+1)*h-.004,.07,white,.042,bevel=.007))
print('GLASS',[tuple(round(q,3) for q in g) for g in G])
box((W[0]-.14,W[1]+.14),(-.15,.1),(W[2]-.045,W[2]),white,.012,seg=5)
br=paint('#a88246',rough=.3,metal=1,var=.2,bump=.05)
for i in range(1,C): box((W[0]+i*w-.010,W[0]+i*w+.010),(.052,.07),(W[2]+h*.5-.06,W[2]+h*.5+.06),br,.004)
# woollen gloves drying on the sill, because one hand has been on the glass
yw=paint('#c98a3a',rough=.95,bump=.7,scale=50,var=.12)
def glove(x,a,fl=1):
    e=bpy.data.objects.new('e',None); s.collection.objects.link(e); P=[]
    P.append(sphere((0,0,.018),.040,yw,(1.0,1.25,.42),seg=40)); P.append(box((-.030,.030),(.040,.092),(.004,.030),yw,.012,seg=5))
    for k in range(4): P.append(tube([(-.027+k*.018,-.035,.017),(-.030+k*.020,-.072-.012*math.sin((k+.6)/4*3.14),.016),(-.032+k*.0215,-.098-.018*math.sin((k+.6)/4*3.14),.013)],.0098,yw,kind='NURBS',res=6))
    P.append(tube([(.030*fl,.012,.017),(.054*fl,-.008,.016),(.064*fl,-.036,.013)],.0105,yw,kind='NURBS',res=6))
    for q in P: q.parent=e
    e.location=(x,-.045,W[2]); e.rotation_euler=(0,0,a)
gx=.98 if V=='wide' else .40
glove(gx,.9,1); glove(gx+.13,1.5,-1)
world('#8fb0d8',1.7,[(0,'#8a97ab'),(.3,'#a9bcd6'),(1,'#5f86bd')]); area((.4,-2.6,2.6),(65,0,8),2.0,60,'#fff0e0')
if V=='wide': cam(3.62,(0,0),(1.56,1.62),2.7,(2000,1060))
else: cam(1.78,(0,0),(1.66,1.62),2.7,(1080,1180))
render(f'six-{V}',.35)
