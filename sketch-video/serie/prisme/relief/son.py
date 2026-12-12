#!/usr/bin/env python3
"""AKTE en relief · 25. Six seconds of hand-timed Foley, generated from scratch."""
from pathlib import Path
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 48000
T = np.arange(6*SR) / SR
TAU = np.pi*2
rng = np.random.default_rng(2525)
mix = np.zeros((len(T), 2))


def smooth(x):
    v = np.clip(x, 0, 1)
    return v*v*(3-2*v)


def gate(t, a, b, rise, fall):
    return smooth((t-a)/rise)*smooth((b-t)/fall)


def band(t, low, high, order=2):
    sos = signal.butter(order, [low, high], btype='bandpass', fs=SR, output='sos')
    x = signal.sosfilt(sos, rng.normal(size=t.size))
    return x / x.std()


def move(t, hz):
    knots = np.arange(0, t[-1]+1/hz, 1/hz)
    return np.interp(t, knots, rng.uniform(-1, 1, knots.size))


def place(x, at, pan):
    angle = np.pi/4 * (1+pan)
    start = round(at * SR)
    track = mix[start:start+len(x)]
    track[:, 0] += (x*np.cos(angle))[:len(track)]
    track[:, 1] += (x*np.sin(angle))[:len(track)]


def strike(at, f, amp, decay, pan, modes, rise=.002, bend=0):
    t = T[:round(decay*SR)]
    phase = TAU*f*(t+.021*bend*(1-np.exp(-t/.021)))
    x = np.zeros_like(t)
    for partial, (ratio, weight) in enumerate(modes):
        x += np.sin(phase*ratio)*weight*np.exp(-(5+1.6*partial)*t/decay)
    place(amp*x*gate(t,0,decay,rise,.007),at,pan)


def swish(at, dur, level, low, high, pan, sweep, speed, shape=1):
    t = T[:round(SR*dur)]
    v = t/dur
    env = np.sin(np.pi*v)**shape * (1+.38*move(t,speed))
    place(band(t,low,high)*level*env, at, pan+sweep*smooth(v))


# Slightly different air returns on the two sides of the consulting room.
for side in [-1,1]:
    tone = band(T,62,233)*.006 + band(T,235,794)*.003 + band(T,1300,3600)*.00074
    place(tone*(1+.11*move(T,1.8)),0,.74*side)
place(.009*np.sin(TAU*98.7*T+.22*np.sin(TAU*.43*T)),0,.15)

# Spring clip. First the polyester flexes against glass, then the jaw and
# the backplate ring at different pitches as the spring settles.
swish(.018,.19,.037,371,1680,-.32,.19,81)
swish(.075,.118,.028,1180,4230,-.25,.1,49)
clip = [(1,1),(1.72,.43),(2.93,.35),(4.13,.14)]
strike(.149,543,.064,.067,-.18,clip)
strike(.16,202,.176,.25,-.16,[(1,1),(1.57,.58),(3.23,.17)],bend=.16)
strike(.162,1037,.059,.237,-.19,[(1,1),(1.018,.33),(2.35,.39),(3.12,.13)])
strike(.198,673,.05,.083,-.18,clip)
swish(.149,.034,.084,930,5090,-.18,0,240)
swish(.196,.14,.014,440,2690,-.15,-.06,78)

# A 50 Hz ballast, with the cabinet resonating chiefly at twice mains
# frequency. Both its spectrum and balance follow the camera.
away = smooth((T-.51)/.94)-smooth((T-4.25)/.77)
lamp = gate(T,.254,.344,.006,.034)+gate(T,.446,6.12,.011,.09)
phase = TAU*50*T + .009*np.sin(TAU*.78*T)
choke = .005*np.sin(phase)+.013*np.sin(2*phase)+.005*np.sin(4*phase)
buzz = (.0039*np.sin(6*phase)+.0018*np.sin(12*phase)+.003*band(T,355,1270))
buzz *= 1+.17*move(T,19)
place(lamp*(1-.59*away)*(choke+(1-.61*away)*buzz),0,-.11-.52*away)
for at, amp in [(.26,.061),(.45,.084)]:
    strike(at,328,amp,.112,-.23,clip,bend=.073)
    swish(at-.01,.053,.027,845,4180,-.22,.04,270)

# Camera crosses the box, then catches the doctor's sleeve and collar.
swish(.392,1.24,.033,60,182,.3,-.67,4,1.6)
swish(.55,.769,.015,196,582,.29,-.71,7)
swish(.795,.722,.013,461,1900,.52,-.13,33)
swish(1.194,.367,.009,1340,4220,.34,-.13,101)
swish(1.363,.257,.008,361,1140,.28,-.04,49)
swish(2.396,.179,.008,710,2760,.29,-.09,71)
swish(2.514,.554,.022,188,764,.47,-.39,22)
swish(2.627,.748,.016,471,1660,.32,-.4,39)
swish(2.891,.378,.009,1460,4730,.28,-.21,96)
swish(3.21,.205,.007,217,934,.08,-.09,53)

# One suspended harmony, struck with felt. Very slightly detuned paired
# strings keep the tail moving as the doctor's profile turns away.
def felt(at, freq, amp, pan, tail):
    modes = [(1,1),(2.001,.51),(3.007,.21),(4.017,.16),(5.041,.083),(6.066,.049)]
    strike(at,freq,amp*.72,tail,pan-.125,modes,.031,.009)
    strike(at+.004,freq*1.0028,amp*.51,tail,pan+.125,modes,.039,.005)
    swish(at-.01,.114,amp*.11,148,745,pan,0,24)

felt(2.463,146.83,.075,-.12,3.02)
felt(2.709,220,.041,.045,2.24)
felt(3.143,329.63,.068,.23,2.29)
felt(3.206,293.66,.038,-.18,2.15)

# A reverse wash as the X-ray fills the frame.
swish(4.09,1,.034,57,195,-.39,.69,4,1.96)
swish(4.266,.72,.021,162,537,-.42,.73,8)
swish(4.403,.456,.013,470,1750,-.51,.91,24)
strike(4.914,110,.074,.788,-.08,[(1,1),(2.01,.31),(3,.23)],.043,.08)

# Graphite. Pressure and the changing angle of the shaft alter the balance
# of two rough surfaces, with a second catch where the stroke overlaps.
t = T[:round(.58*SR)]
u = t/.58
theta = TAU*(1.053*u+.023*np.sin(TAU*u))
weight = (1+.25*np.cos(theta+.32)+.14*np.sin(2*theta)) * gate(t,0,.58,.019,.027)
grain = (1+.35*move(t,126)+.15*move(t,412))
resin = .016*band(t,610,1370,3)+.011*band(t,2020,2940)
tip = .018*band(t,2560,6300,3)*(.72+.28*np.cos(theta*2+.71))
wood = .008*band(t,380,482,3)*(.56+.44*np.sin(theta-.65))
place((resin+tip+wood)*weight*grain,5.148,-.025+.21*np.sin(theta))
strike(5.15,452,.065,.09,-.066,[(1,1),(2.35,.24),(3.65,.18)])
swish(5.648,.107,.015,1080,3570,-.1,.12,93)
strike(5.726,638,.031,.064,.043,[(1,1),(1.88,.41)])

# Close tiled room. Short discrete reflections followed by a damped diffuse field.
send = mix.mean(axis=1)
for channel in range(2):
    t = T[:round(.7*SR)]
    response = band(t,155,3590) * np.exp(-t*9.5) * smooth((t-.026)/.022)
    response *= .105 / np.sqrt(np.sum(response**2))
    for delay, gain in [(.013,.109),(.027,-.068),(.044,.059),(.074,.042)]:
        response[round(SR*(delay+.003*channel))] += gain
    mix[:,channel] += signal.fftconvolve(send,response)[:len(T)]

mix = signal.sosfilt(signal.butter(2,[43,9400],fs=SR,btype='bandpass',output='sos'),mix,axis=0)
mix *= gate(T,0,6,.053,.213)[:,None]
mix *= min(.063/np.sqrt(np.mean(mix**2)),1.28/np.max(np.abs(mix)))
mix = .79*np.tanh(mix/.79)
dest = Path(__file__).resolve().parents[1] / 'out' / 'relief.wav'
dest.parent.mkdir(exist_ok=True)
wavfile.write(dest, SR, np.rint(32767*mix).astype('<i2'))
print(dest)
