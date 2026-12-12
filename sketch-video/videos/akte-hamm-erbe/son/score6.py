"""AKTE 10 · « La parcelle » · musique originale, bruitages et mix du montage 6.

python son/score6.py             # instrumental complet
python son/score6.py --voice    # ajouter voice.wav (Audio12 déjà monté)
Dépendances : Python 3, numpy, scipy, ffmpeg. Les prises de notes isolées
VSCO 2 Community Edition (Sam Gossner, Simon Dalzell, Elan Hickler) sont
chargées en RAM depuis la révision indiquée. CC0 1.0, licence et crédits :
https://github.com/sgossner/VSCO-2-CE/tree/440300901dfe9275fd84e0b7763af1f8443ae62e
"""
import argparse
import io
import json
import subprocess
import warnings
from concurrent.futures import ThreadPoolExecutor
from functools import lru_cache
from pathlib import Path
from urllib.parse import quote
from urllib.request import urlopen

import numpy as np
from scipy import signal
from scipy.io import wavfile

EP = Path(__file__).resolve().parents[1]
SR = 48000
LENGTH = 89.436
N = round(SR*LENGTH)
rng = np.random.default_rng(10324)
URL = 'https://raw.githubusercontent.com/sgossner/VSCO-2-CE/440300901dfe9275fd84e0b7763af1f8443ae62e/'
beats = {b['id']: b for b in json.loads((EP/'timings.js').read_text().split(' = ',1)[1].strip().rstrip(';'))['beats']}
music = np.zeros((N,2),np.float32)
fx = np.zeros_like(music)


def t(id, word=1):
    """Numéro de mot indexé à 1. Zéro renvoie la fin de la phrase."""
    b = beats['b'+str(id)]
    return b['words'][word-1][0] if word else b['end']


def filt(x, hz, mode='lowpass'):
    return signal.sosfilt(signal.butter(2,hz,mode,fs=SR,output='sos'),x,axis=0).astype(np.float32)


def unit(x):
    return x / max(np.abs(x).max(),1e-8)


def time(d):
    return np.arange(round(d*SR))/SR


def fade(x, attack, release):
    for y, seconds in [(x, attack),(x[::-1], release)]:
        n = min(len(y),round(seconds*SR))
        y[:n] *= np.sin(np.linspace(0,np.pi/2,n))**2
    return x


def put(track, at, x, gain, pan=0):
    pos = round(at*SR)
    start, end = max(0,pos), min(pos+len(x),N)
    balance = np.sqrt([1-pan,1+pan])
    track[start:end] += gain*x[start-pos:end-pos,None]*balance


# La convention d’octave de VSCO varie selon les banques.
samples = {
    'p': ('Keys/Upright Nr1/UR1_{}_pp_RR1', {43:'G2',48:'C3',55:'G3',60:'C4',67:'G4',72:'C5',79:'G5'}),
    'b': ('Strings/Solo Contrabass/Pizz/BKCtbss_Pizz_{}_v3_rr1',{31:'G0',34:'A#0',36:'C1',40:'E1'}),
    'z': ('Strings/Cello Section/pizzT/pizzT_{}_v2_RR1',{43:'G1',47:'B1',50:'D2',57:'A2',60:'C3',64:'E3'}),
    'c': ('Strings/Cello Section/susvib/susvib_{}_v1_1',{43:'G1',50:'D2',57:'A2',60:'C3',64:'E3'}),
    'd': ('VSCO 1 Percussion/drums/bass/bdrum_{}_1',{36:'muted_ff',48:'fff'}),
    's': ('VSCO 1 Percussion/drums/snare/drum1/snare1_{}',{48:'mp_1',60:'click2'}),
    'h': ("VSCO 1 Percussion/varWood/Camo's Shaker/shake{}",{60:'2',61:'4',62:'6'}),
}


def load(key):
    k,n = key
    path, bank = samples[k]
    url = URL+quote(path.format(bank[n]))+'.wav'
    for attempt in range(3):
        try:
            with urlopen(url, timeout=15) as f:
                rate,x = wavfile.read(io.BytesIO(f.read()))
            break
        except (OSError,ValueError):
            if attempt == 2:
                raise
    x = x.astype(np.float32)
    if x.ndim > 1:
        x = x.mean(axis=1)
    x = unit(x)
    onset = max(0,np.flatnonzero(abs(x)>.05)[0]-int(rate*.008))
    return key,(rate,x[onset:])


@lru_cache(None)
def pitch(k,n):
    root = min(samples[k][1],key=lambda v:abs(n-v))
    sr,x = bank[k,root]
    speed = sr/SR*2**((n-root)/12)
    y = np.interp(np.arange(0,len(x),speed),np.arange(len(x)),x).astype(np.float32)
    cutoff = {'p':3500, 'c':4100, 'z':4300, 'b':2100,'s':6500,'h':11500,'d':4000}[k]
    return unit(filt(filt(y,34,'highpass'),cutoff))


def note(at,k,n,g,d=2.2,pan=0):
    x = pitch(k,n)[:round(d*SR)].copy()
    attack = .145 if k=='c' else .0012
    rel = {'p':.33,'z':.12,'c':.38,'b':.17}.get(k,.04)
    put(music,at,fade(x,attack,rel),g,pan)


def piano(at,notes,g,d):
    for j,n in enumerate(notes):
        note(at+.023*j,'p',n,g*(1-.09*j),d,np.clip((n-60)*.015,-.4,.4))


def bow(at,notes,g,d):
    for j,n in enumerate(notes):
        note(at+.04*j,'c',n,g/(1+.24*j),d,(-.29,.34,.12)[j])


def drum(at,amount,accent=False):
    note(at,'d',48 if accent else 36,amount,.95 if accent else .32)
    # Renfort du corps de la grosse caisse, évite de perdre le rythme en mono.
    u = time(.34)
    y = np.sin(2*np.pi*(56*u+.95*(1-np.exp(-65*u))))
    put(music,at,fade(np.tanh(1.7*y)*np.exp(-13*u),.004,.065),amount*.62)


def bar(start,end,bass,voicing,melody,weight,style):
    """Mesure élastique à 4 temps. Le rubato suit les coupes, pas un métronome."""
    beat = (end-start)/4
    def pos(q):
        return start+beat*q
    note(start,'b',bass,.39*weight,1.58)
    piano(start+.012,voicing,.18*weight,beat*4.4)
    if style in ('trail','cut','hook','end'):
        drum(start,.53*weight,style=='hook')
        if style != 'end':
            drum(pos(2.57),.35*weight)
            note(pos(2)+.019,'s',44,.26*weight,.26,.08)
            note(pos(2)+.026,'s',60,.18*weight,.11,-.26)
        for i in range(7 if style=='end' else 8):
            hit = pos(i*.5 + (.055 if i%2 else 0))+rng.uniform(-.015,.009)
            note(hit,'h',60+i%3,.076*weight*(.67 if i%2==0 else 1),.16,(-1)**i*.31)
    if style in ('trail','cut','hook'):
        for i,q in enumerate([.55,1.5,2,3.54]):
            note(pos(q)+rng.uniform(-.01,.012),'z',voicing[i%len(voicing)],(.135 if i%2 else .21)*weight,.56,(-1)**i*.25)
        note(pos(1.54),'b',bass+7,.20*weight,.45)
        if style == 'cut':
            drum(pos(1.75),.19*weight)
            for i in range(3):
                note(pos(3.24+i*.23),'s',59-i,.08*weight*(1+i*.36),.12,-.32+i*.25)
    for i,(q,n) in enumerate(melody):
        note(pos(q),'p',n,(.31 if i==0 else .24)*weight,min(1.9,end-pos(q)+.3),.12)


def compose():
    # Signature de trois notes, puis la réponse à la dominante.
    motif = [(0,74),(.78,73),(1.54,74),(3,69)]
    dm = [50,57,65]
    bb = [53,58,62]
    a7 = [49,55,64]
    gm = [50,55,58]
    f = [48,57,64]
    c = [48,55,64]
    bar(0,t(1,7),38,dm,motif,1.06,'hook')
    bar(t(1,7),t(3),34,bb,[(0,77),(.75,76),(1.5,74),(2.57,69)],1.02,'trail')
    bow(2.55,[50,57],.108,2.77)

    # La ferme. On enlève la batterie, le violoncelle reprend la mélodie.
    bar(t(3),t(4),38,dm,[(.5,69),(2.57,65),(3,64)],.93,'field')
    bow(5.85,[57,65],.125,3.63)
    bar(t(4),t(5),31,gm,[(.54,65),(1.5,62),(3,69)],.96,'field')
    bow(9.2,[58,50],.132,2.3)
    bow(11.25,[55,50],.136,2.5)
    bar(t(5),t(5,10),34,bb,[(.54,69),(1,74),(2.57,72)],.94,'field')
    bow(13.45,[53,62],.15,3.93)
    bar(t(5,10),t(6),41,f,[(.5,69),(1.5,67),(2.54,64)],.95,'field')
    bow(17.2,[57,60],.13,3.86)
    for a,n in [(7.558,50),(10.394,55),(12.734,57),(15.554,65),(18.281,60),(19.062,57)]:
        note(a,'z',n,.245,.74,-.23)

    # Le pacte. Pulsation courte et boisés en contretemps.
    bar(t(6),23.17,38,dm,[(0,74),(1.5,69)],.9,'trail')
    bar(23.17,t('7a'),36,c,[(.56,67),(2.54,64)],.87,'trail')
    bar(t('7a'),27.2,34,bb,[(0,65),(1.5,69),(3,74)],.89,'trail')
    bar(27.2,t('7a',14),33,a7,[(0,76),(2.55,73)],.9,'cut')
    drum(t('7a',14),.56,True)
    piano(t('7a',14),[50,57,65,74],.27,1.5)
    bar(t(8),t(7),38,dm,[(.5,69),(1.57,72),(3,69)],.89,'field')
    bow(30.42,[50,57],.127,3.25)
    bar(t(7),t(7,6),34,bb,[(1.5,65)],.85,'trail')
    bar(t(7,6),t(9),33,a7,[(0,67),(2.54,64)],.85,'trail')
    bow(t(9)-.2,[50,57],.15,4.32)
    piano(t(9),dm,.205,3.85)
    note(t(9,5),'p',74,.24,2.8,.1)

    # Les dettes, deux juridictions puis renversement du BGH.
    drum(t(12),.59,True)
    piano(t(12),[45,52,55,61],.24,1.05)
    for i in range(3):
        note(t(12)+.51+.132*i,'z',49+i,.2,.3,.2)
    bar(t(12,4),t(13),38,dm,motif,.98,'cut')
    bar(t(13),49.8,38,dm,[(0,69),(2.54,65)],.94,'trail')
    bar(49.8,52.0,34,bb,[(.5,65),(1.5,64),(3,62)],.89,'trail')
    bar(52.0,t(14),33,a7,[(.56,64),(1.5,67),(2.5,73)],.95,'cut')
    bar(t(14),56.51,38,dm,[(0,74),(2.55,69)],.92,'trail')
    bar(56.51,t(15),31,gm,[(0,70),(1.5,69),(3,67)],.93,'cut')
    bow(56.4,[55,62],.12,2.35)
    piano(t(15),[45,52,55,61,73],.21,1.14)
    note(t(15,2),'z',61,.27,.39)
    bar(t(15,3),t(16),34,bb,[(0,74),(1.54,69),(3,65)],1,'hook')
    bow(t(15,3),[53,62],.134,2.64)
    bar(t(16),64.69,41,f,[(1,69),(2.57,72)],.85,'field')
    bow(t(16)-.13,[57,64],.14,2.48)
    bar(64.69,t(17),36,c,[(0,76),(2.54,72)],.88,'field')
    bow(64.64,[55,60],.154,2.37)
    bar(t(17),69.17,38,dm,motif,.94,'trail')
    bar(69.17,t(18),34,bb,[(.54,77),(1.54,74),(2.5,69)],.9,'trail')
    piano(t(18),[45,52,59],.22,1.35)

    # La règle et le risque, cadence suspendue de la question.
    bar(t(19),74.5,31,gm,[(0,67),(2,65)],.93,'trail')
    bar(74.5,t(20),33,a7,[(0,64),(1.5,67),(3,73)],.94,'cut')
    bar(t(20),t(20,12),38,dm,[(0,74),(.8,73),(1.55,74),(3,77)],.92,'trail')
    bar(t(20,12),t(20,20),34,bb,[(0,76),(1.5,74),(2.54,69)],.98,'cut')
    piano(t(20,20),[45,52,55,61],.22,.93)
    bar(t(21),84.88,31,gm,[(0,70),(2.54,69)],.88,'trail')
    bar(84.88,87.16,34,bb,[(.54,65),(1.5,69),(3,74)],.93,'trail')
    bar(87.16,LENGTH,33,a7,[(0,76),(1.5,73)],.91,'end')
    bow(87.08,[57,61],.12,2.28)


def grain(d, lo, hi):
    return unit(filt(rng.standard_normal(round(d*SR)),[lo,hi],'bandpass'))


def knock(at,freq,gain,pan=0,ring=.03):
    """Résonances d'un objet creux et petit impact de surface."""
    u = time(7*ring)
    x = grain(7*ring,420,7100)*np.exp(-u/.003)
    for i,ratio in enumerate((1,1.58,2.7,4.87)):
        hz = freq*ratio*rng.uniform(.98,1.02)
        x += np.sin(2*np.pi*hz*u)*np.exp(-u*(1+i*.7)/ring)/(1+.3*i)
    put(fx,at,fade(unit(x),.0004,.003),gain,pan)


def paper(at,d,amp,direction=1):
    """Balayage de feuille, pli sec et micro-frottements répartis en stéréo."""
    u = time(d)
    texture = grain(d,320,5200)
    curve = np.sin(np.pi*u/d)**1.5
    cracks = np.zeros_like(u)
    for k in rng.uniform(.03,.94,round(75*d)):
        cracks += rng.random()*np.exp(-np.abs(u-d*k)/rng.uniform(.0006,.009))
    x = unit((grain(d,120,750)+texture*(.33+cracks))*curve)
    for side in (-1,1):
        put(fx,at,x*(1+side*(u/d*2-1))*.6,amp,side*direction*.68)
    for dt,f in [(.21,537),(.29,921),(.82,280)]:
        knock(at+d*dt,f,amp*.41,direction*(dt-.5),.008)


def pen(at,pan,d=.17,g=.18):
    u = time(d)
    x = grain(d,1900,6800)+grain(d,850,1420)*.66
    put(fx,at,fade(unit(x)*(.72+.28*np.cos(u*87)),.02,.024),g,pan)


def stamp(at,gain,pan=0):
    knock(at,154,gain,pan,.052)
    knock(at+.005,389,.68*gain,pan,.019)
    knock(at+.036,821,.26*gain,pan,.014)
    put(fx,at,fade(grain(.09,460,3800),.002,.087),gain*.75,pan)


def foley():
    paper(.008,.44,.27)
    paper(t(1,5)-.08,.54,.32)
    stamp(t(1,7),.57)
    for i in range(4):
        knock(t(1,11)+.104*i,410+79*i,.27,-.4+.25*i)
    for i in range(3):
        at=t(3,2)+i*.45
        knock(at,137,.22,-.3+.1*i)
        put(fx,at,fade(grain(.18,430,4800),.01,.14),.12,-.33)
    stamp(t(4,5),.38,.22)
    pen(t(4,10),.3)
    pen(t(4,11)+.08,.3)
    knock(t(5,7),615,.25,.25,.013)
    knock(t(5,7)+.095,478,.2,.25,.016)
    knock(t(5,8),1444,.22,0,.081)
    knock(t(5,8)+.066,1810,.12,.08,.105)
    stamp(t(5,13),.35,.2)
    knock(t(6,5),1780,.11,.28,.044)
    paper(t('7a',11)-.08,.6,.25)
    stamp(t('7a',14),.45)
    for a in [t(8,4),t(8,4)+.19]:
        knock(a,291,.42,-.33,.038)
    knock(t(8,6),587,.28,.3,.012)
    knock(t(8,6)+.07,328,.22,.3,.029)
    for i,dt in enumerate((0,.17,.28,.42,.69)):
        pen(t(7,6)+dt,-.31+.12*i,.124+.024*(i%3),.19)
    stamp(t(7,8),.54,.18)
    stamp(t(9,2),.26)
    for i,at in enumerate([t(11)+v for v in (.07,.57,1.07,1.57,2.11)]+[t(11,0)+.42]):
        knock(at,1180 if i%2==0 else 822,.28,.25,.006)
        knock(at+.006,415,.21,.23,.004)

    paper(t(12),.41,.34)
    stamp(t(12,4),.48)
    drum(t(12,7),.58,True)
    for i in range(4):
        paper(t(12,7)+i*.095,.21+i*.057,.34-i*.034,(-1)**i)
    stamp(t(13,13),.33)
    stamp(t(14,3),.46)
    stamp(t(14,6),.54,-.22)
    stamp(t(14,6)+.42,.45,.22)
    pen(t(14,10),.12,.28)
    paper(t(15,3)-.11,.29,.34,-1)
    stamp(t(15,3),.49)
    stamp(t(17,5),.64)
    drum(t(17,5),.46,True)
    pen(t(18,3),0,.19,.2)
    pen(t(19,2),0,.28,.19)
    for i in range(3):
        stamp(t(20,12)+i*.142,.43-i*.062,-.25+i*.23)
    paper(t(20,20)-.14,.42,.37,-1)
    for j in (4,5,7):
        knock(t(21,j),445+47*j,.21,.17*j-.94,.016)
    pen(t(21,16),-.04,.25)
    for i,id in enumerate((3,4,5,6,'7a',8,7,9,13,14,15,16,17,19,20,21)):
        paper(t(id)-.135,.35,.155 if id in (4,8,9,16) else .25,(-1)**i)
    paper(88.96,.473,.29,-1)


def room(x):
    """Réflexions précoces, queue de réverbération amortie, retour stéréo."""
    mono = x.mean(axis=1)
    for side in range(2):
        u = time(1.63)
        impulse = filt(rng.standard_normal(len(u)),4100)*np.exp(-u*4.5)
        impulse = fade(impulse,.06,.12)
        impulse *= .13/np.sqrt(np.sum(impulse**2))
        for dt,gain in ((.018,.126),(.037,.095),(.055,.078)):
            impulse[round(SR*(dt+rng.uniform(-.003,.003)))] = gain
        x[:,side] += signal.oaconvolve(mono,impulse.astype(np.float32))[:N]


def audio_cmd(args,data=None):
    cmd = ['ffmpeg','-nostdin','-v','error']+args
    return subprocess.run(cmd,input=data,stdout=subprocess.PIPE,check=True).stdout


def master(voice=None):
    room(music)
    room(fx)
    start, stop = round(t(11,0)*SR),round((t(12)-.05)*SR)
    cut = start+round(.45*SR)
    for y in music.T:
        fade(y[:start],.002,.83)
    music[start:stop] = 0
    mix = filt(music+fx,38,'highpass')
    # Saturation douce du bus, puis ajout éventuel d’Audio12 au centre.
    mix = np.tanh(mix*1.65)*.75
    if voice:
        data = audio_cmd(['-i',str(voice),'-ac','1','-ar',str(SR),'-f','f32le','-'])
        v = np.frombuffer(data,dtype=np.float32)
        if abs(len(v)/SR-89.211)>.1:
            raise ValueError('Durée de voice.wav incompatible avec le montage Audio12')
        # Entre deux phrases, interpoler les gains pour éviter les sauts de niveau.
        # Réserver 11,7 dB à la voix pour chacune des 20 phrases.
        points = []
        gains = []
        for b in beats.values():
            i,j = [round(SR*b[key]) for key in ('start','end')]
            ratio = np.sqrt(np.mean(v[i:j]**2)/max(np.mean(mix[i:j]**2),1e-8))
            points.extend((i,j))
            gains.extend([min(.35,ratio*.26)]*2)
        mix *= np.interp(np.arange(N),points,gains)[:,None]
        mix[:len(v)] += v[:,None]
    mix[cut:stop]=0
    for y in mix.T:
        fade(y,.002,.025)
    fmt = ['-ar',str(SR),'-ac','2','-f','f32le']
    raw = audio_cmd(fmt+['-i','-','-af','loudnorm=I=-14:TP=-1.6:LRA=8']+fmt+['-'],mix.tobytes())
    result = np.frombuffer(raw,np.float32).reshape(-1,2)[:N].copy()
    assert len(result)==N
    result[cut:stop] = 0
    out = EP/'out'/'score6.wav'
    out.parent.mkdir(exist_ok=True)
    wavfile.write(out,SR,np.rint(result.clip(-1,1)*32767).astype('<i2'))
    print(out, '·',len(result)/SR,'s · arrêt',cut/SR,stop/SR,'· pic',np.abs(result).max())


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--voice',action='store_true',help='Ajouter la prise de voix montée voice.wav')
    args = parser.parse_args()
    warnings.simplefilter('ignore', wavfile.WavFileWarning)
    with ThreadPoolExecutor(5) as pool:
        bank = dict(pool.map(load,[(k,n) for k,v in samples.items() for n in v[1]]))
    compose()
    foley()
    master(EP/'voice.wav' if args.voice else None)
