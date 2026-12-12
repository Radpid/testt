#!/usr/bin/env python3
"""AKTE • 46 miniatures. python3 tools/score.py [--only 01 07 ...]
All samples, reflections and gestures are generated locally from the score.
"""
import argparse
import json
from pathlib import Path
import numpy as np
from scipy import signal
from scipy.io import wavfile

OUT = Path(__file__).resolve().parents[1] / 'out'
RATE = 48000
N = 5 * RATE
TAU = np.pi * 2

# Tonic (MIDI), interval colouring the room, orchestration at each visual beat.
# Each character is an instrument. The number after it transposes the stroke
# in semitones, + layers two materials, . leaves a beat in the air.
# k key, t escapement, w wood, d muted heel, c latch, h felt hammer
# p page, f fold, s silk, q graphite, v wheel, a air, r low resonant slide
# b blown bottle, u droplet, l strings, m mallet, g cut glass, z brass
PARTS = {
  1: (45, 7, 't12 t7 t0 r-7 d-5 v2 w-5 s h-12'),
  2: (51, 9, 'u0 b7 u12 c0 u-5+a a b2 h0'),
  3: (48, 3, 'v0 d-5 w0 c7 r0 p f7 f0 b7'),
  4: (53, 7, 'k0 p v-5 t0 t4 t7 t12 q p+z2 h0'),
  5: (50, 9, 'l12 s g16 s a f2 b7 u12 l7'),
  6: (47, 5, 'f2 p a c7 w2 k0 s p h0'),
  7: (46,10, 't0 m7 v0 t12 m10 t7 v5 t0'),
  8: (51, 4, 'k7 c12 f7 p l4 s p f0 h-5'),
  9: (48, 9, 'b0 l7 b12 b4 l9 q v7 q l2'),
 10: (45, 7, 'h0 s q b7 v0 p f0 h-5 s'),
 11: (48, 5, 's p m7 p s f7 f2 f0 h-5'),
 12: (50, 3, 'k7 c12 p k10 k7 f0 z3 d-5'),
 13: (52, 5, 's f2 q s v-5 w0 a'),
 14: (46, 9, 'l12 q s b7 a p h4 m9'),
 15: (45, 7, 'd-5 d0 d-5 d0 d-5 r-5 c0 w-5 h0'),
 16: (51, 3, 'c3 a z7 p k0 q r-5 w0 h-5'),
 17: (49,10, 'q s a s d0 k7 f0 c3'),
 18: (50, 4, 'w0 l4 l7 s k12 c7 s k4 m12'),
 19: (48, 5, 'v7 q q l12 q c0 w7 l5'),
 20: (44, 7, 'k0 h-5 s r-5 s b0 a'),
 21: (47, 7, 'd0 p m0 p m2 p m7 w-5 a'),
 22: (51, 4, 'k7 z12 v0 q f0 f4 f7 f12 f7 c0'),
 23: (48, 9, 'b0 s l7 h7 h9 h12 h14 h16 a b7'),
 24: (53, 5, 'k0 v0 t0 f5 t7 p s a l12'),
 25: (45, 5, 'r0 c7 z12 q a v0 k0 h7'),
 26: (50,10, 's l7 q l10 z12 q f0'),
 27: (49, 7, 'k0 v0 p p z7 z12 s g7'),
 28: (46, 7, 'b0 h-5 a h2 r0 s g7'),
 29: (51, 9, 'z12 v7 g7 v0 z4 d0 m4 m7 c4 l9'),
 30: (48, 3, 'v0 t7 k0 u0 t7 v3 t12 t15 c7 m3'),
 31: (44, 5, 's v0 w0 s h-5 r0 f0 a'),
 32: (48, 9, 'w0 t12 t7 c0 p q q'),
 33: (53, 4, 'v0 m7+z12 m4+z7 w0 m12 m9 w4 z7 d-5'),
 34: (50, 5, 'p v2 c0 f12 f7 f5 f2 f0 h-5'),
 35: (48,10, 'w0 l0 l7 l10 l12 f0+w-5 p'),
 36: (46, 9, 's l7 a p h2'),
 37: (47, 3, 'k0 k3 k7 g12 z7 z3 a c0'),
 38: (51, 4, 'g7 q+k0 q+k7 s f0 f4 f7 f12'),
 39: (45, 7, 'k0 t12 t7 t12 t7 v0 t0 d-5 d0 h0'),
 40: (53, 9, 'w0 t7 m4 m0 s l12 s t0 m7'),
 41: (50, 4, 'q q l7 p t0 t4 t7 s a'),
 42: (45, 5, 's g12 v0 c0 a l5 b0'),
 43: (47, 7, 'p w0 p w2 p w-5 f0 m7'),
 44: (48, 5, 'a h0 s . a .'),
 45: (50, 7, 'v0 d-5 r0 s t12 t7 v0 w0 m7'),
 46: (51, 5, 'w0 t7 w0 t7 p f0 v0 c12 h5'),
}

def curve(u):
    v = np.clip(u, 0, 1)
    return v*v*(3-2*v)

def rms(x):
    return float(np.mean(x*x)**.5) + 1e-10

class Miniature:
    def __init__(self, number, times):
        self.n = number
        self.times = times
        self.rng = np.random.default_rng(413907 + number*713)
        self.root, self.color, part = PARTS[number]
        self.beats = part.split()
        self.mix = np.zeros((N, 2))

    def put(self, at, x, level, pan=0):
        i = round(at * RATE)
        a, b = max(0, -i), min(len(x), N-i)
        if b <= a:
            return
        ang = (np.clip(pan, -.9, .9)+1)*np.pi/4
        self.mix[i+a:i+b] += x[a:b,None] * (np.array([np.cos(ang),np.sin(ang)])*level)

    def air(self, at, dur, level, pan, lo, hi, mode='wave', rate=1.):
        """Continuous friction under an articulated surface."""
        t = np.arange(round(dur*RATE))/RATE
        u = t/dur
        filt = signal.butter(2,[lo,hi],fs=RATE,btype='bandpass',output='sos')
        x = signal.sosfilt(filt, self.rng.normal(size=len(u)))
        x *= 1/rms(x)
        texture = np.interp(t, np.linspace(0,dur,int(4+dur*88)), self.rng.uniform(.36,1.08,int(4+dur*88)))
        env = np.sin(np.pi*u)**1.35
        if mode=='edge':
            env = curve(u*18)*np.exp(-5*u)
        if mode=='quill':
            pressure = np.sin(TAU*(u*2.7+.26*np.sin(u*11)+.04*np.sin(29*u)))
            env *= (.13+.87*pressure**2)
        if mode=='roll':
            env = curve(12*u)*curve((1-u)*7)*(.34+.66*np.sin(np.pi*rate*(t+t*u*.32))**6)
        if mode=='fold':
            env *= .22+2.6*np.exp(-1100*(u-.56)**2)+.55*np.exp(-310*(u-.35)**2)
        self.put(at, x*env*texture, level, pan)

    def note(self, at, token, gain=1., pan=0):
        if token=='.':
            return
        if '+' in token:
            for one in token.split('+'):
                self.note(at,one,gain*.78,pan)
            return
        typ = token[0]
        offset = int(token[1:] or 0)
        f = 440 * 2**((self.root+offset-69)/12)
        rate = self.rng.uniform(.94,1.06)
        gain *= self.rng.uniform(.88,1.08)
        def noise(dt,d,amp,l,h,mode='wave',mod=1.):
            self.air(at+dt,d*rate,amp*gain,pan,l*rate,h*rate,mode,mod)
        # Damp the upper modes before the body of the object.
        def modal(scale,d,amp,modes,attack=.003,bend=0,vel=.026):
            t = np.arange(round(RATE*d*rate))/RATE
            theta = TAU*f*scale*(t+bend*vel*(1-np.exp(-t/vel)))
            x = np.zeros_like(t)
            for i,(partial,strength) in enumerate(modes):
                x += np.sin(theta*partial)*strength*np.exp(-(5+1.55*i)*t/d)
            self.put(at,x*curve(t/attack)*curve((d*rate-t)/.016),amp*gain,pan)
        if typ in 'psfaq':
            if typ=='p':
                noise(-.113,.32,.27,390,2580,'fold')
                noise(-.025,.17,.12,2100,6150)
                noise(-.11,.29,.26,124,475)
            elif typ=='s':
                noise(-.135,.51,.19,220,1410)
                noise(-.035,.33,.083,1170,4220)
            elif typ=='f':
                noise(-.054,.129,.33,710,3360,'fold')
                noise(-.004,.14,.21,1620,5740,'edge')
                modal(1.13,.14,.21,[(1,1),(2.6,.38)],bend=.2)
            elif typ=='a':
                noise(-.29,.89,.16,115,540)
                noise(-.14,.63,.089,510,2600)
            else:
                noise(-.043,.493,.26,1510,4770,'quill')
                noise(-.031,.54,.19,440,1080,'quill')
                noise(-.029,.089,.147,1060,6220,'edge')
        elif typ in 'ktcw':
            if typ=='c':
                self.note(at-.039,'t7',.56*gain,-pan*.65)
                self.note(at+.054,'k2',.44*gain,pan)
            noise(-.002,.067,.37,825,4360,'edge')
            modal(dict(k=2.15,t=4.3,c=1.2,w=1.)[typ]*rate,
                  dict(k=.098,t=.061,c=.14,w=.245)[typ],
                  dict(k=.4,t=.26,c=.46,w=.51)[typ],
                  [(1,1),(1.78,.42),(3.38,.29),(4.71,.19)],bend=.088)
            if typ=='w':
                noise(-.009,.12,.25,160,770,'edge')
        elif typ=='d':
            noise(-.006,.17,.42,72,448,'edge')
            noise(.008,.139,.087,980,2800)
            modal(.82,.265,.53,[(1,1),(2.2,.19)],.008,.38)
        elif typ in 'vr':
            slow = typ=='r'
            d = .91 if slow else .49
            noise(-.1,d,.274,77,376,'roll',15 if slow else 24)
            noise(-.09,d,.096,600,1750,'roll',11 if slow else 17)
            modal(.78,d,.22,[(1,1),(1.99,.23),(3.01,.11)],.089,-.24,d*.5)
        elif typ=='u':
            modal(2.27,.28,.39,[(1,1),(2,.18)],.004,-.54,.038)
            noise(.008,.136,.105,450,2550)
        elif typ=='b':
            modal(1,1.19,.33,[(1,1),(2,.42),(3,.24)],.097,-.018,.06)
            noise(-.027,.61,.087,430,1850)
        elif typ=='l':
            modal(1,1.08,.38,[(1,1),(2.002,.54),(3.005,.34),(4.012,.21),(6.021,.18)],.013,.018)
            noise(-.012,.084,.085,890,3530,'edge')
        elif typ=='h':
            modal(1,1.37,.427,[(1,1),(2.001,.51),(3.013,.186),(4.02,.049)],.032,.006)
            noise(-.022,.161,.102,180,704)
        elif typ=='m':
            modal(1.08,.52,.45,[(1,1),(3.99,.3),(6.84,.087)],.005,.038)
            noise(-.002,.07,.224,395,1920,'edge')
        elif typ in 'gz':
            brass = typ=='z'
            modal(1.74 if brass else 1.31,.43 if brass else 1.28,.245,
                  [(1,1),(1.008,.37),(2.39 if brass else 2.003,.37),(3.44,.15)],.005 if brass else .023)
            if brass:
                noise(-.002,.075,.16,1430,5100,'edge')
        else:
            raise ValueError(token)

    def details(self):
        # Secondary actions between the key poses. The pan describes the
        # physical direction of the prop, not the position of the camera.
        def line(at, gap, notes, level=.31, start=-.35, end=.35):
            notes = notes.split()
            for j, symbol in enumerate(notes):
                u = j/max(1,len(notes)-1)
                self.note(at+gap*j,symbol,level*(1-.35*u),start+u*(end-start))
        n = self.n
        if n==1:
            self.air(.44,2.14,.097,0,85,290,'roll',10)
            line(2.17,.26,'k0 s',.49)
        elif n==2:
            line(1.33,.091,'u4 u9 u16',.33)
            line(2.25,.126,'u7 u0',.29,.3,0)
        elif n==3:
            line(.55,.088,'w0 w-5',.31,.48,-.5)
            line(3.21,.17,'s q k0',.31)
        elif n==4:
            line(1.92,.1,'k0 t4 t7 k2 t2 t7 k4 t4 t7 k7',.3)
            line(3.31,.085,'f0 f2 f4',.33)
        elif n==5:
            line(1.45,.165,'s s s',.5,.4,-.4)
            self.note(3.67,'g7',.43,.34)
        elif n==6:
            line(.77,.27,'f7 s p',.43)
            line(2.7,.1,'t0 c7',.31)
        elif n==7:
            for j in range(13):
                self.note(.31+j*.44-.008*j*j,'t7' if j%2 else 't0',.33,.45*np.sin(j*1.1))
        elif n==8:
            line(1.03,.22,'s p s p s p s',.41,.4,-.5)
        elif n==9:
            line(.39,.28,'l0 l4 l7 l9 l12',.27)
            line(2.68,.125,'q s q',.3)
        elif n==10:
            line(.66,.38,'s q s q',.32)
            self.note(3.61,'p',.51,.3)
        elif n==11:
            line(2.64,.116,'f7 f7 f7 f5 f5 f5 f5 f5 f2 f2 f2 f0 f0 f0 f0 f0',.22,.42,-.22)
        elif n==12:
            line(1.72,.26,'f12 f10 f7',.43,.36,-.3)
            self.note(3.57,'t7',.45)
        elif n==13:
            line(.86,.119,'q t7 q t2 q t7 q',.21)
            line(2.43,.15,'s s',.4)
        elif n==14:
            line(.34,.69,'h0 h4 h7',.42,.27,-.28)
            line(3.19,.47,'l4 l9',.43)
        elif n==15:
            line(.225,.54,'w0 w7 w0 w7 w0',.23,-.24,.25)
            self.note(3.2,'c7',.33,-.43)
        elif n==16:
            line(1.17,.069,'t3 t7 t12 t15',.29)
            self.note(3.48,'p',.39)
        elif n==17:
            line(.96,.192,'s s a s',.43)
            self.note(3.54,'k0',.37,-.29)
        elif n==18:
            line(.31,.345,'m0 l4 l7 m7 l11 l14 m5 l9 l12 m0 l4 l7',.31,-.42,.46)
        elif n==19:
            line(.31,.094,'t7 t5 t0',.25)
            line(2.36,.196,'s q q s',.32)
        elif n==20:
            self.air(1.12,2.96,.104,0,87,321)
        elif n==21:
            line(.85,.89,'l0 l2 l7',.57)
        elif n==22:
            line(1.95,.297,'k0 k4 k7 k12 k7 k4',.36)
            self.air(1.7,2.16,.077,.14,150,620,'roll',22)
        elif n==23:
            line(.82,.31,'h0 h4 h7',.4,.4,-.34)
            self.air(2.62,1.71,.053,.17,345,1260)
        elif n==24:
            self.air(.57,2.09,.092,0,170,690,'roll',32)
            line(2.54,.21,'f0 p s p s',.3,.28,-.48)
        elif n==25:
            line(.96,.082,'k7 t12 t17',.39)
            line(2.72,.125,'q s q',.26)
        elif n==26:
            line(.57,.158,'t7 q t10 q t7 q t2 q',.25)
            line(3.08,.175,'l12 l10 l7',.31,.33,-.28)
        elif n==27:
            line(2.44,.2,'g12 z12 t7',.33,.44,-.41)
            self.note(3.86,'p',.37)
        elif n==28:
            line(.74,.889,'h0 h7 h12 h14',.31)
        elif n==29:
            self.air(.28,2.48,.083,.05,480,1340,'roll',13)
            line(1.64,.22,'z4 z7 z9 z12',.24)
        elif n==30:
            line(.42,.34,'t0 t7 t0 t7 t0 t7 t0 t7 t0 t7 t0',.32)
            line(3.46,.079,'k7 k12 k15',.4)
        elif n==31:
            self.air(.3,1.39,.08,-.24,93,522,'roll',7)
            line(3.09,.28,'q f0',.38)
        elif n==32:
            line(.2,.108,'t0 t2 t4 t7 t9 t12 t9 t7 t4 t2 t0 t2 t4 t7 t9',.23)
            line(3.05,.68,'q q',.6)
            self.note(1.94,'w-5',.42)
        elif n==33:
            for i,(at,side) in enumerate([(0.68,.44),(1.44,-.42),(2.18,.43),(2.57,-.23),(3.57,0)]):
                line(at+.04,.066,'t7 t12 z12',.37,side,side*.6)
            self.air(3.86,.68,.13,0,143,471,'roll',17)
        elif n==34:
            line(2.07,.182,'p p p p p p p p',.52)
        elif n==35:
            for i,side in enumerate([-.46,.46,.39,-.39]):
                line(.45+i*.81,.095,'q t7',.41,side,side*.63)
            line(3.59,.08,'p f0 p',.57)
        elif n==36:
            self.air(.13,4.41,.055,.23,202,837)
            line(1.93,.48,'s s',.39,-.4,.08)
        elif n==37:
            line(.15,.458,'w0 w3 w7',.36)
            self.note(3.61,'v3',.43)
        elif n==38:
            line(2.36,.13,'t0 t4 t7 t12 t7 t4 t0 t4 t7 t12 t7 t4',.29)
            self.note(3.72,'s',.43)
        elif n==39:
            line(.44,.237,'t0 t7 '*6,.27)
            line(3.66,.25,'d-5 d0 d-5',.38,.49,0)
        elif n==40:
            line(1.46,.358,'b12 b9',.5,.19,-.17)
            line(2.52,.68,'t7 t0 t7',.28)
        elif n==41:
            line(1.33,.154,'s f0 s f4 s f7 s',.43)
        elif n==42:
            self.air(.33,3.83,.07,-.2,120,418)
            line(2.47,.128,'t7 t12 t17',.2)
        elif n==43:
            line(.86,.95,'k0 k2 k-5',.5)
            self.note(3.49,'p',.48)
        elif n==44:
            self.air(.13,4.54,.052,-.32,118,749)
            self.air(2.47,1.96,.04,.45,477,1521)
        elif n==45:
            self.air(.04,3.45,.126,-.17,84,334,'roll',14)
            line(2.52,.325,'t0 t7 t0 t7 t0 t7',.38)
        elif n==46:
            for i in range(13):
                line(.23+i*.44-i*i*.008,.088,'w0 t7',.36,-.34+.05*i,.05*i-.3)
            self.air(.16,4.26,.084,-.18,102,360,'roll',8)

    def render(self):
        # A soft sustained wooden resonance holds the silent spaces.
        t=np.arange(N)/RATE
        for i,interval in enumerate([-5,0,self.color,12]):
            freq = 440*2**((self.root+interval-69)/12)
            drift = self.rng.uniform(.09,.26)
            phase=TAU*freq*t+.34*np.sin(TAU*drift*t+i*.91)
            chord=np.sin(phase)+.28*np.sin(phase*2.001)+.095*np.sin(phase*3)
            start = [1.32,-.24,.69,2.1][i]
            env=curve((t-start)/1.07)*curve((5-t)/(1+i*.36))
            self.put(0,chord*env,[.018,.034,.019,.012][i],[-.21,.04,.32,-.42][i])
        for j,at in enumerate(self.times):
            pos = round(j*(len(self.beats)-1)/max(1,len(self.times)-1))
            pan=.36*np.sin(j*2.22+self.n*1.17)
            if self.n==33 and len(self.times)==9:
                pan=[.33,.5,-.51,-.39,.42,-.22,.35,0,0][j]
            self.note(at,self.beats[pos],1,pan)
        self.details()
        # Early paper-room reflections plus a short diffuse stereo decay.
        send = self.mix.mean(axis=1)
        for i in range(2):
            u=t[:27000]
            impulse=self.rng.normal(size=len(u))*np.exp(-u*11)*curve((u-.027)/.011)
            impulse=signal.sosfilt(signal.butter(2,4400,fs=RATE,output='sos'),impulse)
            impulse *= .104/np.sqrt(np.sum(impulse**2))
            for ms,weight in [(17, .087),(36,-.056),(71,.054),(103,.037)]:
                impulse[int((ms+3.1*i)*48)] += weight
            self.mix[:,i] += signal.fftconvolve(send,impulse)[:N]
        filt=signal.butter(2,[47,8800],btype='bandpass',fs=RATE,output='sos')
        out=signal.sosfilt(filt,self.mix,axis=0)
        out *= (curve(t/.043)*curve((5-t)/.289))[:,None]
        # K-style low rolloff for matching perceived level. Preserve quieter
        # bedside scenes, round peaks and leave room for a possible voice.
        weighted=signal.sosfilt(signal.butter(2,90,btype='high',fs=RATE,output='sos'),out,axis=0)
        soft = self.n in (2,13,20,23,28,31,36,42,44)
        target=.031 if self.n in (36,44) else .046 if soft else .061
        out *= min(2.4,target/rms(weighted),1.25/np.max(np.abs(out)))
        out = .795*np.tanh(out/.795)
        return np.rint(out*32767).astype('<i2')

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--only', type=int, nargs='+')
    parser.add_argument('--cues',type=Path,default=OUT/'cues.json')
    parser.add_argument('--dest',type=Path,default=OUT/'sons')
    args=parser.parse_args()
    args.dest.mkdir(exist_ok=True,parents=True)
    data = json.loads(args.cues.read_text(encoding='utf-8'))
    for film in data:
        n=int(film['n'])
        if args.only and n not in args.only:
            continue
        times=film['cues']
        if not times or any(not 0<=at<5 for at in times):
            raise ValueError(f'Invalid cue times for {n}: {times}')
        samples=Miniature(n,times).render()
        filename=args.dest/f'{n:02}.wav'
        wavfile.write(filename,RATE,samples)
        print(f'{filename.name}  RMS {20*np.log10(rms(samples/32768)):5.1f} dBFS',flush=True)

if __name__ == '__main__':
    main()
