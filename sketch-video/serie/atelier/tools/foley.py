#!/usr/bin/env python3
"""Bruitages de l'illustration AKTE. python3 tools/foley.py 01 timeline.json piste.wav

Seuls les mouvements graphiques, les textiles, les papiers et les petits
objets sont sonorisés. Chaque geste est recalculé sur le montage de la voix.
"""
import argparse
import json
import math
import wave
from pathlib import Path

import numpy as np


RATE = 48_000
PEAK = 10 ** (-18 / 20)

# Numéro du plan (base zéro), position relative, geste, panoramique final.
# Les sons suivent le dessin et non l'état du patient. Le bouton du 20
# reste mécanique. Le téléphone du 22 et l'alarme du 39 restent muets.
SCORE = {
    1: [(0,.12,"air",.15), (2,.62,"cran",-.3), (6,.28,"page",-.27), (8,.52,"pose",.16)],
    2: [(0,.23,"glisse",-.23), (2,.52,"touche",.29), (5,.4,"page",-.25), (6,.61,"pose",.2), (7,.35,"duo",.42)],
    3: [(0,.16,"page",.34), (1,.45,"tissu",-.37), (3,.31,"pli",-.38), (8,.5,"glisse",.18)],
    4: [(0,.23,"pose",.1), (1,.41,"signe",.23), (4,.5,"pli",.27), (5,.22,"liasse",-.45), (6,.47,"trait",.27)],
    5: [(0,.21,"tissu",-.16), (2,.38,"touche",.36), (3,.42,"tissu",.4), (6,.57,"cran",-.2), (8,.28,"air",-.17)],
    6: [(0,.15,"page",-.46), (2,.55,"signe",.23), (3,.53,"clip",-.29), (4,.37,"trait",.39), (8,.44,"glisse",.4)],
    7: [(0,.19,"cran",.23), (2,.63,"roue",-.24), (5,.33,"tissu",-.29), (7,.48,"cran",.31), (8,.23,"page",-.34)],
    8: [(0,.35,"page",-.22), (2,.33,"duo",.3), (3,.49,"touche",.25), (4,.26,"glisse",-.36), (8,.59,"clip",.14)],
    9: [(0,.4,"air",.35), (2,.22,"air",.42), (4,.38,"pose",-.2), (6,.42,"craie",.22), (8,.35,"air",-.42)],
    10: [(0,.13,"glisse",.3), (1,.28,"glisse",-.36), (4,.46,"page",.21), (8,.52,"trait",.24)],
    11: [(0,.23,"pli",.12), (2,.21,"liasse",-.37), (3,.47,"pose",.35), (4,.58,"trait",.33), (7,.33,"glisse",-.36)],
    12: [(0,.41,"touche",-.12), (1,.28,"roue",.36), (3,.26,"touche",-.33), (3,.62,"touche",.16), (8,.48,"signe",.23)],
    13: [(0,.15,"tissu",.21), (2,.34,"duo",-.38), (3,.57,"signe",.31), (5,.43,"glisse",.35), (8,.36,"air",-.3)],
    14: [(0,.17,"gomme",.41), (1,.35,"duo",-.4), (4,.41,"pli",-.14), (6,.51,"trait",.27), (8,.39,"cran",.22)],
    15: [(0,.34,"clip",.31), (1,.25,"liasse",.42), (2,.45,"cran",-.25), (5,.46,"trait",.23), (8,.36,"page",-.3)],
    16: [(0,.25,"clip",.23), (1,.35,"duo",-.27), (5,.4,"pli",.14), (8,.33,"glisse",.22)],
    17: [(0,.31,"clip",.43), (0,.55,"clip",-.43), (2,.28,"signe",.2), (6,.37,"gomme",-.31), (7,.42,"glisse",.36)],
    18: [(0,.17,"cran",.26), (2,.52,"tissu",.39), (3,.72,"tissu",-.24), (5,.31,"page",.24), (7,.37,"trait",.16)],
    19: [(0,.2,"signe",.29), (3,.15,"trait",-.21), (3,.64,"signe",.27), (5,.42,"craie",.21), (8,.38,"page",-.21)],
    20: [(0,.18,"touche",.25), (1,.42,"trait",.33), (7,.37,"glisse",.36)],
    21: [(0,.21,"liasse",.25), (2,.53,"craie",-.26), (3,.59,"craie",.24), (6,.44,"trait",-.27), (7,.47,"pli",-.4)],
    22: [(0,.39,"touche",-.22), (1,.34,"touche",-.31), (2,.27,"signe",.41), (4,.12,"liasse",.29), (6,.4,"page",.36), (7,.59,"pose",.24)],
    23: [(0,.19,"air",.39), (1,.34,"duo",.41), (2,.53,"trait",.28), (3,.35,"trait",-.37), (6,.53,"gomme",-.19), (7,.45,"pli",.22)],
    24: [(0,.2,"rouleau",.13), (2,.44,"pose",.31), (3,.33,"pli",-.38), (4,.26,"rouleau",-.23), (5,.59,"pose",.42), (8,.54,"clip",.22)],
    25: [(0,.32,"glisse",-.19), (3,.23,"liasse",.23), (4,.43,"duo",.36), (5,.37,"craie",.14), (7,.49,"trait",-.24)],
    26: [(0,.14,"tissu",.27), (1,.4,"clip",-.16), (3,.18,"liasse",-.38), (4,.53,"signe",.26), (8,.34,"pli",.17)],
    27: [(0,.1,"rouleau",.21), (2,.27,"roue",.4), (4,.28,"cran",.18), (5,.22,"roue",-.32), (5,.6,"rouleau",.24), (7,.41,"page",-.22)],
    28: [(0,.12,"air",-.32), (1,.43,"air",.29), (5,.32,"page",-.21), (6,.29,"liasse",.28), (8,.5,"glisse",-.31)],
    29: [(0,.14,"roue",.32), (3,.43,"signe",.17), (4,.35,"pli",-.42), (5,.31,"roue",-.39), (7,.42,"page",.24)],
    30: [(0,.17,"rouleau",-.26), (2,.34,"roue",.24), (4,.53,"cran",.29), (5,.44,"craie",-.26), (7,.36,"pli",.35)],
    31: [(0,.2,"trait",.31), (4,.38,"page",-.23), (5,.41,"trait",-.33), (6,.34,"clip",.23), (8,.35,"glisse",-.27)],
    32: [(0,.24,"air",.27), (2,.77,"pose",-.18), (4,.34,"glisse",-.24), (6,.27,"signe",-.39), (6,.57,"signe",.39), (7,.43,"page",.29)],
    33: [(0,.17,"glisse",.33), (2,.25,"liasse",-.23), (3,.55,"cran",-.26), (4,.36,"craie",.18), (6,.43,"trait",.24), (7,.28,"page",-.21)],
    34: [(0,.23,"pli",.18), (2,.19,"liasse",.38), (2,.56,"liasse",-.38), (4,.36,"duo",.21), (5,.54,"trait",.33), (6,.38,"pli",-.15)],
    35: [(0,.35,"trait",.27), (1,.26,"clip",-.34), (1,.56,"clip",.34), (6,.4,"pose",-.25), (7,.42,"glisse",.32)],
    36: [(0,.24,"page",-.18), (5,.33,"trait",.16), (7,.38,"craie",-.24)],
    37: [(0,.14,"touche",-.36), (0,.33,"touche",0), (0,.51,"touche",.36), (3,.54,"clip",.18), (5,.21,"touche",-.28), (5,.55,"signe",.24)],
    38: [(0,.28,"liasse",.39), (1,.22,"signe",-.23), (1,.52,"signe",.23), (4,.24,"liasse",-.39), (5,.41,"glisse",.23), (8,.36,"pli",-.25)],
    39: [(0,.32,"cran",-.26), (2,.28,"clip",.32), (4,.34,"glisse",.42), (5,.31,"glisse",-.42), (6,.46,"pli",.29), (8,.37,"page",-.19)],
    40: [(0,.4,"roue",.21), (4,.38,"duo",-.27), (6,.42,"pose",.11), (7,.29,"rouleau",.33), (8,.39,"air",-.18)],
    41: [(0,.41,"signe",.22), (1,.34,"signe",-.14), (2,.3,"liasse",.37), (5,.24,"cran",-.31), (5,.61,"roue",.41), (8,.44,"pli",.2)],
    42: [(0,.21,"glisse",-.29), (3,.41,"page",-.31), (4,.37,"glisse",-.43), (5,.28,"duo",.31), (8,.5,"trait",.23)],
    43: [(0,.12,"pose",-.39), (0,.3,"pose",.05), (0,.47,"pose",.37), (2,.28,"liasse",-.36), (3,.3,"pli",.21), (7,.41,"duo",.38)],
    44: [(0,.29,"air",.19), (5,.51,"trait",-.18), (6,.33,"duo",.32), (7,.46,"craie",.26), (8,.4,"glisse",-.27)],
    45: [(0,.23,"air",.35), (1,.38,"page",-.18), (3,.23,"liasse",.38), (4,.43,"cran",.41), (5,.51,"trait",-.22), (7,.35,"duo",.36)],
    46: [(0,.19,"pose",.34), (1,.24,"liasse",-.4), (3,.41,"clip",-.12), (4,.38,"page",.29), (7,.5,"pose",-.26), (8,.37,"pli",.3)],
}

# Plages de retenue supplémentaires, y compris si une voix subsiste.
QUIET = {1:{3,5}, 3:{4,5}, 7:{3}, 8:{1}, 10:{3,7}, 16:{4},
         20:{2,3,4,5}, 23:{5}, 25:{1}, 28:{2}, 31:{3}, 32:{3},
         36:{1,2,3,4,6,8}, 40:{2,3}, 44:{1,2,3,4,9}}

# Frictions filtrées : durée, centre spectral approximatif et densité des plis.
TEXTURES = {
    "air": (.44,420,0), "tissu": (.53,780,3), "glisse": (.36,1000,2),
    "page": (.29,1750,5), "trait": (.42,2400,4), "gomme": (.43,1160,8),
    "craie": (.36,1970,10), "plume": (.16,2850,3), "rabat": (.17,1580,6),
    "grain": (.08,1860,3), "rouleau": (.71,990,18),
}
# Objets secs : durée, résonance amortie du matériau et part de frottement.
TAPS = {"touche": (.062,560,.68), "pose": (.19,156,.72),
        "clip": (.11,680,.57), "cran": (.091,335,.43)}
# Un geste associe plusieurs grains : délai, matière, gain relatif, position.
GESTURES = {
    "duo": [(0,"page",.75,-1),(.24,"page",.65,1)],
    "signe": [(0,"plume",.74,-.45),(.12,"plume",.5,.1),(.25,"plume",.81,1)],
    "liasse": [(0,"rabat",.65,-1),(.13,"rabat",.74,-.22),
               (.24,"rabat",.63,.37),(.33,"rabat",.58,1)],
    "pli": [(0,"page",.79,-.56),(.16,"rabat",.82,1),(.25,"pose",.43,1)],
    "roue": [(0,"glisse",.58,.22)] + [
        (offset,"cran",.62-i*.075,i*.4-1)
        for i,offset in enumerate([.01,.108,.19,.25,.30,.34])],
    "rouleau": [(0,"rouleau",.79,.15),(.56,"page",.65,1)],
    "clip": [(0,"grain",.59,-.34),(.079,"clip",.79,1)],
    "pose": [(0,"rabat",.49,.38),(.092,"pose",.89,1)],
}
# Pas de ponctuation systématique sur une coupe franche.
TRANSITIONS = {"wipe":"glisse", "iris":"air", "page":"page",
               "slide":"tissu", "shutter":"rabat", "flash":"grain"}


def smooth_noise(rng, length, hz):
    """Souffle à bande limitée par deux lissages de largeurs différentes."""
    radius = max(3, round(.46*RATE/hz))
    data = rng.standard_normal(length + 4*radius)

    def smooth(width):
        kernel = np.hanning(2*width + 1)
        return np.convolve(data, kernel/kernel.sum(), mode="same")

    band = (smooth(radius//2) - smooth(radius*2))[2*radius:-2*radius]
    return band / (np.std(band) + 1e-10)


def synth(name, rng, speed):
    """Bruits brefs exclusivement, sans ton continu, voix ou sonnerie."""
    tap = name in TAPS
    seconds, frequency, amount = (TAPS if tap else TEXTURES)[name]
    n = int(seconds*RATE/speed)
    t = np.arange(n) / RATE
    u = t * RATE / n
    frequency *= speed*rng.uniform(.89,1.1)
    if tap:
        wood = np.zeros(n)
        for ratio, level, decay in [(1,.7,6), (1.59,.48,10), (2.91,.25,17)]:
            wood += level*np.sin(2*math.pi*t*frequency*ratio)*np.exp(-decay*u)
        sound = wood + amount*smooth_noise(rng,n,frequency*3)*np.exp(-10*u)
        sound *= (1-np.exp(-97*u))*(1-u)**2
    else:
        # Deux bandes dont le rapport évolue avec la vitesse du geste.
        soft = smooth_noise(rng,n,frequency*.64)
        hard = smooth_noise(rng,n,frequency*1.52)
        bow = np.sin(np.pi*u)
        sound = (soft*(1-u) + hard*(.15+.74*u)) * bow**1.45
        if amount:
            shape = np.interp(u, np.linspace(0,1,amount+3), rng.uniform(.26,1,amount+3))
            grain = np.sin(np.pi*(u*amount+(.41 if name=="rouleau" else u*u)))
            sound *= shape*(.32+.68*grain**2)
    return sound / max(1e-8, np.max(np.abs(sound)))


def add(track, offset, gesture, rng, pan, volume, speed=1):
    for delay, name, strength, side in GESTURES.get(gesture, [(0,gesture,1,1)]):
        start = round((offset + delay/speed)*RATE)
        if start >= len(track):
            break
        audio = synth(name, rng, speed*rng.uniform(.93,1.07))[:len(track)-start]
        # Les frottements balayent la largeur utile. Les objets secs restent fixes.
        balance = pan*side
        if name in TEXTURES:
            balance = np.linspace(-balance*.39,balance,len(audio))
        audio *= volume*strength
        track[start:start+len(audio),0] += audio*np.sqrt(.5-.5*balance)
        track[start:start+len(audio),1] += audio*np.sqrt(.5+.5*balance)


def render(number, timeline, output):
    duration = float(timeline["duration"])
    if not math.isfinite(duration) or duration <= 0:
        raise ValueError("Durée non valide")
    track = np.zeros((round(RATE*duration),2), dtype=np.float32)
    previous = 0
    for pos, shot in enumerate(timeline["shots"]):
        i = int(shot.get("i",pos))
        start, stop = (round(float(shot[k])*RATE) for k in ("start","stop"))
        if not (previous <= start < stop <= len(track)):
            raise ValueError(f"Vérifier le minutage du plan {i}")
        previous = stop
        if not str(shot.get("text") or "").strip() or i in QUIET.get(number,()):
            continue
        # Le tampon est borné au plan. Aucun résidu dans un silence ou l’affiche.
        block = track[start:stop]
        rng = np.random.default_rng([number,i])
        transition = TRANSITIONS.get(shot.get("transition"))
        if pos and transition:
            side = (-1 if (number+i)%2 else 1)*rng.uniform(.24,.5)
            add(block, .012, transition, rng, side, rng.uniform(.22,.37), 1.48)
        for index, fraction, gesture, pan in SCORE[number]:
            if index == i:
                add(block, fraction*len(block)/RATE, gesture, rng, pan,
                    rng.uniform(.72,.93), rng.uniform(.93,1.08))
        # Bord doux en cas de recalage très court.
        fade = min(round(.014*RATE), len(block)//2)
        if fade:
            ramp = np.sin(np.linspace(0,math.pi/2,fade))**2
            block[:fade] *= ramp[:,None]
            block[-fade:] *= ramp[::-1,None]

    loudest = float(np.max(np.abs(track), initial=0))
    if loudest:
        track *= (32767*PEAK/loudest)
    with wave.open(str(output),"wb") as stream:
        stream.setparams((2,2,RATE,len(track),"NONE","not compressed"))
        stream.writeframes(np.rint(track).astype("<i2").tobytes())


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("episode", type=int, choices=range(1,47), metavar="01–46")
    cli.add_argument("timeline", type=Path)
    cli.add_argument("output", type=Path)
    args = cli.parse_args()
    render(args.episode, json.loads(args.timeline.read_text(encoding="utf-8")), args.output)
