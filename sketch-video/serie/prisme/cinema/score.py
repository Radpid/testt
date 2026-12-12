#!/usr/bin/env python3
"""AKTE / Le doute. Original 15-second score for felt piano, strings and objects."""
from pathlib import Path
import numpy as np
from scipy import signal
from scipy.io import wavfile

OUT = Path(__file__).resolve().parents[1]/'out'/'cinema'
SR = 48000
T = np.arange(15*SR)/SR
TAU = np.pi*2
rng = np.random.default_rng(202502)
music = np.zeros((len(T),2))
room = np.zeros_like(music)
near = np.zeros_like(music)


def ramp(v):
    x = np.clip(v,0,1)
    return x*x*(3-2*x)


def env(t, start, end, attack, release):
    return ramp((t-start)/attack)*ramp((end-t)/release)


def spread(track, at, x, pan):
    i = round(at*SR)
    dest = track[i:i+x.size]
    angle = (1+pan)*np.pi/4
    dest[:,0] += (x*np.cos(angle))[:len(dest)]
    dest[:,1] += (x*np.sin(angle))[:len(dest)]


def breath(t, lo, hi):
    band = signal.butter(2,[lo,hi],fs=SR,output='sos',btype='bandpass')
    x = signal.sosfilt(band,rng.normal(size=len(t)))
    return x/x.std()


def drift(t, rate):
    count = int(rate*t[-1])+3
    return np.interp(t,np.linspace(0,t[-1],count),rng.uniform(-1,1,count))


def brush(at,dur,lo,hi,level,pan,move=0,rough=58,bus=near):
    t = T[:round(dur*SR)]
    surface = breath(t,lo,hi)*(1+.49*drift(t,rough))
    spread(bus,at,level*surface*np.sin(np.pi*t/dur)**1.57,pan+move*ramp(t/dur))


def knock(at,freq,dur,amp,pan,ratios=(1,1.68,3.43),bus=near):
    t = T[:round(dur*SR)]
    theta = TAU*freq*(t+.0047*(1-np.exp(-43*t)))
    x = sum(.48**j*np.sin(r*theta)*np.exp(-(5+1.23*j)*t/dur)
            for j,r in enumerate(ratios))
    spread(bus,at,amp*x*env(t,0,dur,.003,.01),pan)
    brush(at-.006,.048,freq*2,min(freq*11,7200),amp*.21,pan,rough=178,bus=bus)


def hz(midi):
    return 440*2**((midi-69)/12)


def felt(at,midi,level,seconds,pan):
    """Three strings on one slightly inharmonic bridge, with a damped hammer."""
    t = T[:round(seconds*SR)]
    freq = hz(midi)
    for i, beating in enumerate((-.31,.11,.73)):
        theta = TAU*(freq+beating)*(t+.00016*(1-np.exp(-28*t)))
        theta += .016*np.sin(TAU*2.35*t)
        x = np.zeros_like(t)
        for j,weight in enumerate((1,.53,.27,.15,.111,.063,.029,.017),1):
            partial = j*np.sqrt(1+.00033*j*j)
            x += weight*np.sin(theta*partial)*np.exp(-t*(2.15+.38*j**1.4)/seconds)
        spread(music,at+i*.00047,x*level*(.48 if i==1 else .27)*env(t,0,seconds,.012,.22),pan+(i-1)*.19)
    brush(at-.018,.105,160,657,level*.093,pan,rough=132,bus=music)
    knock(at,112,.147,level*.099,pan,bus=music)


def bow(at,midi,level,seconds,pan):
    """Independent intonation, rosin noise and bow pressure for each desk."""
    t = T[:round(seconds*SR)]
    freq = hz(midi)
    bow_speed = .08*drift(t,7)+.035*drift(t,32)
    for strand in range(2):
        fluct = .00135*drift(t,3.74)+.001*drift(t,9)
        vibrato = .0032*np.sin(TAU*rng.uniform(4.2,5.6)*t)*ramp(t/.74)
        phase = np.cumsum(1+fluct+vibrato+strand*.0028)*TAU*freq/SR
        x = np.zeros_like(t)
        for i in range(1,13):
            weight = (1+.31*np.sin(i*1.72)) / i**1.33
            x += np.sin(phase*i+.33*i**2)*weight
        x += .076*breath(t,310,1600)
        x *= (.965+bow_speed)*np.sin(np.pi*t/seconds)**1.47
        spread(music,at+.013*strand,level*.58*x,pan+.22*(strand-.5))


def reverb(track,decay,mass,cutoff):
    mono = track.mean(axis=1)
    for ch in range(2):
        t = T[:round(decay*SR)]
        ir = breath(t,133,cutoff)*np.exp(-t*6.4/decay)*ramp((t-.023)/.034)
        ir *= mass/np.sqrt(np.sum(ir*ir))
        for d,g in [(.016,.11),(.035,.081),(.059,-.079),(.094,.046)]:
            ir[round(SR*(d+.0033*ch))] += g
        track[:,ch] += signal.fftconvolve(mono,ir)[:len(T)]


# The searching figure D–F–E–A returns a fifth below with the doctor's
# glance. The final statement stays suspended over a low open fifth.
for note in [
    (.34,62,.077,2.1,-.15),(1.095,65,.066,2.18,.06),
    (1.47,64,.074,2.47,.15),(2.82,57,.066,2.36,-.19),
    (4.59,55,.071,2.35,-.19),(5.345,58,.052,2.16,-.02),
    (5.72,57,.065,2.57,.14),(7.057,50,.082,2.39,-.23),
    (8.85,62,.069,2.16,-.16),(9.605,65,.062,2.43,.04),
    (9.98,64,.071,2.54,.18),(11.33,57,.079,2.34,-.16),
    (12.52,50,.061,2.7,-.19),(13.074,62,.04,1.92,.1),
    (14.21,65,.061,1.39,-.1),(14.55,76,.034,1.13,.27)
]:
    felt(*note)
for voice in [
    (.08,38,.037,4.07,-.2),(1.11,45,.024,3.24,.31),
    (3.15,41,.027,3.91,-.26),(4.41,48,.03,3.88,.18),
    (5.93,52,.021,2.56,.31),(6.48,38,.042,2.34,-.19),
    (8.31,34,.042,3.88,-.25),(8.63,41,.022,3.71,.26),
    (10.59,48,.025,2.32,.23),(11.86,38,.051,3.23,-.09),
    (12.45,45,.021,2.81,.27),(13.41,64,.016,1.81,-.34)
]:
    bow(*voice)

# Waiting area. A diffuse, narrow horn with irregular amplitude implies a
# distant public-address system. There are no recorded or synthesized words.
for side in [-.73,.73]:
    spread(room,0,(.0045*breath(T,86,364)+.002*breath(T,406,1230))*
           (1+.16*drift(T,1.1))*env(T,0,4.32,.06,.18),side)
t = T[:round(2.84*SR)]
horn = .003*breath(t,376,702)+.0017*breath(t,903,1521)
spread(room,.91,horn*(.65+.37*drift(t,7))*env(t,0,2.84,.39,.61),.38)
for j,at in enumerate([.21,.751,1.295,1.879,2.446,3.026]):
    pan = -.62+.203*j
    gain = .64+.39*np.sin(j*.79)
    knock(at,117+8*(j%2),.245,.046*gain,pan,bus=room)
    brush(at+.02,.163,147,593,.014*gain,pan,bus=room)
    knock(at+.083,280,.092,.017*gain,pan,bus=room)
brush(.62,.44,398,1940,.011,-.35,.2)
brush(1.87,.88,188,781,.018,.2,-.44,36)
brush(2.12,.51,1042,3271,.011,.16,-.29,94)
knock(2.317,138,.304,.07,-.26)
knock(2.371,314,.154,.034,-.22)
brush(2.76,.46,254,921,.009,-.15,.22)
brush(3.834,.54,63,254,.017,.23,-.49,9)

# Close listening. A cotton collar, air on the sleeve, an old ballast.
def ballast(start, end, pan, level):
    phase = TAU*50*T + .008*np.sin(3.14*T)
    cabinet = np.sin(2*phase)+.35*np.sin(4*phase)+.18*np.sin(6*phase)
    buzz = cabinet+.19*breath(T,383,940)
    spread(room,0,level*buzz*env(T,start,end,.019,.053),pan)

ballast(4.25,4.388,-.29,.009)
ballast(4.43,8.48,-.29,.0065)
knock(4.283,572,.102,.039,-.36)
brush(4.351,.18,814,2270,.011,-.31)
brush(4.45,3.69,73,262,.0046,.29,rough=5,bus=room)
brush(4.819,.91,329,807,.009,.17,-.06,5)
brush(4.942,.78,931,1940,.004,.1,.06,8)
brush(6.11,1.35,253,607,.009,.15,-.13,7)
brush(6.17,1.04,657,1343,.005,.14,-.12,9)
brush(7.23,.54,406,1600,.011,.29,-.16)
brush(8.082,.514,68,227,.026,-.41,.63,7)

# Radiographic film over the rails. Two spring contacts and the blade
# bouncing against a glass plate give the slide a definite end.
knock(8.542,198,.23,.089,-.09)
ballast(8.515,8.712,.13,.014)
ballast(8.749,8.831,.18,.018)
ballast(8.882,14.934,.09,.0098)
knock(8.75,538,.119,.047,.18)
brush(8.731,.129,708,4127,.019,.16)
brush(8.853,.38,134,570,.018,-.22,.25)
knock(10.553,376,.144,.064,.53)
brush(10.531,1.175,108,430,.027,.61,-1.03,34)
brush(10.566,1.042,551,2679,.014,.58,-.99,119)
for i in range(14):
    u = i/14
    knock(10.67+.893*u,390+97*u,.053,.011+.009*np.sin(np.pi*u),.47-.8*u)
knock(11.62,167,.341,.13,-.39)
knock(11.647,805,.21,.062,-.36,(1,1.021,2.37))
knock(11.706,487,.106,.039,-.29)
brush(11.69,.258,223,1224,.016,-.33,.18)
brush(12.13,.721,74,221,.021,.19,-.17,7)

# Pencil contact and a continuous oval. The grain and pitch of the scrape
# change with the direction of the stroke and pressure of the fingers.
t = T[:round(SR*1.45)]
u = t/1.45
a = TAU*(1.053*u+.023*np.sin(TAU*u))
p = env(t,0,1.45,.043,.039)*(1+.28*np.cos(a+.27)+.14*np.sin(2*a))
wood = .012*breath(t,473,1032)+.007*breath(t,1198,1960)
tip = .013*breath(t,2451,6023)*(.72+.28*np.sin(2*a))
graphite = (wood+tip)*p*(1+.37*drift(t,156)+.23*drift(t,538))
spread(near,12.75,graphite,-.03+.25*np.sin(a))
knock(12.753,469,.094,.059,-.06)
brush(14.069,.164,968,3166,.013,-.12,.15)
knock(14.199,611,.067,.023,.04)

reverb(music,2.03,.389,4890)
reverb(room,1.36,.41,2376)
reverb(near,.57,.113,3670)
mix = music+room+near
mix = signal.sosfilt(signal.butter(2,[41,9600],fs=SR,btype='bandpass',output='sos'),mix,axis=0)
mix *= env(T,0,14.96,.041,.107)[:,None]
mix = .855*np.tanh(3.435*mix/.855)
OUT.mkdir(parents=True,exist_ok=True)
wavfile.write(OUT/'texture.wav', SR, np.rint(32767*mix).astype('<i2'))
