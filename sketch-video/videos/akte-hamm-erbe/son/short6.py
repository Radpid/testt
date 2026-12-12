"""AKTE 10 · « La parcelle » en boucle, 30 s à 100 BPM.
Depuis l'épisode : python son/short6.py → out/short6.wav (sans voix).
Instruments échantillonnés VSCO 2 CE (CC0), voir crédits et dépendances de score6.py.
"""
import warnings
from concurrent.futures import ThreadPoolExecutor

import numpy as np
from scipy.io import wavfile

if __package__:
    from . import score6 as s
else:
    import score6 as s

SR = s.SR
N = 30*SR
CUT = slice(round(9.08*SR), round(9.6*SR))


def rhythm(at, variation, power=1):
    """Contretemps et roulements de caisse claire. Un temps vaut 600 ms."""
    kicks = ((0, .93, 1.53), (0,.46,1.20,1.69), (0,.76,1.51,2.1))
    for j,dt in enumerate(kicks[variation]):
        s.drum(at+dt,power*(.64 if j==0 else .44))
    for j,dt in enumerate((.612,1.811)):
        s.note(at+dt,'s',43+j,.39*power,.24,.1)
        s.note(at+dt+.012,'s',60,.25*power,.12,-.19)
        s.knock(at+dt+.003,388,.19*power,-.12,.019)
    for j in range(8):
        offset = .3*j+(.035 if j%2 else 0)+s.rng.uniform(0,.01)
        s.note(at+offset,'h',60+j%3,(.109 if j%2 else .064)*power,.14,(-1)**j*.39)
    if variation == 2:
        for j in range(3):
            s.note(at+1.975+j*.145,'s',56+j,.075*(1+j*.53)*power,.112,-.4+j*.34)


def riff(at,bass,notes,lead,variation=0,power=1):
    rhythm(at,variation,power)
    s.note(at,'b',bass,.39*power,1.28)
    s.note(at+1.52,'b',bass+7,.26*power,.58)
    s.piano(at+.008,notes,.168*power,2.3)
    for j,dt in enumerate((.33,.79,1.2,1.96)):
        s.note(at+dt,'z',notes[j%3],(.23 if j%2 else .18)*power,.54,(-1)**j*.25)
    for j,(dt,n) in enumerate(lead):
        s.note(at+dt,'p',n,power*(.31 if j==0 else .239),min(1.34,2.5-dt),.13)


def compose():
    dm = [50,57,65]
    bb = [53,58,62]
    gm = [50,55,58]
    a7 = [49,55,64]
    theme = [(0,74),(.46,73),(.93,74),(1.54,69)]
    answer = [(0,77),(.45,76),(.91,74),(1.54,69)]
    # Accroche et parcelle. La dernière note de piano ramène au thème en ré mineur.
    riff(0,38,dm,theme)
    riff(2.4,34,bb,answer,1)
    s.bow(2.43,[53,62],.108,2.39)
    riff(4.8,33,a7,[(0,67),(.46,64),(.94,61),(1.52,64),(1.97,67)],2,.92)

    # La suspension. La percussion mécanique remplace les temps de la batterie.
    s.piano(7.2,[50,57,65,74],.22,1.7)
    s.bow(7.2,[50,57],.108,1.58)
    s.note(7.2,'b',38,.4,1.4)
    for j,dt in enumerate((7.25,7.63,8.04,8.49,9.025)):
        s.knock(dt,1090 if j%2==0 else 798,.32,.19,.008)
        s.knock(dt+.007,418,.22,.21,.005)

    # Faillite, demande, refus. Le thème revient une octave plus bas au tribunal.
    s.drum(9.6,.68,True)
    riff(9.6,38,dm,theme,1,1.06)
    riff(12,36,[48,55,64],[(0,72),(.46,71),(.93,72),(1.55,67)],0,.92)
    riff(14.4,34,bb,[(0,65),(.47,64),(.94,62),(1.53,65)],2,.97)
    s.bow(14.48,[50,58],.121,2.24)
    # Point de bascule à 17,65 s. La caisse claire reste sur la grille.
    s.note(16.8,'b',33,.42,.71)
    s.piano(16.8,[49,55,64,73],.229,.75)
    for j in range(3):
        s.note(16.8+j*.15,'z',55+j,.19,.25,-.28+j*.2)
    s.drum(17.65,.72,True)
    s.piano(17.65,[53,57,64,72],.236,1.6)
    s.bow(17.65,[57,65],.136,1.65)
    s.note(17.65,'b',41,.43,1.44)
    s.note(18.015,'b',36,.28,.58)
    s.note(18.61,'s',45,.39,.255,.12)
    s.note(18.94,'h',62,.13,.18,-.34)
    riff(19.2,38,dm,theme,0,.92)
    s.drum(20.95,.58,True)

    # Statut incertain, geste interdit, question. Demi-mesure de reprise.
    s.piano(21.6,[45,52,59,64],.223,2.41)
    s.bow(21.6,[52,57],.107,2.36)
    for j,n in enumerate((57,59,61)):
        s.note(22.52+.58*j,'z',n,.218,.44,-.34+j*.34)
    riff(24,31,gm,[(0,70),(.46,69),(.94,67),(1.52,65)],2,.97)
    riff(26.4,34,bb,answer,1)
    s.bow(26.4,[53,62],.112,2.51)
    s.note(28.8,'b',33,.424,1.26)
    s.piano(28.8,a7,.205,1.55)
    s.note(28.8,'p',76,.275,.85,.14)
    s.note(29.4,'p',73,.249,.65,-.13)
    for j in range(4):
        s.note(29.4+j*.15,'s',48+j*2,.124*(1+.28*j),.137,-.28+j*.17)


def foley():
    s.stamp(.016,.54)
    s.paper(2.254,.431,.304,-1)
    for j in range(4):
        s.knock(2.7+j*.124,388+74*j,.297,-.41+j*.27)
    s.paper(4.677,.39,.278)
    for j,dt in enumerate((5.06,5.25,5.39,5.65,5.88)):
        s.pen(dt,-.26+.12*j,.155,.224)
    s.stamp(6.6,.59,.19)
    s.paper(7.08,.32,.211,-1)
    for j in range(4):
        s.paper(9.6+j*.112,.224+j*.067,.391-j*.037,(-1)**j)
    s.stamp(9.601,.59)
    s.paper(11.873,.38,.28,-1)
    s.stamp(12.88,.41)
    s.paper(14.24,.32,.31)
    s.stamp(15.27,.46,-.24)
    s.stamp(15.91,.51,.21)
    s.paper(17.474,.355,.39,-1)
    s.stamp(17.65,.64)
    s.paper(19.07,.42,.26)
    s.stamp(20.95,.78)
    s.pen(22.46,.21,.25,.19)
    s.paper(23.86,.365,.27,-1)
    s.pen(24.68,0,.28,.257)
    s.pen(24.99,0,.23,.24)
    s.stamp(25.22,.44)
    s.paper(26.256,.43,.27)
    for j in range(3):
        s.knock(27.02+j*.31,493+j*98,.229,-.36+j*.35,.016)
    s.paper(29.8,.47,.372,-1)


def master():
    # Récupérer les queues de réverbération du cycle précédent. Passer dans
    # loudnorm en gardant un tour de marge de chaque côté de la jonction.
    mix = np.zeros((N,2),np.float32)
    for bus in (s.music,s.fx):
        s.room(bus)
        mix += bus[:N]
        mix[:len(bus)-N] += bus[N:]
    for channel in mix.T:
        s.fade(channel[:CUT.start],0,.024)
    mix[CUT] = 0
    x = s.filt(np.tile(mix,(3,1)),38,'highpass')
    x = np.tanh(x*1.52)
    fmt = ['-ar',str(SR),'-ac','2','-f','f32le']
    raw = s.audio_cmd(fmt+['-i','-','-af','loudnorm=I=-14:TP=-1.6:LRA=8']+fmt+['-'],x.tobytes())
    result = np.frombuffer(raw,np.float32).reshape(-1,2)[N:N*2].copy()
    assert len(result)==N and abs(result).max()<1
    result[CUT] = 0
    out = s.EP/'out'/'short6.wav'
    out.parent.mkdir(exist_ok=True)
    wavfile.write(out,SR,np.rint(result*32767).astype('<i2'))
    print(out,'·',len(result)/SR,'s · pic',np.abs(result).max())


if __name__ == '__main__':
    warnings.simplefilter('ignore', wavfile.WavFileWarning)
    # Espace de travail incluant les queues de réverbération en fin de cycle.
    s.N = N+3*SR
    s.music = np.zeros((s.N,2),np.float32)
    s.fx = np.zeros_like(s.music)
    with ThreadPoolExecutor(5) as pool:
        s.bank = dict(pool.map(s.load,[(k,n) for k,v in s.samples.items() for n in v[1]]))
    compose()
    foley()
    master()
