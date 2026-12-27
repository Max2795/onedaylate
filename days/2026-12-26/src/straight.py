from kit import *
V='x'; s=reset()
wall=plaster('#747b80',bump=.25,var=.05); white=paint('#c9ccca',rough=.4,var=.06,bump=.12,scale=5,wear=.9,wearcol='#8a8478')
W=(-.55,.55,.95,2.35); room(-2.2,2.2,0,3.0,3.2,wall,wood('#6b5a4c','#4a3d33')); wall_with_hole(-2.2,2.2,0,3.0,[W],wall,.26,plaster('#a9adac',bump=.1))
f=.05;y=.12
for x in ((W[0],W[0]+f),(W[1]-f,W[1])): box(x,(y,y+.1),(W[2],W[3]),white,.005)
box((W[0],W[1]),(y+.001,y+.1),(W[3]-f,W[3]),white,.005); box((W[0],W[1]),(y+.001,y+.1),(W[2],W[2]+f),white,.005)
sash(W[0]+f,0,W[2]+f,W[3]-f,y+.012,white,.052,muntz=(1.86,)); sash(0,W[1]-f,W[2]+f,W[3]-f,y+.012,white,.052,muntz=(1.86,))
box((W[0]-.09,W[1]+.09),(-.13,.13),(W[2]-.04,W[2]),white,.01,seg=5)
rod=plain('#4c4a48',.4,.6); tube([(-.86,-.09,2.52),(.86,-.09,2.52)],.010,rod,res=6)
for x in (-.88,.88): sphere((x,-.09,2.52),.019,rod)
c=fabric('#d6d0c4',trans=.42,weave=700)
cloth(-.76,.06,.62,2.51,-.09,c,folds=11,depth=.030,seed=4)
cloth(.58,.80,.62,2.51,-.09,c,folds=5,depth=.030,seed=8)
# pale overcast outside
sky=emit('#d5dbe0',1.15); mesh('sky',[(-9,8,-6),(9,8,-6),(9,8,9),(-9,8,9)],[(0,1,2,3)],sky)
world('#dfe6ec',1.3); s.render.film_transparent=False
area((-.6,-2.8,2.4),(72,0,0),2.2,52,'#f2ece2')
cam(2.5,(0,0),(1.62,1.6),3.0,(1000,1000)); render('straight',-.1)
