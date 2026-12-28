# Prints the papers that lie on the desk: the bill, the rubber-stamp mark, the blank order. Python + PIL.
import os, random, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
import numpy as np
H=os.path.dirname(os.path.abspath(__file__)); O=os.path.join(H,'..','out'); F=os.path.join(H,'..','fonts')
P=170                                   # pixels per centimetre
W,HH=int(21.6*P),int(28*P)
ft=lambda n,cm: ImageFont.truetype(os.path.join(F,n+'.ttf'),int(cm*P))
INK=(26,28,38)
def sheet(col=(250,250,252),seed=1):
    r=np.random.default_rng(seed); n=r.normal(0,1,(HH//2,W//2))
    im=Image.fromarray(np.uint8(np.clip(128+n*40,0,255))).filter(ImageFilter.GaussianBlur(1.1)).resize((W,HH))
    a=(np.asarray(im,float)-128)/128; b=np.stack([np.clip(c+a*10,0,255) for c in col],-1); return Image.fromarray(np.uint8(b))
def xy(x,y): return int((x+10.8)*P),int((14-y)*P)       # paper centimetres, origin in the middle, y up
def bill():
    im=sheet(); d=ImageDraw.Draw(im)
    f=ft('besley-500',.60); n=ft('libre-franklin-400',.36); b=ft('besley-800',.62)
    L=[('b','An act about computer chips'),('t','that keeps the most powerful American'),('t','artificial intelligence chips out of China.'),('b','Section 1.'),
       ('t','The strongest chips may not be sold'),('t','to China at all.'),('b','Section 2.'),('t','Weaker ones may be sold, but Congress'),('t','must be told 15 days before.'),('b','Section 3.'),
       ('t','Exported chips must have a way to show'),('t','where they are.'),('b','Section 4.'),('t','Allies will be pressed to stop selling'),('t','China the machines that make chips.')]
    y=10.6
    for i,(k,s) in enumerate(L):
        d.text(xy(-8.9,y),str(i+1),font=n,fill=(110,114,130),anchor='rs'); d.text(xy(-8.0 if k=='b' else -6.9,y),s,font=b if k=='b' else f,fill=INK,anchor='ls'); y-=1.08
    d.line([xy(-8.45,12.5),xy(-8.45,-12.8)],fill=(200,120,120),width=5); d.line([xy(-8.32,12.5),xy(-8.32,-12.8)],fill=(200,120,120),width=5)
    ly=-9.2
    d.line([xy(-7.4,ly),xy(2.8,ly)],fill=INK,width=8)
    d.text(xy(-7.4,ly-.62),'Signature of the president',font=ft('libre-franklin-400',.40),fill=(70,74,92),anchor='ls')
    d.text(xy(-7.35,ly+.16),'x',font=ft('libre-franklin-600',.55),fill=(70,74,92),anchor='ls')
    return im
def mark(seed=4,l1='LAW',l2='1 JAN 2027'):
    """the stamp: uneven rubber, 5.6 x 3.7 cm, alpha mask"""
    S=260; w,h=int(5.6*S),int(3.7*S); m=Image.new('L',(w,h),0); d=ImageDraw.Draw(m)
    f=lambda n,cm: ImageFont.truetype(os.path.join(F,n+'.ttf'),int(cm*S))
    p=int(.12*S); d.rounded_rectangle((p,p,w-p,h-p),int(.34*S),outline=255,width=int(.17*S))
    d.text((w/2,.50*S),l1,font=f('besley-900',1.62),fill=255,anchor='mt'); d.rectangle((int(.5*S),int(2.34*S),w-int(.5*S),int(2.42*S)),fill=255)
    d.text((w/2,h-.52*S),l2,font=f('besley-800',.70),fill=255,anchor='ms')
    r=np.random.default_rng(seed); big=Image.fromarray(np.uint8(r.uniform(0,255,(h//70+2,w//70+2)))).resize((w,h),Image.BICUBIC); fine=Image.fromarray(np.uint8(r.uniform(0,255,(h//3,w//3)))).filter(ImageFilter.GaussianBlur(1)).resize((w,h),Image.BICUBIC)
    g=np.asarray(big,float)/255*.55+np.asarray(fine,float)/255*.75; edge=np.asarray(m.filter(ImageFilter.GaussianBlur(9)),float)/255
    a=np.asarray(m.filter(ImageFilter.GaussianBlur(1.6)),float)/255; a=a*np.clip(1.38-np.clip(g-.68,0,1)*2.3-edge*.10,0.25,1); return Image.fromarray(np.uint8(np.clip(a,0,1)*255))
def slip():
    w,h=int(17*P),int(10.5*P); im=sheet((222,222,246),12).crop((0,0,w,h)); d=ImageDraw.Draw(im); c=lambda x,y:(int(x*P),int(y*P)); B=(34,48,160)
    d.rectangle((*c(.45,.45),*c(16.55,10.05)),outline=B,width=6); d.text(c(1.1,2.0),'One Day Late',font=ft('besley-900',1.15),fill=B,anchor='ls'); d.line([c(1.1,2.6),c(15.9,2.6)],fill=B,width=5)
    for y,a,b in ((3.7,'Delivered','the news of Sunday 27 December 2026'),(4.65,'Condition','one day late, otherwise fine')): d.text(c(1.1,y),a,font=ft('libre-franklin-400',.52),fill=B,anchor='ls'); d.text(c(4.3,y),b,font=ft('libre-franklin-600',.52),fill=INK,anchor='ls')
    d.line([c(1.1,8.55),c(15.9,8.55)],fill=INK,width=7); d.text(c(1.1,9.35),'Received by (not required)',font=ft('libre-franklin-400',.50),fill=(70,74,110),anchor='ls'); return im
if __name__=='__main__':
    slip().save(O+'/t_slip.png')
    b=bill(); b.save(O+'/t_bill.png')
    m=mark(); m.save(O+'/t_mark.png'); m2=m.rotate(5,expand=True,resample=Image.BICUBIC); m2=m2.resize((int(m2.width*1.2*P/260),int(m2.height*1.2*P/260)),Image.LANCZOS)
    full=Image.new('L',b.size,0); cx,cy=xy(6.55,-8.2); full.paste(m2,(cx-m2.width//2,cy-m2.height//2)); full.save(O+'/t_marksheet.png')
    sheet(seed=7).save(O+'/t_blank.png')
    b.resize((W//5,HH//5)).save(O+'/view_bill.png'); m.resize((560,370)).save(O+'/view_mark.png')
