# Turns a folder of rendered frames into an H.264 film with Blender's own encoder.  encode.py -- folder name fps quality gop
import bpy,sys,os,glob
a=sys.argv[sys.argv.index('--')+1:]; H=os.path.dirname(os.path.abspath(__file__)); O=os.path.join(H,'..','out')
fs=sorted(glob.glob(os.path.join(O,a[0],'*.png'))); s=bpy.context.scene; im=bpy.data.images.load(fs[0]); w,h=im.size
s.render.resolution_x,s.render.resolution_y=w//2*2,h//2*2; s.render.resolution_percentage=100; s.render.fps=int(a[2]); s.view_settings.view_transform='Standard'; s.view_settings.look='None'
se=s.sequence_editor_create(); st=se.strips if hasattr(se,'strips') else se.sequences; q=st.new_image('f',fs[0],1,1)
for f in fs[1:]: q.elements.append(os.path.basename(f))
q.frame_final_duration=len(fs); s.frame_start=1; s.frame_end=len(fs)
i=s.render.image_settings; i.media_type='VIDEO'; i.color_mode='RGB'; f=s.render.ffmpeg; f.format='MPEG4'; f.codec='H264'; f.constant_rate_factor=a[3]; f.ffmpeg_preset='BEST'; f.gopsize=int(a[4]); f.audio_codec='NONE'
s.render.filepath=os.path.join(O,a[1]+'.mp4'); bpy.ops.render.render(animation=True); print('WROTE',a[1],os.path.getsize(s.render.filepath)//1024,'KB',w,h,len(fs))
