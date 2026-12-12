#!/usr/bin/env python3
"""AKTE 10 v4 (« الأرض للطبيب ») — mixage final STÉRÉO hybride (Instagram Reels + foley naturel).

Assemble :
  - Voix de l'auteur (`voice.wav`, ~−15 LUFS) strictement au centre mono (`C`).
  - Musique stéréo ElevenLabs (`out/son/music.mp3`) calibrée à −23 dBFS RMS, ducking sidechain
    fluide −8 dB quand la voix parle, micro `tape_stop` pitch-drop sur `TAPE_STOPS`, fade-out final
    2,2 s, et coupure stricte `−∞ dB` sur `MUSIC_SILENCE` (`b11@end` -> `b12-0.05`).
  - Bruitages MP3 (`out/son/*.mp3`), **normalisés au pic 0 dBFS** (indispensable notamment pour
    `boom_twist.mp3` dont le pic brut est −18,0 dBFS), placés en stéréo puissance constante,
    sweeps `L↔R` ou wide Haas 23 ms, avec option `rate`, `lpf` et ducking de traîne `duck_after`.
  - 8 briques synthétisées en NumPy pur (`sub_drop_pure` 85→28 Hz + harmoniques `tanh` 100–220 Hz
    pour HP iPhone, `tape_stop`, `pop_soft`, `glint_chime`, `clock_tick`, `counter_click`,
    `stone_pop`, `heartbeat_low`).
  - Silence numérique TOTAL (`−∞ dB`) imposé sur `TOTAL_SILENCE` (`38,88 -> 41,15 s`).
  - Auto-vérification intégrée : SNR total stéréo voix vs fond par beat (`b1..b21`, cible ≥ 9 dB)
    et vérification du niveau maximal sur `38,95 -> 41,10 s`.
  - Masterisation `ffmpeg loudnorm` 2 passes (`−14 LUFS`, crête `−1,5 dBTP`), puis remux
    `-c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart`.

Usages (depuis sketch-video/) :
  python3 videos/akte-hamm-erbe/son/mixage.py <video.mp4> <sortie.mp4>
  python3 videos/akte-hamm-erbe/son/mixage.py --check-cues
  python3 videos/akte-hamm-erbe/son/mixage.py --audio-only <sortie.wav> [duree_s]
"""

import argparse
import json
import os
import re
import subprocess
import sys
import wave
import numpy as np

EP = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SON_DIR = os.path.dirname(os.path.abspath(__file__))
SND = os.path.join(EP, "out", "son")
SR = 48000

sys.path.insert(0, SON_DIR)
from plan_bruitages import MUSIC_SILENCE, PAN, P, SYNTH, TAPE_STOPS, TOTAL_SILENCE, WIDE


def db(x: float) -> float:
    return 10.0 ** (x / 20.0)


def _norm_word(w: str) -> str:
    # Aligné sur engine/runtime.js (suppression diacritiques arabes, tatweel et ponctuation)
    s = re.sub(r"[\u0640\u064B-\u065F\u0670]", "", str(w).lower())
    s = s.replace("أ", "ا").replace("إ", "ا").replace("آ", "ا").replace("ى", "ي").replace("ة", "ه")
    s = re.sub(r"[^\w\u0600-\u06FF]+", "", s)
    return s


def load_timings() -> tuple[dict, list]:
    beats_txt = open(os.path.join(EP, "beats.js"), encoding="utf-8").read()
    tim_txt = open(os.path.join(EP, "timings.js"), encoding="utf-8").read()
    m = re.search(r"window\.TIMINGS\s*=\s*(\{.*\})\s*;", tim_txt, re.S)
    if not m:
        raise RuntimeError("Impossible de lire window.TIMINGS dans timings.js")
    tim = json.loads(m.group(1))
    bmap = {}
    for bm in re.finditer(r'\[\s*"([^"]+)"\s*,\s*"((?:\\.|[^"\\])*)"\s*\]', beats_txt):
        bmap[bm.group(1)] = json.loads('"' + bm.group(2) + '"')
    by_id = {}
    ordered = []
    for b in tim["beats"]:
        bid = b["id"]
        if bid not in bmap:
            raise RuntimeError(f"Beat {bid!r} présent dans timings.js mais absent de beats.js")
        text = bmap[bid]
        words = [w for w in text.strip().split() if w]
        if len(words) != len(b["words"]):
            raise RuntimeError(f"Beat {bid!r}: {len(words)} mots dans beats.js != {len(b['words'])} dans timings.js")
        entry = {
            "id": bid,
            "start": float(b["start"]),
            "end": float(b["end"]),
            "text": text,
            "words_txt": words,
            "words": [(float(a), float(c)) for a, c in b["words"]],
        }
        by_id[bid] = entry
        ordered.append(entry)
    return {"by_id": by_id, "duration": float(tim["duration"])}, ordered


def parse_cue(cue: str, tm: dict) -> float:
    s = str(cue).strip()
    off = 0.0
    while not re.fullmatch(r"[+-]?\d*\.?\d+", s):
        m = re.match(r"^(.+?)([+-]\d*\.?\d+)$", s)
        if not m:
            break
        off += float(m.group(2))
        s = m.group(1)
    if re.fullmatch(r"[+-]?\d*\.?\d+", s):
        return float(s) + off
    if "@" in s:
        bid, word = s.split("@", 1)
    else:
        bid, word = s, None
    beat = tm["by_id"].get(bid)
    if beat is None:
        raise KeyError(f"cue {cue!r} : beat {bid!r} introuvable dans beats.js/timings.js")
    if not word:
        return beat["start"] + off
    if word == "end":
        return beat["end"] + off
    if word.isdigit():
        idx = int(word)
        if idx < 0 or idx >= len(beat["words"]):
            raise IndexError(f"cue {cue!r} : index mot {idx} hors plage sur {bid}")
        return beat["words"][idx][0] + off
    q = _norm_word(word)
    for i, w in enumerate(beat["words_txt"]):
        if q and q in _norm_word(w):
            return beat["words"][i][0] + off
    raise KeyError(f"cue {cue!r} : mot {word!r} absent du beat {bid} ({beat['text']!r})")


def collect_all_cues() -> list[str]:
    raw = (
        {e["at"] for e in P}
        | {e["until"] for e in P if e.get("until")}
        | {e["duck_after"] for e in P if e.get("duck_after")}
        | {e["at"] for e in SYNTH}
        | {e["duck_after"] for e in SYNTH if e.get("duck_after")}
        | {MUSIC_SILENCE[0], MUSIC_SILENCE[1]}
        | {TOTAL_SILENCE[0], TOTAL_SILENCE[1]}
        | {ts[0] for ts in TAPE_STOPS}
        | {ts[1] for ts in TAPE_STOPS}
    )
    return sorted(raw)


def resolve_cues(tm: dict, use_playwright: bool = False) -> dict[str, float]:
    cues = collect_all_cues()
    if use_playwright:
        non_zero = [c for c in cues if c != "0"]
        r = subprocess.run(
            ["node", "tools/cuetimes.mjs", os.path.join(EP, "index.html")] + non_zero,
            capture_output=True,
            text=True,
            check=True,
        )
        T = dict(json.loads(r.stdout.strip().splitlines()[-1]))
        T["0"] = 0.0
        return T
    return {c: round(parse_cue(c, tm), 4) for c in cues}


def verify_plan(check_files: bool = True) -> tuple[dict, dict, list]:
    tm, beats = load_timings()
    T = resolve_cues(tm, use_playwright=False)
    missing_mp3 = sorted({e["s"] for e in P if not os.path.exists(os.path.join(SND, e["s"] + ".mp3"))})
    if check_files and missing_mp3:
        raise FileNotFoundError(f"MP3 manquants dans {SND}: {', '.join(missing_mp3)}")
    fah_count = sum(1 for e in P if e["s"].startswith("fahhh"))
    assert fah_count <= 2, f"Trop d'occurrences fahhh ({fah_count} > 2 max)"
    ts0, ts1 = T[TOTAL_SILENCE[0]], T[TOTAL_SILENCE[1]]
    assert ts1 > ts0 + 2.0, f"Fenêtre silence décès trop courte: {ts0:.2f} -> {ts1:.2f}"
    for e in P:
        st = T[e["at"]] + e.get("off", 0.0)
        assert not (ts0 <= st < ts1), f"SFX {e['s']} démarre dans le silence décès ({st:.2f}s)"
        assert "vib" not in e["s"].lower(), f"Vibreur interdit: {e['s']}"
    for e in SYNTH:
        st = T[e["at"]] + e.get("off", 0.0)
        assert not (ts0 <= st < ts1), f"SYNTH {e['kind']} démarre dans le silence décès ({st:.2f}s)"
    return tm, T, beats


def load_audio(path: str, ch: int = 1) -> np.ndarray:
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", path, "-ac", str(ch), "-ar", str(SR), "-f", "f32le", "-"],
        capture_output=True,
        check=True,
    ).stdout
    x = np.frombuffer(raw, np.float32).copy()
    return x.reshape(-1, ch).T if ch > 1 else x


def resample_rate(x: np.ndarray, rate: float) -> np.ndarray:
    if abs(rate - 1.0) < 1e-3 or len(x) < 4:
        return x
    new_len = max(4, int(round(len(x) / rate)))
    pos = np.linspace(0.0, len(x) - 1, new_len, dtype=np.float64)
    return np.interp(pos, np.arange(len(x), dtype=np.float64), x).astype(np.float32)


def lowpass_fir(x: np.ndarray, cutoff_hz: float, taps: int = 63) -> np.ndarray:
    fc = np.clip(cutoff_hz / SR, 0.002, 0.48)
    n = np.arange(taps) - (taps - 1) / 2.0
    h = np.sinc(2.0 * fc * n) * np.hanning(taps)
    h /= np.sum(h) + 1e-12
    return np.convolve(x, h.astype(np.float32), mode="same").astype(np.float32)


def bandpass_fir(x: np.ndarray, f_lo: float, f_hi: float, taps: int = 95) -> np.ndarray:
    return lowpass_fir(x, f_hi, taps) - lowpass_fir(x, f_lo, taps)


def shape_env(x: np.ndarray, fin: float = 0.006, fade: float | None = None) -> np.ndarray:
    y = x.astype(np.float32, copy=True)
    if fin and fin > 0:
        k = min(len(y), max(1, int(fin * SR)))
        y[:k] *= np.linspace(0.0, 1.0, k, dtype=np.float32)
    if fade and fade > 0:
        k = min(len(y), max(1, int(fade * SR)))
        y[-k:] *= np.linspace(1.0, 0.0, k, dtype=np.float32)
    return y


def apply_tail_duck(x: np.ndarray, st: float, duck_at: float | None, duck_db: float = -6.0, ramp_s: float = 0.09) -> np.ndarray:
    if duck_at is None:
        return x
    y = x.copy()
    t_abs = st + np.arange(len(y), dtype=np.float32) / SR
    alpha = np.clip((t_abs - duck_at) / max(0.01, ramp_s), 0.0, 1.0)
    y *= (1.0 - alpha) + alpha * db(duck_db)
    return y


def pan_gains(p):
    a = (np.clip(p, -1.0, 1.0) + 1.0) * (np.pi / 4.0)
    return np.cos(a).astype(np.float32), np.sin(a).astype(np.float32)


# --- Synthèse NumPy pure des briques de `plan_bruitages.py` (normalisées à 0 dBFS crête) ---
_RNG = np.random.default_rng(10)


def synth_sub_drop_pure(dur: float = 0.80) -> np.ndarray:
    n = max(16, int(dur * SR))
    tt = np.arange(n, dtype=np.float64) / SR
    f0, f1 = 85.0, 28.0
    freq = f0 * (f1 / f0) ** np.clip(tt / max(0.15, dur * 0.85), 0.0, 1.0)
    phase = 2.0 * np.pi * np.cumsum(freq) / SR
    fund = np.sin(phase) * np.exp(-tt / (dur * 0.42))
    att = np.minimum(1.0, 0.5 - 0.5 * np.cos(np.pi * np.minimum(tt / 0.006, 1.0)))
    fund *= att
    # Saturation douce passe-bande 100–220 Hz pour traduction nette sur haut-parleur iPhone
    harm = np.tanh(2.8 * fund).astype(np.float32)
    harm = bandpass_fir(harm, 100.0, 220.0, taps=127)
    harm /= np.max(np.abs(harm)) + 1e-9
    # Micro-transient grave d'impact (18 ms)
    punch = lowpass_fir((_RNG.standard_normal(n) * np.exp(-tt / 0.008)).astype(np.float32), 180.0, taps=63)
    punch /= np.max(np.abs(punch)) + 1e-9
    y = fund.astype(np.float32) + db(-7.0) * harm + db(-11.0) * punch
    y = shape_env(y, fin=0.004, fade=min(0.12, dur * 0.18))
    return y / (np.max(np.abs(y)) + 1e-9)


def synth_pop_soft(pitch: float = 1.0) -> np.ndarray:
    dur = 0.09
    n = int(dur * SR)
    tt = np.arange(n, dtype=np.float64) / SR
    u = np.clip(tt / 0.055, 0.0, 1.0)
    freq = pitch * np.where(u < 0.42, 290.0 + (760.0 - 290.0) * (u / 0.42), 760.0 + (480.0 - 760.0) * ((u - 0.42) / 0.58))
    ph = 2.0 * np.pi * np.cumsum(freq) / SR
    env = np.minimum(1.0, tt / 0.004) * np.exp(-np.maximum(0.0, tt - 0.004) / 0.017)
    y = (np.sin(ph) + db(-16.0) * np.sin(2.0 * ph)) * env
    y = y.astype(np.float32) - lowpass_fir(y.astype(np.float32), 170.0, taps=95)
    y = shape_env(y, fin=0.002, fade=0.015)
    return y / (np.max(np.abs(y)) + 1e-9)


def synth_glint_chime(dur: float = 0.55) -> np.ndarray:
    n = max(16, int(dur * SR))
    tt = np.arange(n, dtype=np.float64) / SR
    freqs = (2093.0, 2637.0, 3136.0, 4186.0)
    gains = (0.0, -4.0, -8.5, -15.0)
    taus = (dur * 0.36, dur * 0.31, dur * 0.25, dur * 0.18)
    y = np.zeros(n, dtype=np.float64)
    for f, gd, tau in zip(freqs, gains, taus):
        y += db(gd) * np.sin(2.0 * np.pi * f * tt) * np.exp(-tt / max(0.03, tau))
    y *= 1.0 - 0.14 * np.sin(2.0 * np.pi * 11.0 * tt)
    y *= np.minimum(1.0, tt / 0.012)
    y = shape_env(y.astype(np.float32), fin=0.006, fade=min(0.10, dur * 0.22))
    return y / (np.max(np.abs(y)) + 1e-9)


def synth_clock_tick(tone: str = "tic", dur: float = 0.075) -> np.ndarray:
    n = max(16, int(dur * SR))
    tt = np.arange(n, dtype=np.float64) / SR
    nz = (_RNG.standard_normal(n) * np.exp(-tt / 0.0032)).astype(np.float32)
    if tone == "tic":
        hi = bandpass_fir(nz, 1750.0, 3900.0, taps=63)
        wood = np.sin(2.0 * np.pi * 540.0 * tt) * np.exp(-tt / 0.009)
    else:
        hi = bandpass_fir(nz, 1300.0, 3050.0, taps=63)
        wood = np.sin(2.0 * np.pi * 410.0 * tt) * np.exp(-tt / (0.007 if tone == "tac_final" else 0.011))
    hi /= np.max(np.abs(hi)) + 1e-9
    y = hi + 0.52 * wood.astype(np.float32)
    y = shape_env(y, fin=0.001, fade=min(0.012, dur * 0.35))
    return y / (np.max(np.abs(y)) + 1e-9)


def synth_counter_click(pitch_jitter: float = 1.0) -> np.ndarray:
    n = int(0.026 * SR)
    tt = np.arange(n, dtype=np.float64) / SR
    nz = (_RNG.standard_normal(n) * np.exp(-tt / 0.0018)).astype(np.float32)
    hi = bandpass_fir(nz, 2400.0 * pitch_jitter, min(6800.0, 4900.0 * pitch_jitter), taps=47)
    y = shape_env(hi, fin=0.0006, fade=0.006)
    return y / (np.max(np.abs(y)) + 1e-9)


def synth_stone_pop(semitones: float = 0.0) -> np.ndarray:
    ratio = 2.0 ** (semitones / 12.0)
    n = int(0.11 * SR)
    tt = np.arange(n, dtype=np.float64) / SR
    freq = ratio * (260.0 + (115.0 - 260.0) * np.clip(tt / 0.035, 0.0, 1.0))
    body = np.sin(2.0 * np.pi * np.cumsum(freq) / SR) * np.exp(-tt / 0.018)
    nz = (_RNG.standard_normal(n) * np.exp(-tt / 0.0045)).astype(np.float32)
    snap = bandpass_fir(nz, 880.0 * ratio, 2300.0 * ratio, taps=63)
    snap /= np.max(np.abs(snap)) + 1e-9
    y = body.astype(np.float32) + 0.58 * snap
    y = shape_env(y, fin=0.0012, fade=0.018)
    return y / (np.max(np.abs(y)) + 1e-9)


def synth_heartbeat_low() -> np.ndarray:
    dur = 0.78
    n = int(dur * SR)
    y = np.zeros(n, dtype=np.float64)
    for t0, f_hi, f_lo, amp in ((0.0, 62.0, 38.0, 1.0), (0.24, 70.0, 42.0, 0.78)):
        i0 = int(t0 * SR)
        ln = int(0.24 * SR)
        tt = np.arange(ln, dtype=np.float64) / SR
        freq = f_hi + (f_lo - f_hi) * np.clip(tt / 0.14, 0.0, 1.0)
        pulse = np.sin(2.0 * np.pi * np.cumsum(freq) / SR) * np.minimum(1.0, tt / 0.014) * np.exp(-tt / 0.058)
        y[i0 : i0 + ln] += amp * pulse
    yf = lowpass_fir(y.astype(np.float32), 140.0, taps=127)
    # Légère 2e harmonique subtile pour rester lisible sur écouteurs/mobile
    yf = yf + 0.18 * bandpass_fir(np.tanh(2.0 * yf).astype(np.float32), 95.0, 170.0, taps=127)
    yf = shape_env(yf, fin=0.008, fade=0.06)
    return yf / (np.max(np.abs(yf)) + 1e-9)


def apply_music_tape_stop(mus: np.ndarray, i0: int, i1: int, v_min: float, mute_after: int) -> None:
    ln = i1 - i0
    if ln <= 16 or i0 < 0 or i1 >= mus.shape[1]:
        return
    u = np.linspace(0.0, 1.0, ln, dtype=np.float64)
    vel = v_min + (1.0 - v_min) * ((1.0 - u) ** 2.4)
    pos = np.clip(i0 + np.cumsum(vel), 0.0, mus.shape[1] - 1.0)
    idx = np.arange(mus.shape[1], dtype=np.float64)
    env_out = shape_env(np.ones(ln, dtype=np.float32), fin=0.006, fade=0.022)
    for ch in (0, 1):
        seg = np.interp(pos, idx, mus[ch].astype(np.float64)).astype(np.float32)
        dark = lowpass_fir(seg, 650.0, taps=63)
        blend = (u ** 1.6).astype(np.float32)
        mus[ch, i0:i1] = ((1.0 - blend) * seg + blend * dark) * env_out
    if mute_after > 0:
        m_end = min(mus.shape[1], i1 + mute_after)
        mus[:, i1:m_end] = 0.0
        fi = min(mus.shape[1] - m_end, int(0.035 * SR))
        if fi > 0:
            mus[:, m_end : m_end + fi] *= np.linspace(0.0, 1.0, fi, dtype=np.float32)


def render_mix(total_s: float, use_playwright: bool = False) -> tuple[np.ndarray, list, dict]:
    tm, T, beats = verify_plan(check_files=True)
    if use_playwright:
        T = resolve_cues(tm, use_playwright=True)
    os.makedirs(SND, exist_ok=True)
    with open(os.path.join(SND, "cuetimes.json"), "w", encoding="utf-8") as fh:
        json.dump(T, fh, ensure_ascii=False, indent=1)

    n_tot = int(round(total_s * SR))
    t_axis = np.arange(n_tot, dtype=np.float32) / SR

    # --- 1. Voix au centre mono ---
    v = load_audio(os.path.join(EP, "voice.wav"), ch=1)
    vv = np.pad(v, (0, max(0, n_tot - len(v))))[:n_tot]
    vl = vv * np.float32(0.70710678)
    vr = vv * np.float32(0.70710678)

    # --- 2. Musique stéréo : ≈ −23 dBFS RMS, sidechain −8 dB sous la voix ---
    mus_path = os.path.join(SND, "music.mp3")
    if not os.path.exists(mus_path):
        raise FileNotFoundError(f"Musique absente : {mus_path} (lancer python3 videos/akte-hamm-erbe/son/musique.py)")
    mus = load_audio(mus_path, ch=2)
    # Détection de la fin utile avant le fade-out naturel éventuel du MP3,
    # puis extension musicale fluide par crossfade égal-puissance (xf = 1,5 s) sur les 8 dernières secondes utiles.
    blk = int(0.10 * SR)
    n_blk = mus.shape[1] // blk
    if n_blk > 0:
        blk_rms = np.sqrt(np.mean(mus[:, : n_blk * blk].reshape(2, n_blk, blk) ** 2, axis=(0, 2)) + 1e-15)
        blk_db = 20.0 * np.log10(blk_rms)
        active_db = blk_db[blk_db > -45.0]
        med_db = float(np.median(active_db)) if len(active_db) else -20.0
        above = np.nonzero(blk_db >= med_db - 6.0)[0]
        useful_end = (
            min(mus.shape[1], max(int(0.5 * SR), int((above[-1] + 1) * blk - int(0.15 * SR))))
            if len(above)
            else mus.shape[1]
        )
    else:
        useful_end = mus.shape[1]
    if useful_end < n_tot:
        base = mus[:, :useful_end]
        tail_n = min(int(round(8.0 * SR)), base.shape[1])
        tail = base[:, -tail_n:]
        xf = min(int(round(1.5 * SR)), tail_n // 3)
        ext = base
        if xf > 4:
            theta = np.linspace(0.0, np.pi / 2.0, xf, dtype=np.float32)
            fade_o = np.cos(theta)
            fade_i = np.sin(theta)
            while ext.shape[1] < n_tot:
                ext = np.concatenate(
                    [ext[:, :-xf], ext[:, -xf:] * fade_o + tail[:, :xf] * fade_i, tail[:, xf:]],
                    axis=1,
                )
        else:
            while ext.shape[1] < n_tot:
                ext = np.concatenate([ext, tail], axis=1)
        mus = ext[:, :n_tot]
    else:
        mus = mus[:, :n_tot]
    mus_pow = np.mean(mus ** 2, axis=0)
    active_m = mus_pow > (db(-45.0) ** 2)
    mus_rms = float(np.sqrt(np.mean(mus_pow[active_m]) if np.any(active_m) else np.mean(mus_pow)) + 1e-12)
    mus *= np.float32(db(-23.0) / mus_rms)

    hop = int(0.01 * SR)
    win = np.ones(hop * 4, dtype=np.float32) / (hop * 4)
    env = np.sqrt(np.convolve(vv ** 2, win, mode="same")[::hop] + 1e-12)
    act = (20.0 * np.log10(env) > -38.0).astype(np.float64)
    smooth = np.zeros_like(act)
    a_up = 1.0 - np.exp(-1.0 / 3.0)    # attaque fluide ~30 ms
    a_dn = 1.0 - np.exp(-1.0 / 28.0)   # relâche fluide ~280 ms
    for i in range(1, len(act)):
        smooth[i] = smooth[i - 1] + (act[i] - smooth[i - 1]) * (a_up if act[i] > smooth[i - 1] else a_dn)
    duck_gain = np.interp(np.arange(n_tot), np.arange(len(smooth)) * hop, db(-8.0) ** smooth).astype(np.float32)

    # Micro tape-stops sur la piste musicale
    for a, b, v_min, mute_s in TAPE_STOPS:
        apply_music_tape_stop(mus, int(T[a] * SR), int(T[b] * SR), v_min, int(mute_s * SR))

    # Coupure musique stricte b11 (fade-out achevé à MUSIC_SILENCE[0] = 38,43 s, reprise à b12-0.05 = 41,15 s)
    ms0, ms1, m_fo, m_fi = T[MUSIC_SILENCE[0]], T[MUSIC_SILENCE[1]], MUSIC_SILENCE[2], MUSIC_SILENCE[3]
    sil_mask = np.ones(n_tot, dtype=np.float32)
    fo_zone = (t_axis >= ms0 - m_fo) & (t_axis < ms0)
    sil_mask[fo_zone] = (ms0 - t_axis[fo_zone]) / max(0.01, m_fo)
    sil_mask[(t_axis >= ms0) & (t_axis < ms1)] = 0.0
    fi_zone = (t_axis >= ms1) & (t_axis < ms1 + m_fi)
    sil_mask[fi_zone] = (t_axis[fi_zone] - ms1) / max(0.01, m_fi)

    # Fade-out final 2,2 s
    fo_n = min(n_tot, int(2.2 * SR))
    if fo_n > 0:
        mus[:, -fo_n:] *= np.linspace(1.0, 0.0, fo_n, dtype=np.float32)

    ml = mus[0] * duck_gain * sil_mask
    mr = mus[1] * duck_gain * sil_mask

    # --- 3. Bus bruitages stéréo (MP3 normalisés au pic 0 dBFS + synthèses NumPy) ---
    sl = np.zeros(n_tot, dtype=np.float32)
    sr_ = np.zeros(n_tot, dtype=np.float32)

    def put_sfx(x: np.ndarray, st: float, gdb: float, pan: float = 0.0, sweep=None, wide: bool = False) -> None:
        if st < 0:
            skip = int(round(-st * SR))
            if skip >= len(x):
                return
            x = x[skip:]
            i0 = 0
        else:
            i0 = int(round(st * SR))
        if i0 >= n_tot or len(x) == 0:
            return
        i1 = min(n_tot, i0 + len(x))
        y = x[: i1 - i0] * np.float32(db(gdb))
        if wide:
            d = int(0.023 * SR)
            yr = np.concatenate([np.zeros(d, np.float32), y[:-d]]) if len(y) > d else y
            sl[i0:i1] += y * np.float32(0.75)
            sr_[i0:i1] += yr * np.float32(0.75)
            return
        if sweep is not None:
            p = np.linspace(sweep[0], sweep[1], len(y), dtype=np.float32)
            gl, gr = pan_gains(p)
        else:
            gl, gr = pan_gains(pan)
        sl[i0:i1] += y * gl
        sr_[i0:i1] += y * gr

    cache: dict[str, np.ndarray] = {}

    def get_mp3_norm(name: str) -> np.ndarray:
        if name not in cache:
            x = load_audio(os.path.join(SND, name + ".mp3"), ch=1)
            peak = float(np.max(np.abs(x)) + 1e-12)
            # Coupe le padding encodeur MP3 initial sous −50 dB relatif au pic du clip
            if name not in {"farm_breeze", "court_room", "riser_tension", "riser_short"}:
                nz = np.nonzero(np.abs(x) > peak * db(-50.0))[0]
                if len(nz):
                    x = x[nz[0] :]
            cache[name] = (x / (float(np.max(np.abs(x))) + 1e-9)).astype(np.float32)
        return cache[name]

    for e in P:
        name = e["s"]
        base = get_mp3_norm(name)
        if e.get("rate", 1.0) != 1.0:
            base = resample_rate(base, float(e["rate"]))
        st = T[e["at"]] + float(e.get("off", 0.0))
        src_i = int(round(float(e.get("src", 0.0)) * SR))
        body = base[src_i:] if src_i < len(base) else base
        ls = (T[e["until"]] - st) if e.get("until") else (float(e["dur"]) if e.get("dur") else len(body) / SR)
        if e.get("dur"):
            ls = min(ls, float(e["dur"]))
        ln = max(16, int(round(max(0.025, ls) * SR)))
        if len(body) < ln:
            xf = min(int(0.30 * SR), len(body) // 4)
            looped = body.copy()
            while len(looped) < ln:
                if xf > 4:
                    fade_o = np.linspace(1.0, 0.0, xf, dtype=np.float32)
                    fade_i = np.linspace(0.0, 1.0, xf, dtype=np.float32)
                    looped = np.concatenate([looped[:-xf], looped[-xf:] * fade_o + body[:xf] * fade_i, body[xf:]])
                else:
                    looped = np.concatenate([looped, body])
            body = looped
        seg = body[:ln]
        if e.get("lpf"):
            seg = lowpass_fir(seg, float(e["lpf"]), taps=63)
        seg = shape_env(seg, fin=float(e.get("fin", 0.006)), fade=e.get("fade"))
        if e.get("duck_after"):
            seg = apply_tail_duck(seg, st, T[e["duck_after"]], float(e.get("duck_db", -6.0)))
        put_sfx(
            seg,
            st,
            float(e["g"]),
            pan=float(e.get("pan", PAN.get(name, 0.0))),
            sweep=e.get("sweep"),
            wide=bool(e.get("wide", name in WIDE)),
        )

    for e in SYNTH:
        kind = e["kind"]
        st = T[e["at"]] + float(e.get("off", 0.0))
        gdb = float(e["g"])
        pan = float(e.get("pan", 0.0))
        duck_at = T[e["duck_after"]] if e.get("duck_after") else None
        duck_db = float(e.get("duck_db", -5.0))
        if kind == "sub_drop_pure":
            seg = apply_tail_duck(synth_sub_drop_pure(float(e.get("dur", 0.80))), st, duck_at, duck_db)
            put_sfx(seg, st, gdb, pan=pan)
        elif kind == "pop_soft":
            put_sfx(synth_pop_soft(float(e.get("pitch", 1.0))), st, gdb, pan=pan)
        elif kind == "glint_chime":
            seg = synth_glint_chime(float(e.get("dur", 0.55)))
            # Micro-stéréo 6 ms discrète autour du pan choisi
            d = int(0.006 * SR)
            gl, gr = pan_gains(pan)
            i0 = int(round(st * SR))
            i1 = min(n_tot, i0 + len(seg))
            if 0 <= i0 < i1:
                y = seg[: i1 - i0] * np.float32(db(gdb))
                yr = np.concatenate([np.zeros(d, np.float32), y[:-d]]) if len(y) > d else y
                sl[i0:i1] += y * gl
                sr_[i0:i1] += yr * gr
        elif kind == "clock_tick":
            seg = synth_clock_tick(str(e.get("tone", "tic")), float(e.get("dur", 0.075)))
            put_sfx(seg, st, gdb, pan=pan)
        elif kind == "counter_click":
            cnt = int(e.get("count", 6))
            dur = float(e.get("dur", 0.6))
            u = np.linspace(0.0, 1.0, cnt) ** 1.45  # ease-out décélérant
            for k, frac in enumerate(u):
                jitter = float(0.97 + 0.06 * (k / max(1, cnt - 1)))
                att_db = -1.5 if k < cnt - 1 else 0.5
                put_sfx(synth_counter_click(jitter), st + float(frac) * dur, gdb + att_db, pan=pan)
        elif kind == "stone_pop":
            cnt = int(e.get("count", 4))
            step = float(e.get("step", 0.09))
            sw = e.get("sweep", (-0.35, 0.35))
            for k in range(cnt):
                pk = sw[0] + (sw[1] - sw[0]) * (k / max(1, cnt - 1))
                put_sfx(synth_stone_pop(semitones=float(k)), st + k * step, gdb, pan=pk)
        elif kind == "heartbeat_low":
            put_sfx(synth_heartbeat_low(), st, gdb, pan=pan)
        else:
            raise ValueError(f"Brique NumPy inconnue : {kind!r}")

    # --- 4. Imposition du silence numérique TOTAL sur TOTAL_SILENCE (b11@end+0.45 -> b12-0.05) ---
    ts0, ts1 = T[TOTAL_SILENCE[0]], T[TOTAL_SILENCE[1]]
    hard_mask = np.ones(n_tot, dtype=np.float32)
    taper = 0.012
    pre = (t_axis >= ts0 - taper) & (t_axis < ts0)
    hard_mask[pre] = (ts0 - t_axis[pre]) / taper
    hard_mask[(t_axis >= ts0) & (t_axis <= ts1)] = 0.0
    post = (t_axis > ts1) & (t_axis <= ts1 + taper)
    hard_mask[post] = (t_axis[post] - ts1) / taper

    vl *= hard_mask
    vr *= hard_mask
    bg_l = (ml + sl) * hard_mask
    bg_r = (mr + sr_) * hard_mask

    mix_l = vl + bg_l
    mix_r = vr + bg_r
    mix = np.stack([mix_l, mix_r], axis=1)
    peak = float(np.max(np.abs(mix)))
    if peak > 1.0:
        mix /= peak

    # --- 5. Auto-vérification SNR par beat (voix vs fond) & silence absolu sur TOTAL_SILENCE ---
    print("\n=== AUTO-VÉRIFICATION SNR (voix vs musique+SFX, puissance stéréo totale) ===")
    snrs = []
    low_beats = []
    for b in beats:
        i0, i1 = int(b["start"] * SR), min(n_tot, int(b["end"] * SR))
        pv = float(np.mean(vl[i0:i1] ** 2 + vr[i0:i1] ** 2))
        pb = float(np.mean(bg_l[i0:i1] ** 2 + bg_r[i0:i1] ** 2))
        pm = float(np.mean((ml[i0:i1] * hard_mask[i0:i1]) ** 2 + (mr[i0:i1] * hard_mask[i0:i1]) ** 2))
        ps = float(np.mean((sl[i0:i1] * hard_mask[i0:i1]) ** 2 + (sr_[i0:i1] * hard_mask[i0:i1]) ** 2))
        v_db = 10.0 * np.log10(pv + 1e-15)
        b_db = 10.0 * np.log10(pb + 1e-15)
        m_db = 10.0 * np.log10(pm + 1e-15)
        s_db = 10.0 * np.log10(ps + 1e-15)
        snr = v_db - b_db
        snrs.append((snr, b["id"]))
        flag = "  <-- WARNING SNR < 9 dB" if snr < 9.0 else ""
        if snr < 9.0:
            low_beats.append((b["id"], snr))
        print(f"  {b['id']:4s} [{b['start']:5.2f}-{b['end']:5.2f}s] voix={v_db:5.1f} fond={b_db:5.1f} (mus={m_db:5.1f} sfx={s_db:5.1f})  SNR={snr:5.1f} dB{flag}")

    min_snr, min_bid = min(snrs)
    print(f"-> SNR minimal : {min_snr:.2f} dB (beat {min_bid}) — cible >= 9.0 dB")
    if low_beats:
        print("-> ATTENTION beats sous 9 dB :", ", ".join(f"{bid} ({val:.1f} dB)" for bid, val in low_beats))

    chk0_s, chk1_s = ts0 + 0.05, ts1 - 0.05
    chk0, chk1 = int(chk0_s * SR), min(n_tot, int(chk1_s * SR))
    sil_peak = float(np.max(np.abs(mix[chk0:chk1]))) if chk1 > chk0 else 0.0
    sil_db_str = "-inf dBFS" if sil_peak == 0.0 else f"{20.0 * np.log10(sil_peak):.1f} dBFS"
    print(f"-> Silence décès [{chk0_s:.2f} -> {chk1_s:.2f} s] (masque {ts0:.2f} -> {ts1:.2f} s) : max = {sil_db_str}")
    return mix, beats, T


def loudnorm_two_pass(mix: np.ndarray, raw_wav: str, fin_wav: str) -> dict:
    with wave.open(raw_wav, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes((np.clip(mix, -1.0, 1.0) * 32767.0).astype("<i2").tobytes())

    st = subprocess.run(
        ["ffmpeg", "-hide_banner", "-i", raw_wav, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"],
        capture_output=True,
        text=True,
        check=True,
    ).stderr
    ln = json.loads(st[st.rindex("{") : st.rindex("}") + 1])
    filt = (
        f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={ln['input_i']}:measured_TP={ln['input_tp']}"
        f":measured_LRA={ln['input_lra']}:measured_thresh={ln['input_thresh']}"
        f":offset={ln['target_offset']}:linear=true"
    )
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-i", raw_wav, "-af", filt, "-ar", str(SR), "-ac", "2", fin_wav],
        check=True,
    )
    return ln


def main() -> int:
    parser = argparse.ArgumentParser(description="Mixage final stéréo AKTE 10 v4.")
    parser.add_argument("video", nargs="?", help="Vidéo rendue MP4 en entrée")
    parser.add_argument("output", nargs="?", help="Vidéo MP4 finale mixée en sortie")
    parser.add_argument("--check-cues", action="store_true", help="Valide uniquement 100 %% des repères et MP3")
    parser.add_argument("--audio-only", help="Produit uniquement le WAV masterisé (sans toucher de MP4)")
    parser.add_argument("--duration", type=float, default=93.124, help="Durée cible pour --audio-only (défaut 93.124 s)")
    parser.add_argument("--use-playwright", action="store_true", help="Résoudre les repères via tools/cuetimes.mjs")
    args = parser.parse_args()

    if args.check_cues:
        tm, T, beats = verify_plan(check_files=True)
        print(
            f"CHECK OK : {len(beats)} beats ({tm['duration']:.3f} s), {len(T)}/{len(collect_all_cues())} repères résolus,"
            f" {len(P)} événements MP3, {len(SYNTH)} événements NumPy, {len(TAPE_STOPS)} tape-stops."
        )
        print(f"  MUSIC_SILENCE : {T[MUSIC_SILENCE[0]]:.3f} -> {T[MUSIC_SILENCE[1]]:.3f} s")
        print(f"  TOTAL_SILENCE : {T[TOTAL_SILENCE[0]]:.3f} -> {T[TOTAL_SILENCE[1]]:.3f} s")
        return 0

    if args.audio_only:
        dur = float(args.video) if args.video is not None else args.duration
        mix, _, T = render_mix(dur, use_playwright=args.use_playwright)
        raw_wav = args.audio_only + ".brut.wav"
        os.makedirs(os.path.dirname(os.path.abspath(args.audio_only)), exist_ok=True)
        ln = loudnorm_two_pass(mix, raw_wav, args.audio_only)
        os.remove(raw_wav)
        print(f"OK audio-only -> {args.audio_only} ({dur:.3f} s, input_I={ln['input_i']} LUFS -> -14 LUFS)")
        return 0

    if not args.video or not args.output:
        parser.error("Spécifier <video.mp4> <sortie.mp4>, ou --check-cues / --audio-only")

    total_s = float(
        subprocess.run(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", args.video],
            capture_output=True,
            text=True,
            check=True,
        ).stdout.strip()
    )
    mix, _, T = render_mix(total_s, use_playwright=args.use_playwright)
    raw_wav = os.path.join(SND, "mix_brut.wav")
    fin_wav = os.path.join(SND, "mix_final.wav")
    loudnorm_two_pass(mix, raw_wav, fin_wav)
    subprocess.run(
        [
            "ffmpeg", "-v", "error", "-y", "-i", args.video, "-i", fin_wav,
            "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "256k",
            "-shortest", "-movflags", "+faststart", args.output,
        ],
        check=True,
    )
    print(
        f"OK -> {args.output} ({total_s:.2f} s, stéréo AAC 256k, -14 LUFS) ;"
        f" {len(P)} MP3 + {len(SYNTH)} NumPy + {len(TAPE_STOPS)} tape-stops ;"
        f" silence {T[TOTAL_SILENCE[0]]:.2f}-{T[TOTAL_SILENCE[1]]:.2f} s"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
