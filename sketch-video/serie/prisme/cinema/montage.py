"""Conformation à 24 i/s des deux plans peints et du plan 3D."""
import subprocess as sp
import json
from pathlib import Path
out=Path(__file__).resolve().parent.parent/'out'
base=out/'cinema'
# La chaussure jaune est sur la jambe gauche. Les deux axes de regard sont opposés.
graph="""
[0:v]trim=start_frame=4:end_frame=106,setpts=PTS-STARTPTS,hflip,scale=720:1280:flags=lanczos:force_original_aspect_ratio=increase,crop=720:1280,setsar=1,eq=contrast=1.026:saturation=1.12,format=yuv444p[p];
[1:v]trim=start_frame=0:end_frame=102,setpts=PTS-STARTPTS,setsar=1,eq=contrast=1.04:saturation=1.04,format=yuv444p[m];
[2:v]trim=end_frame=156,setpts=PTS-STARTPTS,setsar=1,scale=out_color_matrix=bt709:out_range=tv,format=yuv444p,colorbalance=rs=.016:gs=.011:bs=.002:rh=.014:gh=.009:bh=-.033[x];
[p][m][x]concat=n=3:v=1:a=0,format=yuv444p[v];
[v][3:v]overlay=format=yuv444:shortest=1,split=2[base][art];
[art][4:v]overlay=format=yuv444:shortest=1,format=yuv420p[darija];
[base]format=yuv420p[film]
"""
cmd=['ffmpeg','-hide_banner','-v','error','-y','-filter_complex_threads','1']
for video in ('patient','expert'):cmd+=['-threads','1','-i',str(base/(video+'.mp4'))]
for path,start in [('frames/f%04d.png',1),('light/%d.png',0),('letter/%d.png',0)]:
    cmd+=['-threads','1','-framerate','24','-start_number',str(start),'-i',str(base/path)]
cmd+=['-i',str(base/'texture.wav'),'-filter_complex',graph]
movies=[]
for track,name in [('darija','AKTE-25-Le-trait'),('film','AKTE-25-Sans-sous-titres')]:
    target=out/(name+'.mp4');movies.append(target)
    cmd+=['-map','['+track+']','-map','5:a','-c:v','libx264','-preset','veryfast','-crf','15','-threads','2','-r','24','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-movflags','+faststart',str(target)]
sp.run(cmd,check=True)
for path in movies:
    v,a=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(path)]))['streams']
    assert [v['width'],v['height'],int(v['nb_frames']),float(v['duration']),float(a['duration']),a['channels']]==[720,1280,360,15,15,2],(v['nb_frames'],v['duration'],a['duration'])
    print(path, path.stat().st_size)
