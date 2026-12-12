#!/usr/bin/env python3
"""AKTE 25 • Three original openings for Foley, felt piano and bowed strings."""
from pathlib import Path
import numpy as np
from scipy import signal
from scipy.io import wavfile

OUT = Path(__file__).resolve().parents[1] / "out"
SR = 48000
T = np.arange(8*SR) / SR
tau = np.pi*2


def smooth(x):
    y = np.clip(x, 0, 1)
    return y*y*(3-2*y)


def gate(t, a, b, rise, fall):
    return smooth((t-a)/rise)*smooth((b-t)/fall)


def band(t, low, high):
    filt = signal.butter(2, [low, high], btype="bandpass", fs=SR, output="sos")
    z = signal.sosfilt(filt, rng.normal(size=t.size))
    return z/np.std(z)


def put(at, x, pan):
    angle = np.pi*(1+pan)/4
    i = round(SR*at)
    buf = mix[i:i+x.size]
    buf[:,0] += (x*np.cos(angle))[:len(buf)]
    buf[:,1] += (x*np.sin(angle))[:len(buf)]


def noise(at, dur, level, lo, hi, pan=0, motion=0, rate=60, sharp=1):
    t = T[:round(dur*SR)]
    u = t/dur
    n = int(rate*dur)+2
    grain = np.interp(u, np.linspace(0,1,n), rng.uniform(.53,1.31,n))
    put(at, band(t,lo,hi)*grain*np.sin(np.pi*u)**sharp*level, pan+motion*smooth(u))


def ring(at, pitch, level, dur, pan, modes, rise=.002, bend=0):
    t = T[:round(dur*SR)]
    phi = tau*pitch*(t+.03*bend*(1-np.exp(-t/.03)))
    x = np.zeros(t.size)
    for i, (ratio, amp) in enumerate(modes):
        x += amp*np.sin(phi*ratio)*np.exp(-(5+i*1.5)*t/dur)
    put(at, level*x*gate(t,0,dur,rise,.016),pan)


def tap(at, pitch, level, pan=0, dur=.14):
    ring(at,pitch,level,dur,pan,[(1,1),(1.72,.47),(3.13,.22),(4.86,.13)],bend=.095)
    noise(at-.003,.039,level*.46,620,3680,pan,rate=210)


def piano(at, pitch, amp, pan, dur):
    modes = [(1,1),(2.002,.53),(3.009,.24),(4.016,.134),(5.036,.095),(6.067,.043)]
    ring(at,pitch,amp*.72,dur,pan-.125,modes,.023,.011)
    ring(at+.003,pitch*1.0028,amp*.5,dur,pan+.125,modes,.031,.007)
    noise(at-.021,.109,amp*.127,132,763,pan)


def bowed(at, dur, freq, level, pan):
    t = T[:int(SR*dur)]
    phi = tau*freq*t+.15*np.sin(tau*.86*t)+.067*np.sin(tau*4.76*t)
    body = sum(np.sin(phi*i+.13*i*i)/i**1.53 for i in range(1,9))
    edge = .099*band(t,371,1250)
    put(at,(body+edge)*np.sin(np.pi*t/dur)**1.39*level,pan)


def sheet(at, dur, level, pan, sweep):
    for delay, size, gain, low, high in [
            (0,.86,.54,235,823),(.16,.27,.87,652,2307),
            (.23,.18,.49,1890,5370),(.38,.62,.4,497,2540)]:
        noise(at+delay*dur,dur*size,level*gain,low,high,pan+sweep*delay,sweep*size,96)
    tap(at+.286*dur,256,level*1.45,pan+sweep*.286,.089)


def air(begin, end, gain, hi):
    u = gate(T,begin,end,.13,.26)
    for sign in (-1,1):
        air = band(T,68,208)+.45*band(T,303,hi)+.09*band(T,1400,3300)
        put(0,air*u*gain*(1+.18*np.sin(T*2.7+sign)),.72*sign)


def lightbox():
    air(0,8,.0042,811)
    # The loose film slaps glass a little before the jaw snaps home.
    noise(.064,.207,.043,296,923,-.42,.26)
    noise(.111,.162,.024,1122,3960,-.33,.16)
    tap(.244,745,.076,-.18,.08)
    tap(.25,193,.157,-.17,.23)
    ring(.254,1032,.052,.321,-.2,[(1,1),(1.014,.31),(2.21,.19)])
    tap(.294,594,.043,-.19,.084)
    # Room tone is thin enough to hear the fluorescent starter.
    tap(.586,292,.091,-.04,.101)
    tap(.64,819,.029,.24,.078)
    noise(.572,.138,.025,614,3287,-.32,.68)
    noise(.614,.414,.021,108,390,.26,-.43)
    light = gate(T,.601,.681,.008,.013)+gate(T,.703,8,.025,.253)
    focus = smooth((T-4.1)/.92)
    phase = tau*50*T + .013*np.sin(tau*.61*T)
    ballast = .013*np.sin(2*phase)+.004*np.sin(4*phase)+.002*np.sin(6*phase)
    put(0,light*(ballast+.002*band(T,351,993))*(1-.59*focus),.08-.42*focus)
    noise(.94,.73,.011,230,1451,.42,-.19)
    noise(1.34,.31,.007,845,3154,.21,-.05)
    # Alternating escapement, then a short unscored pause.
    bowed(1.42,2.77,123.47,.017,.19)
    for j in range(5):
        a = 1.8+j*.556
        tap(a,758 if j%2 else 529,.046-.003*j,.39,.082)
        tap(a+.033,394,.018,.39,.059)
    noise(4.185,.84,.026,62,272,.31,-.74,9)
    noise(4.247,.594,.016,265,877,.24,-.64,25)
    tap(4.814,149,.053,-.39,.241)
    sheet(5.074,.943,.046,.53,-.42)
    noise(5.315,.895,.014,531,2197,.41,-.43,128)
    tap(6.104,217,.07,.07,.189)
    piano(6.695,185,.083,-.12,1.95)
    piano(6.748,277.18,.055,.21,1.68)
    piano(6.839,293.66,.018,.16,1.34)


def stairwell():
    def foot(at, side, scale):
        ring(at,97+side*25,.118*scale,.315,side,[(1,1),(1.77,.53),(3.29,.21)],.006,.41)
        noise(at-.018,.157,.056*scale,86,501,side,rate=90,sharp=1.6)
        tap(at+.086,221,.052*scale,side,.109)
        noise(at+.032,.209,.017*scale,862,2294,side)
    air(0,2.74,.0051,625)
    foot(.136,-.26,.83)
    foot(.624,.31,.96)
    foot(1.121,-.28,1)
    sheet(.77,.389,.021,.41,-.08)
    foot(1.579,.3,.56)
    # Rubber skids, the viewpoint swings, and floating paper takes over.
    noise(1.585,.296,.045,818,2247,.35,-.67,48,1.6)
    ring(1.676,481,.031,.203,.23,[(1,1),(2.05,.34)],.021,-.51)
    noise(1.715,.503,.046,82,284,-.15,.42,7)
    noise(1.737,.333,.028,258,1232,-.54,.87)
    ring(1.787,74,.161,.594,.05,[(1,1),(1.5,.51),(2.8,.26)],.021,.61)
    noise(1.798,.247,.067,70,386,.11)
    for a,d,v,p in [(1.851,.342,.035,.43),(2.091,.52,.034,-.41),
                    (2.352,.374,.022,.28),(2.524,.353,.023,-.12)]:
        sheet(a,d,v,p,-1.7*p)
    # A quiet gap before a brighter room, shoes passing from left to right.
    air(3.21,8,.0068,1194)
    noise(3.212,.57,.018,434,1448,-.4,.51)
    piano(3.284,329.63,.036,.34,1.38)
    piano(3.327,493.88,.023,-.15,1.07)
    for i, at in enumerate([3.56,4.004,4.438,4.867,5.303,5.741]):
        x = -.58+.232*i
        foot(at,x,.26+.36*np.sin(i*np.pi/5))
        tap(at+.037,417,.026,x,.096)
    noise(5.257,.461,.011,317,1666,-.38,.21)
    for i, at in enumerate([5.91,6.042,6.145,6.421,6.629]):
        tap(at,391+i%3*72,.024,.46,.075)
    sheet(6.806,.671,.023,.27,-.32)
    piano(7.074,246.94,.035,-.26,1.57)


def archive():
    air(0,8,.0038,608)
    bowed(0,2.46,73.42,.04,-.21)
    noise(.237,.404,.027,118,582,-.26,.26,9,2)
    # Rubber seal: weight, wooden handle, rebound, then suction on release.
    ring(.598,85,.177,.63,0,[(1,1),(1.59,.66),(2.96,.29)],.006,.56)
    tap(.601,196,.123,-.07,.227)
    noise(.584,.129,.072,141,1111,0,rate=126,sharp=2)
    tap(.677,331,.041,.09,.102)
    noise(.846,.159,.023,470,2131,.074)
    tap(.914,435,.028,.14,.077)
    piano(.65,146.83,.083,-.16,1.84)
    bowed(1.42,2.056,110,.037,.27)
    noise(1.872,1.075,.023,71,277,.31,-.69,5)
    sheet(2.135,.51,.025,-.29,.17)
    sheet(2.435,.415,.023,.33,-.12)
    piano(2.296,164.81,.056,.17,1.61)
    # Twin binder clasps and a long, heavy leaf crossing the lens.
    tap(3.416,584,.047,-.36,.134)
    tap(3.479,629,.062,.28,.165)
    ring(3.49,1171,.044,.384,.31,[(1,1),(1.017,.45),(2.88,.22)])
    sheet(3.57,.984,.043,.48,-.9)
    noise(3.661,.568,.021,132,581,.3,-.67)
    tap(4.403,178,.071,-.39,.26)
    noise(4.612,.61,.013,693,2671,.33,-.17)
    bowed(4.26,1.89,146.83,.021,-.25)
    bowed(4.45,1.59,220,.013,.27)
    piano(6.345,146.83,.089,-.23,2.42)
    piano(6.585,220,.064,.03,2.12)
    piano(7.061,329.63,.058,.19,1.73)


def master(name):
    # Early reflections. The concrete stairwell decays into a dry lobby.
    send = mix.mean(axis=1)
    wall = np.ones_like(T)
    if name == 'B':
        wall += 1.11*gate(T,0,2.98,.04,.5)
    for ch in range(2):
        t = T[:round(.815*SR)]
        ir = band(t,127,3395)*np.exp(-t*8)*smooth((t-.031)/.022)
        ir *= .121/np.sqrt(np.sum(ir*ir))
        for delay, amount in [(.015,.098),(.031,-.072),(.046,.059),(.087,.043)]:
            ir[round(SR*(delay+.003*ch))] += amount
        mix[:,ch] += signal.fftconvolve(send*wall,ir)[:len(T)]
    out = signal.sosfilt(signal.butter(2,[43,9650],fs=SR,btype="bandpass",output="sos"),mix,axis=0)
    out *= gate(T,0,8,.04,.233)[:,None]
    out *= .061/np.sqrt(np.mean(out**2))
    out = .761*np.tanh(out/.761)
    wavfile.write(OUT/(name+'.wav'),SR,np.rint(out*32767).astype('<i2'))


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    for name, cue in zip('ABC', (lightbox, stairwell, archive)):
        mix = np.zeros((len(T),2))
        rng = np.random.default_rng(25100+ord(name))
        cue()
        master(name)
