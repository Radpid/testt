"""Audit the *encoded* reel, including its original recording and sidecar."""
import json
from pathlib import Path
import subprocess as sub
import numpy as np
from scipy import signal
from scipy.io import wavfile

base=Path(__file__).resolve().parents[1]
master=base/'out'/'AKTE10-Cinema.mp4'
srt=base/'out'/'AKTE10-Darija.srt'
duration=2147/24
sr=48000

def ffmpeg(*args):
    return sub.check_output(['ffmpeg','-v','error','-xerror','-threads','2','-i',str(master),*args,'pipe:1'])

media=json.loads(sub.check_output(['ffprobe','-v','error','-of','json','-show_format','-show_streams',str(master)]))
v,a=media['streams']
assert (v['codec_name'],v['width'],v['height'],v['avg_frame_rate'],v['pix_fmt'])==('h264',1080,1920,'24/1','yuv420p')
assert a['codec_name']=='aac' and int(a['sample_rate'])==sr and a['channels']==2
assert abs(float(a['duration'])-duration)<.002 and abs(float(v['duration'])-duration)<.002
assert int(v['nb_frames'])==2147
assert master.read_bytes()[:64].find(b'moov')>=0
print('MP4 faststart • 1080 × 1920 •',v['nb_frames'],'images •',round(master.stat().st_size/1e6,2),'Mo')

cues=json.loads((base/'cinema'/'paroles.json').read_text())
blocks=srt.read_text().strip().split('\n\n')
assert len(cues)==len(blocks)==83
last=0
for i,(row,block) in enumerate(zip(cues,blocks),1):
    assert last<=row['start']<row['end']<=duration
    assert row['end']-row['start']>.50
    assert block.splitlines()[-1]==row['text'] and block.splitlines()[0]==str(i)
    last=row['end']
print(len(cues),'sous-titres • jusqu’à',last,'s')

# Match every phrase *after AAC encoding*. Decoder priming is compensated
# by the MP4 edit list. Allow up to 1 ms for platform-specific resampling.
s,y=wavfile.read(base/'voice.wav')
assert s==sr
voice=y.astype(np.float32)/32768
audio=np.frombuffer(ffmpeg('-vn','-f','f32le','-acodec','pcm_f32le'),dtype='<f4').reshape(-1,2)
assert len(audio)>=round(duration*sr)-128 and np.isfinite(audio).all()
assert abs(audio).max()<.995
mix=audio.mean(axis=1)
words=json.loads((base/'timings.js').read_text().split(' = ',1)[1].strip().rstrip(';'))['beats']
report=[]
for beat in words:
    i,j=[round(sr*beat[key]) for key in ('start','end')]
    x,y=mix[i:j],voice[i:j]
    lag=signal.correlate(x,y,method='fft').argmax()-len(y)+1
    r=np.corrcoef(x,y)[0,1]
    report.append((lag,r))
    assert abs(lag)<48 and r>.95,(beat['id'],lag,r)
assert abs(mix[43*sr:44*sr]).max()<.0001
print(len(words),'phrases • retard max',max(abs(lag) for lag,r in report),'échantillons • r min %.4f'%min(r for lag,r in report))

# Decoding with -xerror checks all packets. Luma, temporal differences and
# the first/last images make it possible to spot a dropped frame or black tail.
ys=np.frombuffer(ffmpeg('-an','-vf','scale=108:192:flags=area,format=gray','-f','rawvideo'),dtype=np.uint8).reshape(-1,192,108)
assert len(ys)==2147
assert ys.std(axis=(1,2)).min()>5
diff=np.abs(np.diff(ys.astype('int16'),axis=0)).mean(axis=(1,2))
assert (diff==0).sum()==0
print('Aucune image unie ou identique consécutive')
print('Écart moyen en luminance au raccord de boucle %.2f / 255'%abs(ys[0].astype(int)-ys[-1]).mean())
print('Passages les plus rapides (s)',(np.argsort(diff)[-6:]/24).round(2))
