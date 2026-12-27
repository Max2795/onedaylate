from ext import *
V=ARGS[0] if ARGS else 'wide'; s=reset(); rnd=random.Random(26); s.render.film_transparent=False
# exactly 3,000 blocks: 2,000 that were already cold, 1,000 that went cold on Saturday
if V=='wide': NX,NY,AX=104,52,1.0
else: NX,NY,AX=50,108,1.0
cells=[]
for j in range(NY):
    for i in range(NX):
        x=(i+.5)/NX*2-1; y=(j+.5)/NY*2-1
        if i%9==8 or j%7==6: continue                               # avenues
        if abs(y*.9-.10-.30*math.sin(x*2.2+.6))<.030 : continue      # one winding road
        r=(x*x)**1.0+(y*y)**1.0+.30*noise.noise(Vector((x*2.6,y*2.6,3)))+.10*noise.noise(Vector((x*7,y*7,5)))+.12*(x*x*y*y)
        cells.append((r,i,j,x,y))
cells.sort(); cells=cells[:3000]; assert len(cells)==3000
def heat(x,y): return -((x-.33)**2*2.0+(y+.12)**2*1.7) if V=='wide' else -((x-.12)**2*1.7+(y+.18)**2*2.2)
order=sorted(cells,key=lambda c:heat(c[3],c[4])+.05*noise.noise(Vector((c[3]*4,c[4]*4,9)))+rnd.uniform(-.03,.03),reverse=True)
warm=set((c[1],c[2]) for c in order[:1000]); print('PRINT',len(cells),len(warm))
cold=[paint(c,rough=.8,var=.08,bump=0,scale=.6) for c in ('#8f97a3','#9aa0a8','#868d9c','#a3a5a8')]
roof=paint('#cfd6de',rough=.8,var=.10,bump=0,scale=.4); roofs=[roof,paint('#7e858f',var=.1,bump=0)]
def windows(on):
    m,nt,b=__import__('kit')._mat('win'); N=nt.nodes.new; L=nt.links.new
    g=N('ShaderNodeNewGeometry'); sx=N('ShaderNodeSeparateXYZ'); L(g.outputs['Position'],sx.inputs[0])
    ad=N('ShaderNodeMath'); L(sx.outputs[0],ad.inputs[0]); L(sx.outputs[1],ad.inputs[1])
    def cell(src,f,lo,hi):
        a=N('ShaderNodeMath'); a.operation='MULTIPLY'; a.inputs[1].default_value=f; L(src,a.inputs[0]); fr=N('ShaderNodeMath'); fr.operation='FRACT'; L(a.outputs[0],fr.inputs[0])
        g1=N('ShaderNodeMath'); g1.operation='GREATER_THAN'; g1.inputs[1].default_value=lo; L(fr.outputs[0],g1.inputs[0]); g2=N('ShaderNodeMath'); g2.operation='LESS_THAN'; g2.inputs[1].default_value=hi; L(fr.outputs[0],g2.inputs[0])
        k=N('ShaderNodeMath'); k.operation='MULTIPLY'; L(g1.outputs[0],k.inputs[0]); L(g2.outputs[0],k.inputs[1]); fl=N('ShaderNodeMath'); fl.operation='FLOOR'; L(a.outputs[0],fl.inputs[0]); return k.outputs[0],fl.outputs[0]
    a,ia=cell(ad.outputs[0],7.5,.22,.78); c,ic=cell(sx.outputs[2],7.0,.28,.80)
    k=N('ShaderNodeMath'); k.operation='MULTIPLY'; L(a,k.inputs[0]); L(c,k.inputs[1])
    mc=N('ShaderNodeMix'); mc.data_type='RGBA'; L(k.outputs[0],mc.inputs[0]); mc.inputs[6].default_value=lin('#8d94a0'); mc.inputs[7].default_value=lin('#20262f'); L(mc.outputs[2],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.6
    if on:
        cv=N('ShaderNodeCombineXYZ'); L(ia,cv.inputs[0]); L(ic,cv.inputs[1]); wn=N('ShaderNodeTexWhiteNoise'); wn.noise_dimensions='2D'; L(cv.outputs[0],wn.inputs['Vector'])
        gt=N('ShaderNodeMath'); gt.operation='GREATER_THAN'; gt.inputs[1].default_value=.22; L(wn.outputs[0],gt.inputs[0]); q=N('ShaderNodeMath'); q.operation='MULTIPLY'; L(gt.outputs[0],q.inputs[0]); L(k.outputs[0],q.inputs[1]); q2=N('ShaderNodeMath'); q2.operation='MULTIPLY'; q2.inputs[1].default_value=4.2; L(q.outputs[0],q2.inputs[0]); L(q2.outputs[0],b.inputs['Emission Strength']); b.inputs['Emission Color'].default_value=lin('#ffb45e'); return m,q2
    return m,None
wc,_=windows(False); ww,K=windows(True)
b=Batch()
for r,i,j,x,y in cells:
    X=i-NX/2+.5; Y=j-NY/2+.5; X+=rnd.uniform(-.05,.05); Y+=rnd.uniform(-.05,.05)
    t=rnd.random(); h=rnd.choice((.55,.72,.72,.72,1.0,1.28)) if t<.93 else 1.9
    if t<.45: w,d=.78,.34
    elif t<.80: w,d=.34,.78
    else: w,d=.46,.46
    if h>1.5: w=d=.44
    m=ww if (i,j) in warm else wc
    b.box((X-w/2,X+w/2),(Y-d/2,Y+d/2),(0,h),m); b.box((X-w/2-.015,X+w/2+.015),(Y-d/2-.015,Y+d/2+.015),(h,h+.035),roofs[0 if rnd.random()<.75 else 1])
    b.box((X-.06,X+.06),(Y-.05,Y+.05),(h,h+.12),roofs[1])
b.done()
g=paint('#59626f',rough=.7,var=.14,bump=.1,scale=.10); mesh('g',[(-900,-900,0),(900,-900,0),(900,900,0),(-900,900,0)],[(0,1,2,3)],g)
tr=paint('#2c3436',rough=.95,var=.2,bump=0); tb=Batch()
for k in range(2600):
    x=rnd.uniform(-NX/2,NX/2); y=rnd.uniform(-NY/2,NY/2)
    if (int(math.floor(x+NX/2))%9==8 or int(math.floor(y+NY/2))%7==6) and rnd.random()<.8:
        a=rnd.uniform(.05,.10); tb.box((x-a,x+a),(y-a,y+a),(0,a*3),tr)
tb.done()
# tilt-shift camera, high over the model
c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); s.collection.objects.link(o); s.camera=o
if V=='wide': s.render.resolution_x,s.render.resolution_y=int(2000*min(1,Q)),int(960*min(1,Q)); o.location=(0,-84,92); o.rotation_euler=(math.atan2(84-3.0,92),0,0); c.sensor_width=36; c.lens=36*124/108
else: s.render.resolution_x,s.render.resolution_y=int(1080*min(1,Q)),int(1500*min(1,Q)); o.location=(0,-104,128); o.rotation_euler=(math.atan2(104-6,128),0,0); c.sensor_fit='HORIZONTAL'; c.sensor_width=36; c.lens=36*160/70
c.clip_end=2000
world('#fff',1.0,[(0,'#9a97a0'),(.3,'#a3acbd'),(1,'#7d8ca8')]); sn=sun((58,0,-52),.55,'#bcd0ff',12)
K.inputs[1].default_value=0; render(f'city-{V}-cold',.1)
world('#000',0); sn.hide_render=True; K.inputs[1].default_value=1.5; render(f'city-{V}-warm',.25)
