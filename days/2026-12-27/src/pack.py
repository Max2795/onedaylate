# Renders -> the compressed pictures the page ships.  pack.py [names]
import sys,os
from PIL import Image, ImageFilter, ImageChops
import numpy as np
H=os.path.dirname(os.path.abspath(__file__)); O=os.path.join(H,'..','out'); D=os.environ.get('STILLS') or os.path.join(H,'..','stills'); os.makedirs(D,exist_ok=True)
JOBS={'desk-wide':('hero-wide-end',2400,84),'desk-tall':('hero-tall-end',1400,82),'start-wide':('hero-wide-0',1600,78),'start-tall':('hero-tall-0',1240,78),'nopen-wide':('hero-wide-nopen',1800,80),'nopen-tall':('hero-tall-nopen',1240,80),
 'dater-wide':('dater-wide-0',1800,80),'dater-tall':('dater-tall-0',1100,80),'ballot':('ballot-120',1900,80),'pump-wide':('pump-wide',2100,82),'pump-tall':('pump-tall',1100,82),'cuba-wide':('cuba-wide',2100,80),'cuba-tall':('cuba-tall',1100,80),
 'darts':('darts-60',1800,80),'popcorn-wide':('popcorn-wide',1900,80),'popcorn-tall':('popcorn-tall',1100,80),'morning-wide':('morning-wide',2000,82),'morning-tall':('morning-tall',1240,82),}
CUT={'yacht1':('yacht1',560),'yacht2':('yacht2',560),'stamp':('stamp',720),'blotter':('blotter',760),'pen-wide':('pen-wide',None),'pen-tall':('pen-tall',None)}
want=sys.argv[1:]
for n,(f,w,q) in JOBS.items():
    p=f'{O}/{f}.png'
    if (want and n not in want) or not os.path.exists(p): continue
    im=Image.open(p).convert('RGB')
    if im.width>w: im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    im.save(f'{D}/{n}.webp',quality=q,method=6); print(n,im.size,os.path.getsize(f'{D}/{n}.webp')//1024,'KB')
for n,(f,h) in CUT.items():
    p=f'{O}/{f}.png'
    if (want and n not in want) or not os.path.exists(p): continue
    im=Image.open(p).convert('RGBA'); A=np.array(im); al=A[...,3].astype(float); al=np.clip((al-30)*255/225,0,255); rgb=A[...,:3].astype(float).max(-1); al=np.where((rgb<14)&(al<250)&(n[:3]=='yac'),al*.62,al); A[...,3]=al; im=Image.fromarray(A); a=al>3
    if n.startswith('pen'):                                 # keep the whole pen; its shadow thins out with distance and never reaches an edge
        tx,ty={'pen-wide':(.5311,.5429),'pen-tall':(.3652,.5212)}[n]; tx*=im.width; ty*=im.height; Y,X=np.mgrid[0:im.height,0:im.width]; far=np.hypot(X-tx,Y-ty)/im.width
        body=(np.asarray(im)[...,:3].max(-1)>14)&(al>40)|(Y<ty-2)&(al>40); s=np.clip((far-.025)/((.205 if n=='pen-wide' else .30)-.025),0,1); al=np.where(body&(Y<ty+3),al,al*(1-s*s*(3-2*s))*.9*((X<tx+.03*im.width)&(Y>ty-6)))
        al[al<2]=0; A[...,3]=al; im=Image.fromarray(A); a=al>0
    ys,xs=np.where(a); b=(max(0,xs.min()-6),max(0,ys.min()-6),xs.max()+7,ys.max()+7); W,HH=im.size; c=im.crop(b)
    print(n,'box in frame',[round(b[0]/W,4),round(b[1]/HH,4),round(b[2]/W,4),round(b[3]/HH,4)],c.size)
    if h and c.height>h: c=c.resize((round(c.width*h/c.height),h),Image.LANCZOS)
    c.save(f'{D}/{n}.webp',quality=86,method=6); print(' ',c.size,os.path.getsize(f'{D}/{n}.webp')//1024,'KB')
def tile(im,m=200):
    a=np.asarray(im,float); n=a.shape[0]; r=np.linspace(0,1,m)[None,:,None]; r=r*r*(3-2*r); b=a[:,:n-m].copy(); b[:,:m]=b[:,:m]*r+a[:,n-m:]*(1-r); r=r.transpose(1,0,2); c=b[:n-m].copy(); c[:m]=c[:m]*r+b[n-m:]*(1-r); return c
if not want or 'water' in want:
    c=tile(Image.open(O+'/water.png').convert('RGB').resize((1700,1700),Image.LANCZOS),300); Image.fromarray(np.uint8(c)).save(D+'/water.webp',quality=74,method=6); print('water tile',c.shape,os.path.getsize(D+'/water.webp')//1024)
if not want or 'corners' in want:
    im=Image.open(O+'/corners.png').convert('RGBA'); A=np.array(im); al=np.clip((A[...,3].astype(float)-20)*255/235,0,255); A[...,3]=al; im=Image.fromarray(A); q=int(im.width*.31); W=im.width
    for k,b in (('tl',(0,0)),('tr',(W-q,0)),('bl',(0,W-q)),('br',(W-q,W-q))): im.crop((*b,b[0]+q,b[1]+q)).resize((420,420),Image.LANCZOS).save(f'{D}/corner-{k}.webp',quality=82,method=6)
if not want or 'paper' in want:
    # blotting paper: soft fibres, and years of other people's ink printed backwards
    from PIL import ImageDraw, ImageFont
    r=np.random.default_rng(3); n=1100; g=r.normal(0,1,(n,n)); f=lambda s: np.asarray(Image.fromarray(np.uint8(np.clip(128+g*50,0,255))).filter(ImageFilter.GaussianBlur(s)),float)-128
    fib=Image.new('L',(n,n),128); d=ImageDraw.Draw(fib)
    for _ in range(5200):
        x,y,a=r.uniform(0,n),r.uniform(0,n),r.uniform(0,6.28); v=int(128+r.choice([-1,1])*r.uniform(8,34)); L=r.uniform(6,22); d.line((x,y,x+L*np.cos(a),y+L*np.sin(a)),fill=v,width=1)
    t_=(np.asarray(fib.filter(ImageFilter.GaussianBlur(.7)),float)-128)*.30+f(1)*.16+f(14)*1.3; base=np.array([196,196,232.]); c=tile(np.clip(base+t_[...,None],0,255),100); Image.fromarray(np.uint8(c)).save(D+'/blotting.webp',quality=70,method=6)
    F=os.path.join(H,'..','fonts'); w,h=1500,1100; m=Image.new('L',(w,h),0); d=ImageDraw.Draw(m)
    def squig(x,y,n_,sc,wd,sd):
        q=np.random.default_rng(sd); p=[]; 
        for i in range(n_*24): t=i/24; p.append((x+t*sc*.62+sc*.35*np.sin(t*6.1+sd),y+sc*(.42*np.sin(t*5.2+sd*2)+.18*np.sin(t*11.7+sd))))
        for i in range(len(p)-1): d.line((*p[i],*p[i+1]),fill=int(150+70*np.sin(i*.31)),width=max(2,int(wd*(1.2+np.sin(i*.26)))))
    for a in ((90,160,8,70,4,1),(620,90,6,44,3,5),(980,300,9,60,4,8),(140,640,7,52,3,12),(760,820,10,66,4,3),(1160,930,5,40,3,7),(420,960,6,38,2,9)): squig(*a)
    ft=ImageFont.truetype(F+'/besley-900.ttf',120); q=Image.new('L',(520,300),0); e=ImageDraw.Draw(q); e.rounded_rectangle((10,10,510,290),24,outline=200,width=14); e.text((260,40),'LAW',font=ft,fill=200,anchor='mt'); e.text((260,262),'1 JAN 2027',font=ImageFont.truetype(F+'/besley-800.ttf',60),fill=200,anchor='ms'); q=q.rotate(9,expand=True); red=Image.new('L',(w,h),0); red.paste(q,(880,480))
    for _ in range(26):
        x,y,s=r.uniform(0,w),r.uniform(0,h),r.uniform(3,20)**1.0; d.ellipse((x-s,y-s*.9,x+s,y+s*.9),fill=int(r.uniform(90,200)))
        for _ in range(int(s/3)): u,z=x+r.normal(0,s*1.5),y+r.normal(0,s*1.5); k=r.uniform(1,3.5); d.ellipse((u-k,z-k,u+k,z+k),fill=150)
    def soft(z): z=z.transpose(Image.FLIP_LEFT_RIGHT).filter(ImageFilter.GaussianBlur(1.3)); nz=np.asarray(Image.fromarray(np.uint8(r.uniform(0,255,(h//5,w//5)))).resize((w,h),Image.BICUBIC),float)/255; return np.asarray(z,float)*np.clip(nz*1.5-.12,0,1)
    b_,rr=soft(m),soft(red); o=np.zeros((h,w,4),np.uint8); al=np.maximum(b_*.40,rr*.42); o[...,0]=np.where(rr>b_,190,44); o[...,1]=np.where(rr>b_,40,60); o[...,2]=np.where(rr>b_,36,176); o[...,3]=al; Image.fromarray(o).save(D+'/offset.webp',quality=70,method=6); print('blotting',[os.path.getsize(D+'/'+k)//1024 for k in ('blotting.webp','offset.webp')])
if not want or 'leather' in want:
    im=Image.open(O+'/leather.png').convert('RGB').resize((1100,1100),Image.LANCZOS); a=np.asarray(im,float); lo=np.asarray(im.filter(ImageFilter.GaussianBlur(120)),float); a=np.clip(a-lo*.75+lo.mean((0,1))*.75,0,255); a=a.mean((0,1))*np.array([.92,.88,.84])+(a-a.mean((0,1)))*.42; n=1100; m=200
    r=np.linspace(0,1,m)[None,:,None]; b=a[:,:n-m].copy(); b[:,:m]=b[:,:m]*r+a[:,n-m:]*(1-r); r=r.transpose(1,0,2); c=b[:n-m].copy(); c[:m]=c[:m]*r+b[n-m:]*(1-r)
    im=Image.fromarray(np.uint8(np.clip(c,0,255))); im.save(D+'/leather.webp',quality=62,method=6); print('leather',im.size,os.path.getsize(D+'/leather.webp')//1024,'KB',c.mean((0,1)))
