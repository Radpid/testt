#!/usr/bin/env python3
"""AKTE Hamm • Tournesol. Original music, object sounds and synchronous mix.
Run with python3 cinema/son.py from the episode directory. No downloads.
"""
import json
from pathlib import Path
import numpy as np
from scipy import signal
from scipy.ndimage import maximum_filter1d, gaussian_filter1d
from scipy.io import wavfile

EP = Path(__file__).resolve().parents[1]
OUT = EP/'out'/'cinema'
SR = 48000
N = SR*2147//24
TAU = np.pi*2
T = np.arange(N)/SR
rng = np.random.default_rng(1034026)
music = np.zeros((N,2),np.float32)
near = np.zeros_like(music)
beats = json.loads((EP/'timings.js').read_text().split(' = ',1)[1].strip().rstrip(';'))['beats']
markers = {row['id']:row for row in beats}


def word(phrase, index=1):
    return markers['b'+str(phrase)]['words'][index-1][0]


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
        for i in range(1,10):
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
        track[:,ch] += signal.oaconvolve(mono,ir.astype(np.float32))[:len(T)]


def pizz(at,n,level,pan,seconds=.62):
    # The left finger briefly raises pitch before releasing the string.
    t = T[:round(seconds*SR)]
    f = hz(n)
    phase = TAU*f*(t+.00151*(1-np.exp(-19*t)))
    x = np.zeros_like(t)
    for k in range(1,8):
        nodal = np.sin(np.pi*.238*k)/k**1.58
        x += nodal*np.sin(phase*k*(1+.00014*k*k))*np.exp(-(3.54+.81*k)*t/seconds)
    spread(music,at,level*x*env(t,0,seconds,.006,.035),pan)
    brush(at-.011,.071,258,1250,.12*level,pan,bus=music)


def pad(at,end,notes,amp):
    for i,n in enumerate(notes):
        bow(at+i*.059,n,amp*(.76**i),end-at-i*.059,(-.26,.33,.09)[i])


def motif(start,span,notes,amp=.094):
    # F#–A–E–C# • the final interval is inverted for the court scene.
    for i,n in enumerate(notes):
        pos = [0,.247,.397,.773][i]
        length = [2.41,1.56,2.52,2.29][i]
        felt(start+span*pos,n,amp*[1,.74,.89,.76][i],length,[-.17,.07,.2,-.12][i])


def ostinato(start,end,chord,strength=1):
    dur = end-start
    for i,(pulse,degree) in enumerate([(0,0),(.245,2),(.387,1),(.62,2),(.762,3),(.89,2)]):
        amount = [.157,.071,.103,.086,.091,.058][i]*strength
        pizz(start+dur*pulse,chord[degree],amount,(-1)**i*.19,1.28 if i==0 else .7)


def score():
    # Land changes hands. A brief, bright, close sound against a dark bass.
    motif(.073,2.49,[66,69,64,61],.122)
    pizz(.048,42,.155,-.22,1.76)
    pad(.09,3.8,[42,49],.059)
    motif(2.526,3.09,[62,66,61,57],.101)
    pizz(2.532,38,.148,.1,1.44)
    pad(2.28,5.84,[38,45,54],.058)

    # The farm. Long suspended notes replace the short downbeats.
    pad(5.41,10.64,[45,52],.058)
    pad(9.03,13.89,[40,47,56],.061)
    pad(13.33,17.92,[38,45],.055)
    pad(16.65,21.03,[45,52,61],.054)
    for at,n,vel in [(5.79,57,.082),(6.37,61,.067),(7.55,64,.082),
                     (9.3,59,.079),(10.394,56,.081),(12.31,64,.063),
                     (13.61,62,.086),(14.78,57,.071),(15.557,61,.063),
                     (17.48,57,.08),(18.277,64,.078),(19.062,69,.064)]:
        felt(at,n,vel,2.85,.13 if n>60 else -.2)

    # A proposal, a visit and the exchanged promises.
    ostinato(21.046,25.24,[42,49,54,57],.84)
    motif(21.081,3.86,[66,69,64,61],.07)
    ostinato(25.24,27.34,[38,45,50,54],.83)
    ostinato(27.34,29.09,[37,44,52,56],.79)
    pad(25.02,29.18,[45,52],.052)
    felt(27.167,61,.071,2.1,.14)
    pizz(29.096,42,.184,-.14,1.56)
    felt(29.118,66,.096,2.03,.22)
    pad(29.16,33.85,[42,49],.056)
    motif(30.41,3.18,[57,61,59,56],.083)
    ostinato(33.64,37.4,[38,45,49,54],.82)
    felt(34.991,62,.078,2.39,.12)
    felt(35.647,61,.065,2.33,-.11)

    # Back at the table. The clock stops at the last syllable of 2018.
    pad(37.32,42.29,[42,49],.048)
    felt(37.539,57,.087,3.1,-.11)
    felt(39.116,64,.077,3.6,.18)
    felt(40.709,61,.051,2.28,-.11)

    # The debt collector. Tighter irregular subdivisions till the reversal.
    pizz(44.888,37,.21,-.19,1.36)
    motif(44.923,2.73,[61,64,59,56],.096)
    pad(45.35,49.29,[37,44],.057)
    for begin,end,chord,dyn in [
        (47.575,49.71,[42,49,54,57],.96),(49.71,51.57,[38,45,49,54],1),
        (51.57,54.15,[37,44,52,56],1.04),(54.15,56.21,[35,42,50,54],.95),
        (56.21,58.796,[38,45,52,54],1.02)]:
        ostinato(begin,end,chord,dyn)
    pad(50.71,54.23,[37,44,52],.05)
    pad(54.02,58.92,[38,45],.06)
    felt(52.225,61,.065,2.26,.21)
    felt(54.653,62,.084,2.04,-.2)
    felt(55.978,66,.074,2.33,.16)
    felt(58.819,49,.109,1.61,-.19)
    felt(59.646,61,.093,1.44,.2)
    pizz(60.022,38,.185,.03,1.52)
    motif(60.062,3.07,[62,66,61,69],.094)
    pad(59.73,63.84,[38,45,54],.063)
    pad(62.48,66.84,[45,52],.055)
    felt(63.46,64,.077,2.58,-.16)
    felt(64.738,61,.067,2.33,.17)

    # The ruling. Break the rhythm on the qualification at 71.46.
    ostinato(66.86,69.07,[42,49,54,57],1.15)
    ostinato(69.07,71.34,[38,45,49,54],.89)
    motif(66.9,4.23,[66,69,64,73],.093)
    pad(66.47,71.39,[42,49],.056)
    felt(71.485,56,.087,1.7,-.12)
    pad(72.68,76.36,[35,42,50],.054)
    motif(72.743,3.48,[59,62,57,54],.078)
    ostinato(76.25,79.136,[38,45,50,54],.96)
    ostinato(79.136,81.652,[37,44,52,56],1.06)
    pad(75.77,79.37,[38,45],.049)
    pad(78.55,82.48,[37,44,52],.05)
    felt(81.653,61,.096,1.66,.08)

    # The viewer's question. Return to the suspended opening.
    pad(82.54,86.55,[45,52],.048)
    for i,at in enumerate([83.402,83.809,84.701]):
        felt(at,[57,61,64][i],.078,2.32,(i-1)*.245)
    motif(85.377,3.85,[66,69,64,61],.097)
    pad(85.62,89.55,[42,49,57],.061)


def paper(at,d,weight,direction=1):
    x = -.4*direction
    brush(at,d,187,715,.047*weight,x,-1.92*x,86)
    brush(at+.1*d,.52*d,721,3420,.043*weight,x,-1.8*x,181)
    for j in range(4):
        u = .221+j*.139
        knock(at+d*u,329+j*134,.039,.037*weight,x*(1-2*u))


def plume(at,d,scale=1):
    brush(at,d,513,1280,.021*scale,-.21,.39,104)
    for i in range(6):
        brush(at+d*i/6,d*.196,1637,4795,.038*scale,-.27+.095*i,.075,149)
    knock(at+.012,381,.08,.046*scale,-.24)


def cup(at,pan):
    knock(at,257,.161,.078,pan)
    knock(at+.009,1169,.472,.034,pan,(1,1.009,2.37))
    knock(at+.065,1635,.352,.015,pan,(1,1.019,2.16))


def seal(at,x=0):
    knock(at,145,.31,.141,x)
    knock(at+.022,369,.127,.067,x)
    brush(at-.026,.142,204,1204,.03,x)


def foley():
    paper(.043,.516,.8)
    paper(word(1,5)-.12,.496,.87,-1)
    for i in range(3):
        knock(1.785+i*.219,138+32*i,.248,.111,-.28+.28*i)
    seal(word(1,7))
    brush(4.14,.525,185,703,.021,-.45,.89)
    # From the field gate to the cup at the kitchen table.
    brush(5.486,4.321,127,582,.006,-.4,.74,6)
    knock(5.826,597,.17,.063,-.41)
    knock(5.892,297,.268,.078,-.39)
    t = T[:round(.6*SR)]
    hinge = np.cumsum(397+86*np.sin(np.pi*t/.6)+27*drift(t,97))*TAU/SR
    spread(near,5.945,.013*(np.sin(hinge)+.28*np.sin(2.5*hinge))*env(t,0,.6,.18,.23),-.34)
    for i,at in enumerate([6.344,6.835,7.282]):
        knock(at,122+i*7,.245,.068,-.32+.12*i)
        brush(at,.166,347,1714,.016,-.14)
    paper(10.361,.63,.77,-1)
    brush(12.68,.7,196,923,.015,.1,.33)
    cup(15.549,.2)
    paper(18.17,.768,.95)
    knock(22.437,1407,.29,.03,.27)
    brush(22.27,.53,374,1480,.014,.18,-.25)
    paper(27.927,.735,.95,-1)
    seal(29.102,-.17)
    for a in [31.899,32.101]:
        knock(a,234,.197,.082,-.34)
    # The receiver and the short vibration of the telephone on a desk.
    knock(32.823,452,.156,.064,.32)
    for a in [32.861,33.161]:
        t = T[:round(SR*.19)]
        x = np.sin(TAU*154*t+.36*np.sin(TAU*28*t))+.34*np.sin(TAU*308*t)
        spread(near,a,.027*x*env(t,0,.19,.021,.047),.32)
    paper(34.699,.481,.67)
    plume(35.642,.89)
    seal(37.166,.2)
    cup(38.609,-.15)
    for i in range(7):
        knock(38.898+.484*i,581 if i%2 else 818,.061,.037,.24)
    paper(44.886,.52,.9)
    for i in range(3):
        paper(47.107+.127*i,.369,.66,(-1)**i)
    seal(48.917,-.19)
    knock(49.239,563,.137,.085,-.14)
    knock(49.319,721,.109,.055,.16)
    paper(49.948,.552,.67)
    paper(51.538,.581,.9)
    paper(54.416,.447,.94,-1)
    for a,x in [(55.56,-.27),(55.961,.29)]:
        seal(a,x)
    paper(58.693,.489,.72)
    # Brass balance, counterweight and wax seal.
    knock(60.132,734,.408,.051,-.23,(1,1.015,2.39))
    knock(60.493,317,.299,.078,.26)
    paper(64.318,.648,.76)
    seal(65.862,.16)
    paper(68.127,.441,.6,-1)
    seal(68.71)
    brush(70.169,.538,146,651,.022,.21,-.56)
    paper(74.427,.664,.79,-1)
    for i in range(3):
        knock(79.13+.147*i,250+73*i,.151,.078,-.25+i*.24)
    knock(81.64,403,.147,.072,.18)
    knock(81.803,181,.246,.09,.13)
    for i,at in enumerate([83.403,83.802,84.714]):
        brush(at-.089,.244,211,1379,.018,-.36+i*.36,.08)
    paper(88.882,.493,.79,-1)
    for i,key in enumerate([3,4,5,6,'7a',8,7,9,13,14,15,16,17,19,20,21]):
        brush(word(key)-.176,.321,106,628,.014,(-1)**i*.28,(-1)**i*-.58,12)

def master():
    sr,mono=wavfile.read(EP/'voice.wav')
    assert sr==SR and mono.ndim==1 and mono.dtype==np.int16 and len(mono)<=N
    voice=np.zeros(N,np.float32)
    voice[:len(mono)]=mono.astype(np.float32)/32768
    reverb(music,2.4,.31,3660)
    reverb(near,.79,.158,3090)
    bed=signal.sosfilt(signal.butter(2,[44,8460],btype='bandpass',fs=SR,output='sos'),
                       music+near*1.04,axis=0).astype(np.float32)
    # A 45 ms lookahead and a gentle release follow the real recorded syllables.
    # No gate, equalisation, resampling, offset or compression on the voice.
    hop=240
    energy=np.sqrt(np.mean(voice[:N//hop*hop].reshape(-1,hop)**2,axis=1))
    activity=gaussian_filter1d(maximum_filter1d(energy,34,origin=7),5.5)
    duck=np.interp(activity,[0,.025,.11,.21,.33],[1.37,1.27,1,.85,.77])
    bed *= np.interp(np.arange(N),np.arange(len(duck))*hop,duck)[:,None]

    # Balance the score below the quietest lines without levelling the actor.
    marks=[(round(row['start']*SR), round(row['end']*SR)) for row in beats]
    points=[]
    for i,j in marks:
        ratio=np.std(voice[i:j])/np.std(bed[i:j])
        level=min(.92,ratio*.183)
        points.extend([(i,level),(j,level)])
    xp,yp=zip(*points)
    bed *= np.interp(np.arange(N),xp,yp)[:,None]
    bed = .184*np.tanh(bed/.184)
    # Close all effect returns as well as the strings. Leave the original
    # last consonant, breath and actual silence in the source take untouched.
    cut = ramp((42.12-T)/.29)+ramp((T-44.882)/.014)
    bed *= (cut*ramp(T/.024)*ramp((N/SR-T)/.092))[:,None]
    mix = .701*(voice[:,None]+bed)
    assert np.max(abs(mix))<.834
    pcm = np.rint(mix*32767).astype('<i2')
    dest=OUT/'mix.wav'
    OUT.mkdir(exist_ok=True,parents=True)
    wavfile.write(dest,SR,pcm)
    print(dest, N, 'frames')
    # Correlate each phrase of the written master with its source at all lags.
    sample_rate,mastered=wavfile.read(dest)
    assert sample_rate==SR and mastered.shape==(N,2)
    mono_out=mastered.astype(np.float32).mean(axis=1)/32768
    for row,(i,j) in zip(beats,marks):
        a,b=mono_out[i:j],voice[i:j]
        lag=signal.correlate(a,b,mode='full',method='fft').argmax()-len(b)+1
        corr=np.corrcoef(a,b)[0,1]
        print(row['id'], 'lag', lag, 'corr %.5f'%corr, 'voice margin %.1f dB'%(20*np.log10(np.std(b)/np.std(bed[i:j]))))
        assert lag==0 and corr>.95


if __name__ == '__main__':
    score()
    foley()
    master()
