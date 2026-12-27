from kit import *
V=ARGS[0] if ARGS else 'wide'; s=reset()
tim=wood('#8a5a34','#5d3819',rough=.28,axis='x',scale=.8); timz=wood('#8a5a34','#5d3819',rough=.28,axis='z',scale=.8); brass=paint('#b08a45',rough=.25,metal=1,var=.15,bump=.05,scale=20); wall=paint('#d8cda9',rough=.6,var=.03,bump=.05)
W=(-1.42,1.42,1.0,2.24) if V=='wide' else (-.72,.72,1.0,2.5)
H=3.1; room(-3,3,0,H,3.4,wall,wood('#7a5230','#4d2f18')); wall_with_hole(-3,3,0,H,[W],wall,.2,tim)
w=.12
for x,m in ((W[0]-w,timz),(W[1],timz)): box((x,x+w),(-.035,.05),(W[2]-.02,W[3]+w),m,.012,seg=4)
box((W[0]-w-.03,W[1]+w+.03),(-.045,.05),(W[3],W[3]+w),tim,.014,seg=4); box((W[0]-w-.08,W[1]+w+.08),(-.06,.05),(W[3]+w,W[3]+w+.035),tim,.012)
f=.05
for x in ((W[0],W[0]+f),(W[1]-f,W[1])): box(x,(.09,.16),(W[2],W[3]),timz,.008)
box((W[0],W[1]),(.091,.16),(W[3]-f,W[3]),tim,.008); box((W[0],W[1]),(.091,.16),(W[2],W[2]+f),tim,.008)
print('GLASS',W[0]+f,W[1]-f,W[2]+f,W[3]-f)
Z=W[2]; box((W[0]-w-.12,W[1]+w+.12),(-.34,.12),(Z-.05,Z),tim,.016,seg=5); box((W[0]-w-.06,W[1]+w+.06),(-.30,0),(Z-.12,Z-.05),tim,.012)
tube([(W[0]-w-.05,-.36,Z-.16),(W[1]+w+.05,-.36,Z-.16)],.014,brass,res=8)
# cup and saucer, scorebook with a pencil, binoculars, a pie in its paper
ch=paint('#eceae2',rough=.12,var=.01,bump=0,coat=.8); gn=plain('#2f5d43',.2,coat=.7)
tx=.62 if V=='wide' else .38; ty=-.16
lathe([(0,.004),(.040,.004),(.072,.014),(.076,.017),(.072,.018),(.038,.009),(0,.009)],ch,(tx,ty,Z)); lathe([(0,.010),(.022,.010),(.026,.016),(.040,.045),(.045,.068),(.0435,.068),(.038,.045),(.022,.018),(0,.018)],ch,(tx,ty,Z)); lathe([(0,.058),(.0415,.058)],plain('#8a4a1c',.05,coat=.6),(tx,ty,Z)); lathe([(.0445,.060),(.0455,.066),(.0459,.066),(.0449,.060),(.0445,.060)],gn,(tx,ty,Z)); tube([(tx+.043,ty,Z+.058),(tx+.066,ty-.005,Z+.054),(tx+.062,ty-.005,Z+.034),(tx+.036,ty,Z+.030)],.0032,ch,kind='NURBS')
bk=paint('#f0ead8',rough=.8,var=.03,bump=.05); bx=-.12 if V=='wide' else -.02
e=bpy.data.objects.new('e',None); s.collection.objects.link(e)
P=[box((-.21,.21),(-.14,.14),(0,.012),paint('#6e2d2d',rough=.6),.004),box((-.20,-.002),(-.13,.13),(.012,.026),bk,.004),box((.002,.20),(-.13,.13),(.012,.024),bk,.004)]
ink=plain('#5a6a7a',.9)
for q in range(12):
    for a,b_ in ((-.19,-.015),(.015,.19)): P.append(box((a,b_),(-.115+q*.020,-.1142+q*.020),(.0262 if a<0 else .0242,.0265 if a<0 else .0245),ink,0))
P.append(tube([(.03,-.05,.030),(.16,.02,.030)],.0036,plain('#d8a52c',.4)))
for p in P: p.parent=e
e.location=(bx,-.18,Z); e.rotation_euler=(0,0,math.radians(-7))
if V=='wide':
    bl=plain('#17191b',.35,coat=.3); lx=-.86
    for q in (-.036,.036):
        o=lathe([(0,0),(.030,0),(.031,.03),(.026,.05),(.020,.085),(.021,.115),(.017,.118),(.016,.112),(0,.112)],bl,(lx+q,-.16,Z)); o=lathe([(.0305,.004),(.0325,.006),(.0325,.014),(.0305,.016)],brass,(lx+q,-.16,Z))
    tube([(lx,-.16,Z+.02),(lx,-.16,Z+.09)],.009,bl); box((lx-.03,lx+.03),(-.168,-.152),(Z+.055,Z+.075),bl,.004)
    px=1.10; lathe([(0,0),(.048,0),(.060,.034),(.063,.037),(.058,.044),(.03,.052),(0,.054)],paint('#c98a45',rough=.55,var=.25,bump=.3,scale=30),(px,-.17,Z+.003)); lathe([(0,0),(.09,0),(.10,.003),(0,.003)],paint('#e9e6dc',rough=.7),(px,-.17,Z)); sphere((px,-.17,Z+.057),.020,plain('#a8221a',.15,coat=.8),(1,1,.35))
world('#fff',1.7,[(0,'#aab4a8'),(.05,'#d3dadb'),(.5,'#b9c4ca'),(1,'#9fb0ba')]); area((-1.2,-2.6,2.7),(62,0,-10),1.4,42,'#ffe3bd'); area((1.6,-2.6,2.7),(62,0,12),1.4,30,'#ffe3bd')
if V=='wide': cam(3.62,(0,0),(1.60,1.62),2.7,(2000,1060))
else: cam(1.78,(0,0),(1.74,1.62),2.7,(1080,1300))
render(f'pavilion-{V}',.1)
