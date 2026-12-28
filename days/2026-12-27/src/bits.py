# Small parts: the leather as a tile, the date stamp as a cut-out for the row of numbers.  bits.py -- leather|stamp|blotter
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from desk import *
M=ARGS[0]
if M=='leather':
    s=setup(1400,1400,120); world('#8b95b8',.7); mesh('l',[(-40,-40,0),(40,-40,0),(40,40,0),(-40,40,0)],[(0,1,2,3)],leather(bump=.5))
    area((60,40,40),(0,0,0),30,42000,'#ffe0bb').rotation_euler=(Vector((0,0,0))-Vector((60,40,40))).to_track_quat('-Z','Y').to_euler()
    o=look((0,0,100),(0,0,0),50); o.rotation_euler=(0,0,0); o.data.type='ORTHO'; o.data.ortho_scale=26; still('leather',.55)
elif M=='stamp':
    s=setup(1000,1500,240); s.render.film_transparent=True; world('#5a6796',.8); st,dr=stamp(days=('1',)*8,months=('JAN',),years=('2027',))
    area((18,-6,22),(0,0,0),6,9000,'#ffd7a8').rotation_euler=(Vector((0,0,5))-Vector((18,-6,22))).to_track_quat('-Z','Y').to_euler(); area((-30,-24,22),(0,0,0),22,5600,'#a9b8ff').rotation_euler=(Vector((0,0,4))-Vector((-30,-24,22))).to_track_quat('-Z','Y').to_euler()
    look((0,-42,24),(0,0,5.6),96); still('stamp',1.1)
elif M=='blotter':
    s=setup(900,620,240); s.render.film_transparent=True; world('#5a6796',.8); blotter((0,0,0),.25)
    area((18,-6,22),(0,0,0),6,9000,'#ffd7a8').rotation_euler=(Vector((0,0,3))-Vector((18,-6,22))).to_track_quat('-Z','Y').to_euler(); area((-30,-24,22),(0,0,0),22,5600,'#a9b8ff').rotation_euler=(Vector((0,0,2))-Vector((-30,-24,22))).to_track_quat('-Z','Y').to_euler()
    look((0,-42,26),(0,0,2.6),86); still('blotter',1.0)
if M=='corners':                                             # the leather corners that hold the blotter
    bpy.ops.wm.read_factory_settings(use_empty=True); s=setup(1600,1600,200); s.render.film_transparent=True; world('#8b95b8',.7); lt=leather('#8a4a20','#5c2c10',bump=.5); th=plain('#f0d2a0',.8)
    p=mesh('p',[(-20,-20,0),(20,-20,0),(20,20,0),(-20,20,0)],[(0,1,2,3)],plain('#ffffff',.9)); p.is_shadow_catcher=True
    for sx in (-1,1):
        for sy in (-1,1):
            a=[(sx*20.6,sy*20.6),(sx*9.6,sy*20.6),(sx*20.6,sy*9.6)]; a=a if sx*sy>0 else a[::-1]
            o=mesh('c',[(x,y,0) for x,y in a]+[(x,y,.42) for x,y in a],[(2,1,0),(3,4,5),(0,1,4,3),(1,2,5,4),(2,0,3,5)],lt); b=o.modifiers.new('b','BEVEL'); b.width=.16; b.segments=4
            for i in range(19):
                t=(i+.7)/20.4; x=sx*(9.6+11*t+.62); y=sy*(20.6-11*t+.62); 
                if abs(x)<20.2 and abs(y)<20.2: tube([(x-sx*.17,y+sy*.17,.44),(x+sx*.17,y-sy*.17,.44)],.055,th)
    area((30,34,40),(0,0,0),16,30000,'#ffe0bb').rotation_euler=(Vector((0,0,0))-Vector((30,34,40))).to_track_quat('-Z','Y').to_euler()
    o=look((0,0,100),(0,0,0),50); o.rotation_euler=(0,0,0); o.data.type='ORTHO'; o.data.ortho_scale=41.6; still('corners',.5)
