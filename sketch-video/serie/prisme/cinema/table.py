"""Crée une table de montage autonome. Démarrer depuis le dossier prisme."""
import bpy
import shutil
import pathlib
import subprocess as sp
import zipfile
base=pathlib.Path.cwd()/'out'
root=base/'AKTE25'
source=base/'cinema'
assets=root/'Plans'
assets.mkdir(exist_ok=True,parents=True)
shutil.copyfile(source/'Negatoscope.blend',root/'02-Negatoscope.blend')
shutil.copyfile(source/'texture.wav',assets/'Son.wav')
for n in ('patient','expert'):
    shutil.copyfile(source/(n+'.mp4'),assets/('Brut-'+n+'.mp4'))
def run(*items):
    sp.run(['ffmpeg','-hide_banner','-v','error','-y','-threads','1',*map(str,items)],check=True)
tracks=[('La salle',0,102),('La relecture',102,204),('Les deux clichés',204,360)]
for i,(_,a,b) in enumerate(tracks,1):
    run('-ss',a/24,'-i',base/'AKTE-25-Sans-sous-titres.mp4','-frames:v',b-a,'-an','-vcodec','libx264','-threads','2','-preset','veryfast','-crf','12','-g','12','-pix_fmt','yuv420p',assets/f'Plan{i}.mp4')
run('-framerate','24','-i',source/'letter/%d.png','-an','-c:v','qtrle','-pix_fmt','argb',assets/'Darija.mov')
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.name='AKTE 25 • Le trait'
sc.frame_start=1;sc.frame_end=360
sc.view_settings.view_transform='Standard'
sc.render.resolution_x=720;sc.render.resolution_y=1280
sc.render.resolution_percentage=100;sc.render.fps=24
sc.render.use_sequencer=True
sc.render.image_settings.file_format='FFMPEG'
sc.render.ffmpeg.format='MPEG4'
sc.render.ffmpeg.codec='H264'
sc.render.ffmpeg.constant_rate_factor='HIGH'
sc.render.ffmpeg.audio_codec='AAC'
sc.render.ffmpeg.audio_bitrate=192
seq=sc.sequence_editor_create().sequences
for i,(name,a,b) in enumerate(tracks,1):
    strip=seq.new_movie(name,str(assets/f'Plan{i}.mp4'),2,a+1)
    assert strip.frame_duration==b-a,(name,strip.frame_duration)
    sc.timeline_markers.new(name,frame=a+1)
titles=seq.new_movie('Darija • Masquer pour une sortie sans texte',str(assets/'Darija.mov'),3,1)
titles.blend_type='ALPHA_OVER'
titles.alpha_mode='STRAIGHT'
seq.new_sound('Musique et bruitages',str(assets/'Son.wav'),1,1)
file=str(root/'01-Montage.blend')
sc.frame_set(166)
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        area.type='SEQUENCE_EDITOR';area.spaces.active.view_type='SEQUENCER_PREVIEW'
bpy.ops.wm.save_as_mainfile(filepath=file,compress=True)
bpy.ops.file.make_paths_relative()
sc.render.filepath='//Le-trait.mp4'
bpy.ops.wm.save_as_mainfile(filepath=file,compress=True)
(root/'Lire.txt').write_text("""AKTE 25  /  Le trait
Décompressez le dossier complet en gardant Plans à côté des deux fichiers Blender. Testé avec Blender 4.3.
01-Montage.blend contient les 3 plans étalonnés, le son et les sous-titres en darija sur un canal séparé. Pour enregistrer votre propre voix, ajoutez une piste son et baissez le volume de la piste 1.
02-Negatoscope.blend contient la scène 3D du dernier plan. Les deux radiographies dessinées sont intégrées. Les images 1 à 156 de cette scène correspondent aux images 205 à 360 du montage. Une nouvelle sortie de cette scène est à réimporter dans le montage après modification.
Les fichiers Brut sont les deux prises originales générées avec Magnific. Leurs effets lumineux sont intégrés aux plans montés.
La radio est une illustration. Source du récit, OLG Hamm, 13 novembre 2018, 26 U 56/18, paragraphes 4 à 8 et 29.
https://nrwe.justiz.nrw.de/olgs/hamm/j2018/26_U_56_18_Urteil_20181113.html
""")
with zipfile.ZipFile(base/'AKTE-25-Blender.zip','w',zipfile.ZIP_DEFLATED,compresslevel=2) as z:
    for p in root.rglob('*'):
        if p.is_file() and p.suffix!='.blend1':z.write(p,p.relative_to(base))
