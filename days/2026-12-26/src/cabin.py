from kit import *
V=ARGS[0] if ARGS else 'wide'; s=reset()
wall=paint('#c4d0d2',rough=.45,var=.03,bump=.03,scale=3); trim=paint('#e9ebe6',rough=.22,var=.02,bump=.02,coat=.4); fl=fabric('#5d6f73',trans=0,weave=300)
W=(-1.36,.34,1.02,2.06)
H=2.5 if V=='wide' else 3.6
room(-2.6,4.2,0,H,3.2,wall,fl,paint('#d9dcd6',var=.02))
plate([(-2.6,0),(4.2,0),(4.2,H),(-2.6,H)],[rrect(W[0]-.05,W[1]+.05,W[2]-.05,W[3]+.05,.21)],0,.012,wall,.003)
# deep moulded surround, three steps in
plate(rrect(W[0]-.15,W[1]+.15,W[2]-.15,W[3]+.15,.30),[rrect(W[0]-.03,W[1]+.03,W[2]-.03,W[3]+.03,.19)],-.022,.04,trim,.012,8)
rings=[(.040,-.010),(.034,-.020),(.022,-.021),(.012,-.012),(.004,.03),(-.004,.10),(-.012,.18),(-.018,.27)]
v=[];F=[]
for k,yy in rings:
    L0=rrect(W[0]-k,W[1]+k,W[2]-k,W[3]+k,.165+k,18); v+=[(p[0],yy,p[1]) for p in L0]
n=len(L0)
for i in range(len(rings)-1):
    for j in range(n): F.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
mesh('funnel',v,F,trim,True)
rub=plain('#1c2022',.6); steel=plain('#b9c0c4',.25,1)
plate(rrect(W[0]-.04,W[1]+.04,W[2]-.04,W[3]+.04,.2),[rrect(W[0]+.032,W[1]-.032,W[2]+.032,W[3]-.032,.14)],.27,.03,steel,.006,5)
plate(rrect(W[0],W[1],W[2],W[3],.17),[rrect(W[0]+.042,W[1]-.042,W[2]+.042,W[3]-.042,.132)],.285,.02,rub,.004,4)
for i in range(16):
    a=i/16*2*math.pi; 
P=rrect(W[0]+.012,W[1]-.012,W[2]+.012,W[3]-.012,.155,1); 
import itertools
L=[Vector((p[0],p[1])) for p in rrect(W[0]+.014,W[1]-.014,W[2]+.014,W[3]-.014,.155,10)]; tot=sum((L[i]-L[i-1]).length for i in range(len(L))); n=30; acc=0; nx=0
for i in range(len(L)):
    a,b=L[i-1],L[i]; d=(b-a).length
    while nx<acc+d:
        p=a.lerp(b,(nx-acc)/d); lathe([(0,0),(.0085,0),(.0085,.003),(.006,.006),(0,.0065)],steel,(p.x,.27,p.y),20).rotation_euler=(math.pi/2,0,0); nx+=tot/n
    acc+=d
print('GLASS',W[0]+.042,W[1]-.042,W[2]+.042,W[3]-.042)
# shelf under the window with a phone leaning against the glass side, and a paper cup
shelf=wood('#a98a68','#7d6147',rough=.35); box((W[0]-.3,W[1]+.34),(-.24,.012),(.80,.845),shelf,.012,seg=5)
# curtains, tied to the sides
cu=fabric('#7fa3a6',trans=.25,weave=500)
cloth(-1.92,-1.50,.30 if V!='wide' else .55,2.36 if V=='wide' else 3.5,-.085,cu,folds=6,depth=.028,seed=2); cloth(.50,.93,.30 if V!='wide' else .55,2.36 if V=='wide' else 3.5,-.085,cu,folds=6,depth=.028,seed=5)
if V=='wide': box((-2.1,1.1),(-.13,-.04),(2.36,2.45),trim,.01)
# phone on a small stand: the screen is left empty, the page fills it
px,pz=-.12,.845; blk=plain('#15171a',.25,coat=.8)
plate(rrect(px-.092,px+.092,pz+.012,pz+.392,.022),[rrect(px-.085,px+.085,pz+.019,pz+.385,.017)],-.12,.010,blk,.003,4) if False else None
PW,PH=.34,.165; 
plate(rrect(px-PW/2,px+PW/2,pz+.018,pz+.018+PH,.020),[rrect(px-PW/2+.008,px+PW/2-.008,pz+.026,pz+.010+PH,.013)],-.13,.010,blk,.003,4)
box((px-.05,px+.05),(-.17,-.09),(pz,pz+.018),blk,.006); print('PRINT phone',px-PW/2+.008,px+PW/2-.008,pz+.026,pz+.010+PH)
cup=paint('#efece4',rough=.55,var=.02); lathe([(0,0),(.028,0),(.030,.002),(.040,.098),(.0425,.100),(.0405,.103),(.038,.099),(.029,.006),(0,.006)],cup,(-.62,-.12,.845)); lathe([(0,.085),(.0375,.085)],plain('#4b2c17',.1),(-.62,-.12,.845))
lathe([(.0335,.030),(.0385,.076),(.0392,.076),(.0342,.030),(.0335,.030)],plain('#c46a4a',.8),(-.62,-.12,.845))
hat=paint('#d7b98a',rough=.9,bump=.5,scale=60,var=.15); lathe([(0,.088),(.05,.09),(.085,.075),(.092,.0),(.15,-.004),(.185,.004),(.186,.007),(.15,.0),(.094,.004)],hat,(-1.12,-.10,.851)); lathe([(.0925,.004),(.0905,.03),(.0915,.03),(.094,.004)],plain('#3f5a60',.8),(-1.12,-.10,.852))
if V=='wide': cam(4.3,(.55,-.4),(1.52,1.52),2.7,(2100,1180))
else: cam(1.62,(-.51,-.45),(2.0,1.52),2.9,(1080,1880))
world('#fff',2.4,[(0,'#9fb4b8'),(.05,'#dfe6e4'),(.4,'#c2d3dc'),(1,'#93b0c6')]); area((.8,-2.6,2.3),(75,0,0),1.8,46,'#fff8f0'); area((-1.4,-2.4,2.3),(75,0,0),1.4,34,'#fff8f0')
area((2.8,-3.0,1.7),(86,0,0),3.2,150,'#fffaf4'); area((0,-3.0,.4),(98,0,0),3.2,70,'#fffaf4'); render(f'cabin-{V}',.15)
