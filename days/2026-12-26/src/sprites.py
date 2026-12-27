from kit import *
W=ARGS[0]; s=reset(); s.cycles.samples=200
def orth(cx,cz,w,res,tilt=0,az=0,d=900):
    c=bpy.data.cameras.new('c'); c.type='ORTHO'; c.ortho_scale=w; c.clip_end=5000; o=bpy.data.objects.new('c',c); s.collection.objects.link(o); s.camera=o; s.render.resolution_x,s.render.resolution_y=res
    e=bpy.data.objects.new('p',None); s.collection.objects.link(e); e.location=(cx,0,cz); o.parent=e; o.location=(0,-d,0); o.rotation_euler=(math.pi/2,0,0); e.rotation_euler=(math.radians(-tilt),0,math.radians(az)); return o
if W=='ship':
    g=paint('#8d979e',rough=.6,var=.07,scale=.08,bump=0); g2=paint('#7c868d',rough=.6,var=.05,scale=.1,bump=0); dk=plain('#2a3036',.7); wt=plain('#c9cfd2',.6); red=plain('#5a2f2c',.7)
    def pr(pts,y0,y1,m):
        n=len(pts); mesh('p',[(x,y0,z) for x,z in pts]+[(x,y1,z) for x,z in pts],[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[(i+n,(i+1)%n+n,(i+1)%n,i) for i in range(n)],m)
    pr([(-118,3),(-114,0),(104,0),(112,3),(120,17),(92,16),(88,12),(-112,12),(-118,12)],-22,22,g); pr([(-114.5,-1),(104.5,-1),(105.5,1.2),(-115.5,1.2)],-22.1,22.1,red)
    B=lambda x,y,z,m=g2,b=.3: box(x,y,z,m,b)
    B((-112,-84),(-20,20),(12,33)); B((-110,-90),(-23,23),(33,37)); B((-106,-94),(-10,10),(37,42)); B((-104,-98),(-6,6),(42,49),g); B((-90,-85),(-5,5),(33,44),dk)
    B((60,90),(-18,18),(12,27)); B((64,86),(-19,19),(27,30.5)); tube([(-101,0,49),(-101,0,64)],.6,g2); tube([(78,0,30),(78,0,52)],.7,g2); tube([(72,0,44),(84,0,44)],.35,g2); lathe([(0,0),(3,1),(3.4,4),(2.4,6.5),(0,7.5)],wt,(-95,0,42)); lathe([(0,0),(2.4,1),(2.6,3),(0,5.4)],wt,(70,0,30.5))
    B((-66,52),(-26,26),(25,27.6),g)                                     # flight deck on columns
    for x in range(-62,52,12): B((x,x+2.6),(-20,-17),(12,25)); B((x,x+2.6),(17,20),(12,25))
    for x in range(-56,46,24): tube([(x,-18.5,12),(x+12,-18.5,25)],.5,g2); 
    B((-60,44),(-10,10),(12,17),dk); B((-40,-20),(-16,-8),(12,18),g2); B((5,24),(-16,-8),(12,17),wt)
    for z in range(3): 
        for x in range(8): B((-110+x*3.1,-108.8+x*3.1),(-20.2,-19.9),(16+z*5,18+z*5),dk,.05)
    for x in range(7): B((66+x*3,67.4+x*3),(-18.3,-17.9),(20,22),dk,.05)
    B((-109.5,-90.5),(-23.3,-22.9),(34.2,36.2),dk,.05)
    def heli(x,m=dk):
        e=sphere((x,-6,31),2.6,m,(2.1,1,.95),seg=24); tube([(x-4,-6,31.6),(x-14,-6,32.8)],.55,m,radii=[1.4,.6]); mesh('fin',[(x-13,-6,32.4),(x-15.4,-6,32.4),(x-16.6,-6,36.6),(x-15,-6,36.6)],[(0,1,2,3)],m); tube([(x,-6,33),(x,-6,34.6)],.35,m); tube([(x-11,-6,34.6),(x,-6,34.9),(x+11,-6,34.6)],.16,m); tube([(x+2.4,-6,28.2),(x+2.4,-6,29.6)],.5,m); tube([(x-3,-6,28.2),(x-3,-6,29.6)],.5,m)
    heli(26); heli(-8); heli(-42)
    world('#fff',1.0,[(0,'#aab6bd'),(.3,'#cfd8dd'),(1,'#bccad4')]); sun((50,0,-30),1.4,'#fff4e4',4)
    orth(1,31,256,(1536,456),2.2); render('ship',.1)
if W=='yacht':
    s.cycles.samples=160
    def yacht(X,hc,sc,num):
        e=bpy.data.objects.new('e',None); s.collection.objects.link(e); P=[]; hm=paint(hc,rough=.2,var=.01,bump=0,coat=.6); sm=fabric(sc,trans=.45,weave=20); al=plain('#33373c',.4)
        v=[];F=[];n=26;m=9
        for i in range(n+1):
            t=i/n; w=2.5*math.sin(math.pi*min(1,.16+t*.84)**1.5)**.7 if t<1 else 0; x=-9+18*t
            for j in range(m): a=math.pi*j/(m-1); v.append((x,-w*math.cos(a),1.35+.25*t-(1.5*(1-abs(2*t-.9)**3*.5))*math.sin(a)**1.2))
        for i in range(n):
            for j in range(m-1): F.append((i*m+j,(i+1)*m+j,(i+1)*m+j+1,i*m+j+1))
        P.append(mesh('h',v,F,hm,True)); F2=[(i*m,i*m+m-1,(i+1)*m+m-1,(i+1)*m) for i in range(n)]; P.append(mesh('d',v,F2,plain('#dfe2e0',.5)))
        P.append(box((-4,1.5),(-1,1),(1.4,2.0),plain('#eceeec',.4),.3)); P.append(tube([(1.0,0,1.4),(.6,0,26.5)],.13,al)); P.append(tube([(.8,0,2.8),(-7.5,-1.1,2.7)],.12,al))
        def sail(a,b,c,d,belly,rk=0):
            vv=[];ff=[];U,Vn=18,22
            for q in range(Vn+1):
                k=q/Vn; p0=a.lerp(c,k); p1=b.lerp(d,k); 
                for r in range(U+1):
                    u=r/U; p=p0.lerp(p1,u); roach=rk*math.sin(k*math.pi)*u; vv.append((p.x-roach,p.y-belly*math.sin(u*math.pi)**.8*(1-k*.6),p.z))
            for q in range(Vn):
                for r in range(U): i=q*(U+1)+r; ff.append((i,i+1,i+U+2,i+U+1))
            return mesh('sail',vv,ff,sm,True)
        P.append(sail(Vector((.7,0,3.1)),Vector((-7.4,-1.1,3.0)),Vector((.62,0,26.2)),Vector((-1.4,-.2,26.0)),1.0,1.6)); P.append(sail(Vector((9.0,0,1.9)),Vector((-1.0,-1.9,2.3)),Vector((1.1,0,24.0)),Vector((.9,-.1,23.8)),1.5))
        for q in P: q.parent=e
        e.location=(X,0,0); e.rotation_euler=(math.radians(7),0,math.radians(-14))
    for i,(h,c) in enumerate((('#f4f5f3','#f6f6f1'),('#1d2a3e','#efefe9'),('#a83a32','#f8f7f2'),('#e9ecec','#4d555e'))): yacht(-37.5+i*25,h,c,i)
    world('#fff',1.0,[(0,'#7fa6c4'),(.05,'#dfeaf0'),(1,'#8dbde6')]); sun((42,0,28),4.2,'#fff3dc',1)
    orth(0,13.2,100,(1024,300),7); render('yacht',.2)
