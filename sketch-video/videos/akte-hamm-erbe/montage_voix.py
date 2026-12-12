# AKTE 10 (« الأرض للطبيب » — BGH IV ZR 93/24 + OLG Hamm 10 U 14/24)
# Montage de la voix réelle de l'auteur (dossier Drive Audio12, 10 prises séquentielles du 11.12.2026).
#   - Voix isolée par ElevenLabs Voice Isolator (out/voix/raw.iso.mp3 + haq6.iso.mp3 pour le mot doux « حق »)
#   - Horodatage mot par mot Scribe v2 (out/voix/scribe_v2.json), queues vérifiées par énergie RMS
#   - Égalisation spectrale 1/6 d'octave + RMS de la prise 10 (initialement −26,1 dB) sur les prises 01–09
#   - Suppression de toutes les longues pauses, respirations et de l'hésitation au milieu de « و… بـdes téléphones »
#   - Rythme serré : accroche b1 à ×1,16 ; reste à ×1,28 (pause silencieuse solennelle EXTRA après b11 ≈ 2,8 s réelles)
#   - Mastering « voice-off » v2 (SKILL.md § Voix 10) : EQ présence/chaleur, de-esser, compresseur 3,5:1,
#     aexciter doux 7 kHz, loudnorm 2 passes −15 LUFS, limiteur 0,8 (level=0).
# Usage : python3 videos/akte-hamm-erbe/montage_voix.py videos/akte-hamm-erbe/out/voix
import json, os, subprocess, sys, wave
import numpy as np

D = sys.argv[1]
EP = os.path.dirname(os.path.abspath(__file__))
SR = 48000
TEMPO_HEAD = float(os.environ.get("TEMPO_HEAD", "1.16"))
TEMPO = float(os.environ.get("TEMPO", "1.28"))
HEAD = ("b1",)

def load(path):
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
        capture_output=True, check=True,
    ).stdout
    return np.frombuffer(raw, np.float32).copy()

raw_a = load(os.path.join(D, "raw.iso.mp3"))
haq_a = load(os.path.join(D, "haq6.iso.mp3"))
na5_a = load(os.path.join(D, "na5.iso.mp3"))

# Charger Scribe v2 et injecter les ajustements mesurés à l'oreille / enveloppe RMS
raw_w = [w for w in json.load(open(os.path.join(D, "scribe_v2.json"), encoding="utf-8"))["words"] if w.get("type") != "spacing"]
for w in raw_w:
    w["text"] = w["text"].strip("\u202b\u202c\u200f\u200e ")
na5_w = [w for w in json.load(open(os.path.join(D, "na5_scribe_v2.json"), encoding="utf-8"))["words"] if w.get("type") == "word"]
for w in na5_w:
    w["text"] = w["text"].strip("\u202b\u202c\u200f\u200e ")

# 1) Prolonger automatiquement tout mot dont la queue/attaque déborde > −38 dB sans empiéter sur le voisin
def tighten_bounds(a, ws):
    n = len(a) / SR
    for i, w in enumerate(ws):
        prv = ws[i - 1]["end"] if i > 0 else 0.0
        nxt = ws[i + 1]["start"] if i + 1 < len(ws) else n
        t = w["end"]
        while t + 0.015 < nxt - 0.025:
            seg = a[int(t * SR):int((t + 0.02) * SR)]
            if len(seg) and 20 * np.log10(np.sqrt(np.mean(seg ** 2)) + 1e-12) > -39:
                t += 0.015
            else:
                break
        if t > w["end"]:
            w["end"] = min(t, nxt - 0.02)
        t2 = w["start"]
        while t2 - 0.015 > prv + 0.025:
            seg = a[int((t2 - 0.02) * SR):int(t2 * SR)]
            if len(seg) and 20 * np.log10(np.sqrt(np.mean(seg ** 2)) + 1e-12) > -39:
                t2 -= 0.015
            else:
                break
        if t2 < w["start"]:
            w["start"] = max(t2, prv + 0.02)
    return ws

raw_w = tighten_bounds(raw_a, raw_w)
na5_w = tighten_bounds(na5_a, na5_w)
# Syllabe finale « ـين » de « 1985 » (indice 49) séparée par un micro-creux à 27,20 s (−18,7 dB jusqu'à 27,55 s)
raw_w[49]["end"] = 27.60
# Mot 84 (« و… [0,75 s silence] … بـdes téléphones ») scindé proprement en 2 entrées virtuelles sans l'hésitation
# On ajoute deux entrées virt. à la fin de raw_w : idx 249 = « و », idx 250 = « بـdes téléphones »
raw_w.append({"text": "و", "start": 50.63, "end": 50.94, "type": "word"})
raw_w.append({"text": "بـdes téléphones،", "start": 51.74, "end": 52.70, "type": "word"})

# Source « haq » : le mot doux « حق » isolé depuis haq6.iso.mp3 (3,18–3,53 s) et légèrement remonté pour continuité naturelle
haq_w = [
    {"text": "حق", "start": 3.18, "end": 3.53, "type": "word"},
]

# --- égalisation spectrale 1/6 d'octave + RMS pour lisser la transition prise 01–09 (0..73 s) <-> prise 10 (74..145 s)
NF = 4096
FQ = np.fft.rfftfreq(NF, 1 / SR)

def speech_span(a, ws, lo_i, hi_i):
    return np.concatenate([a[int(ws[k]["start"] * SR):int(ws[k]["end"] * SR)] for k in range(lo_i, hi_i + 1)])

def psd(x):
    win = np.hanning(NF)
    P = np.zeros(NF // 2 + 1)
    k = 0
    for i in range(0, len(x) - NF, NF // 2):
        P += np.abs(np.fft.rfft(x[i:i + NF] * win)) ** 2
        k += 1
    return P / max(k, 1)

def smooth_oct(P, frac=6):
    out = np.empty_like(P)
    for i, f in enumerate(FQ):
        if f < 20:
            out[i] = P[i]
            continue
        lo, hi = f * 2 ** (-1 / (2 * frac)), f * 2 ** (1 / (2 * frac))
        out[i] = P[(FQ >= lo) & (FQ <= hi)].mean()
    return out

def match_seg(seg, sample_speech, ref_psd, ref_rms):
    g = 10 * np.log10(ref_psd / (smooth_oct(psd(sample_speech)) + 1e-20) + 1e-20)
    g -= g[(FQ >= 800) & (FQ <= 2500)].mean()
    g = np.clip(g, -9, 7)
    g[FQ < 70] = -10
    g[FQ > 14000] = np.minimum(g[FQ > 14000], 4)
    h = np.fft.irfft(10 ** (g / 20), NF)
    h = np.roll(h, NF // 2) * np.hanning(NF)
    L = len(seg) + NF
    nfft = 1 << (L - 1).bit_length()
    y = np.fft.irfft(np.fft.rfft(seg, nfft) * np.fft.rfft(h, nfft), nfft)[NF // 2:NF // 2 + len(seg)].astype(np.float32)
    cur_rms = float(np.sqrt(np.mean(sample_speech ** 2)) + 1e-12)
    # recalculer après EQ
    ys = np.fft.irfft(np.fft.rfft(sample_speech, 1 << (len(sample_speech) + NF - 1).bit_length()) * np.fft.rfft(h, 1 << (len(sample_speech) + NF - 1).bit_length()))
    ys = ys[NF // 2:NF // 2 + len(sample_speech)]
    y *= ref_rms / (float(np.sqrt(np.mean(ys ** 2))) + 1e-12)
    return y

ref_sp = speech_span(raw_a, raw_w, 0, 114)
REF_PSD = smooth_oct(psd(ref_sp))
REF_RMS = float(np.sqrt(np.mean(ref_sp ** 2)))

# Match spectral + RMS de la prise 10 (à partir de 73,8 s = silence entre clip 09 et clip 10)
c10_idx = int(73.8 * SR)
c10_sp = speech_span(raw_a, raw_w, 115, 248)
raw_eq = raw_a.copy()
raw_eq[c10_idx:] = match_seg(raw_a[c10_idx:], c10_sp, REF_PSD, REF_RMS)

# Homogénéisation RMS douce par prise (01..09) autour de REF_RMS (±2,5 dB max)
CLIP_RANGES = [(0, 11), (12, 25), (26, 41), (42, 51), (52, 63), (64, 93), (94, 99), (100, 107), (108, 114)]
for a_i, b_i in CLIP_RANGES:
    sp = speech_span(raw_eq, raw_w, a_i, b_i)
    r_i = float(np.sqrt(np.mean(sp ** 2)) + 1e-12)
    gdb = float(np.clip(20 * np.log10(REF_RMS / r_i), -2.5, 2.5))
    s0 = max(0, int((raw_w[a_i]["start"] - 0.25) * SR))
    s1 = min(c10_idx, int((raw_w[b_i]["end"] + 0.25) * SR))
    raw_eq[s0:s1] *= 10 ** (gdb / 20)

# Match spectral + RMS de Neue Aufnahme 5 (ajout héritière unique après b5) sur REF_PSD / REF_RMS
na5_sp = speech_span(na5_a, na5_w, 0, len(na5_w) - 1)
na5_eq = np.clip(match_seg(na5_a, na5_sp, REF_PSD, REF_RMS), -0.95, 0.95).astype(np.float32)

# Remonter le mot doux « حق » légèrement (à 0,50× REF_RMS avec fondu doux d'entrée pour rester naturel)
haq_sp = haq_a[int(3.18 * SR):int(3.54 * SR)]
haq_rms = float(np.sqrt(np.mean(haq_sp ** 2)) + 1e-12)
haq_gain = float(np.clip((REF_RMS * 0.50) / haq_rms, 1.0, 3.6))
haq_eq = np.clip(haq_a * haq_gain, -0.95, 0.95).astype(np.float32)
_hf = int(0.025 * SR)
_hs0 = int(3.165 * SR)
haq_eq[:_hs0] = 0.0
haq_eq[_hs0:_hs0 + _hf] *= np.linspace(0.0, 1.0, _hf) ** 1.5

SRC = {
    "raw": (raw_eq, raw_w),
    "haq": (haq_eq, haq_w),
    "na5": (na5_eq, na5_w),
}

R = lambda a, b: list(range(a, b + 1))

# 20 beats = exactement les 20 vignettes de la grille finale 5×4 (zéro beat muet, zéro phrase oubliée)
BEATS = [
    ("b1",  [("raw", R(0, 11))]),                                          # accroche ~250k / 2,3 ha
    ("b3",  [("raw", R(12, 25))]),                                         # فلاح متقاعد ~80 عام
    ("b4",  [("raw", R(26, 41))]),                                         # رفض دار العجزة / الفيرما
    ("b5",  [("raw", R(42, 51)), ("na5", R(0, 9))]),                       # السيدة من 1985 + الوريثة الشرعية الوحيدة
    ("b6",  [("raw", R(52, 63))]),                                         # 2015 Hausarzt
    ("b7a", [("raw", R(64, 79))]),                                         # تطورات العلاقة → أرض ~250 ألف أورو
    ("b8",  [("raw", R(80, 83) + [249, 250])]),                            # زيارات و des téléphones (hésitation coupée!)
    ("b7",  [("raw", R(85, 93))]),                                         # قدام الـnotaire وبـVertrag
    ("b9",  [("raw", R(94, 99))]),                                         # موثقة، وقتما مات الفلاح
    ("b11", [("raw", R(100, 107))]),                                       # 15 janvier 2018… (+ EXTRA silence solennel!)
    ("b12", [("raw", R(108, 114))]),                                       # faillite
    ("b13", [("raw", R(115, 132))]),                                       # Insolvenzverwalter
    ("b14", [("raw", R(133, 149))]),                                       # السيدة رفضات وربحات فـ2024
    ("b15", [("raw", R(150, 160))]),                                       # 2025 الـBGH قلبات الموازين
    ("b16", [("raw", R(161, 171)), ("haq", [0]), ("raw", R(172, 173))]),   # حق المريض كيحميه الدستور (+ « حق » sauvé!)
    ("b17", [("raw", R(174, 185))]),                                       # 2026 محكمة Hamm
    ("b18", [("raw", R(186, 189))]),                                       # هاد الحكم ماشي نهائي
    ("b19", [("raw", R(190, 203))]),                                       # ما كيعنيش الطبيب يقبل هدايا
    ("b20", [("raw", R(204, 226))]),                                       # NRW 100 ألف أورو + Approbation
    ("b21", [("raw", R(227, 248))]),                                       # شنو الرأي ديالك؟
]

# Corrections orthographiques : SA darija fidèle, zéro coquille Scribe, groupes LTR multi-mots propres
FIX = {("raw", k): v for k, v in {
    1: "خلى",
    9: "تقريبا،",
    15: "تقريبا",
    16: "فـ",
    25: "ولاد.",
    30: "ورافض",
    39: "فـ",
    40: "الفيرما",
    45: "فـ",
    46: "الفيرما",
    50: "كتعتاني",
    51: "بيه.",
    52: "وفـ",
    57: "الـHausarzt،",
    61: "وولى",
    64: "تطورات",
    75: "تقريبا",
    76: "ساوية",
    249: "وب",                 # suivi d'un espace pour garder « des téléphones » en groupe LTR intact
    250: "des|téléphones،",
    89: "الـnotaire",
    90: "وبـVertrag،",
    91: "",
    99: "الفلاح.",
    100: "وف",                 # « وف أقل » -> « وفأقل » via merge « وفـ »
    104: "ف",                  # espace avant « 15 janvier 2018 » pour préserver l'ordre LTR
    107: "2018…",
    109: "تقريبا",
    111: "ومفاجأة:",
    114: "faillite.",
    117: "الـInsolvenzverwalter،",
    132: "الطبيب.",
    135: "رفضات،",
    137: "فـ",
    140: "فـ",
    144: "ممنوع",
    150: "فـ",
    151: "2025،",
    152: "الـBGH",
    153: "قلبات",
    154: "الموازين:",
    160: "المريض.",
    175: "فـ",
    176: "2026،",
    185: "Insolvenzverwalter.",
    205: "فـ",
    209: "كيخالف",
    216: "لـ100",
    218: "أورو،",
    219: "فـ",
    225: "الـApprobation",
    230: "طبيب،",
    231: "l'infirmier،",
    233: "l'aide-soignant…",
    246: "فـ",
    248: "تعليق.",
}.items()}
FIX[("raw", 100)] = "وفـ"
FIX[("na5", 0)] = "وهاد"
FIX[("na5", 9)] = "ديالو."

# Rythme dynamique : couper toutes les longues pauses et hésitations ; respirations ciblées aux virgules et vrais virages narratifs
SCENE_START = {"b3", "b7a", "b12", "b14", "b21"}
EXTRA = {"b11": 3.26}   # silence solennel ≈ 2,8 s réelles après « 15 janvier 2018… » (à ×1,28)
RANGE = {
    "inner": (0.0, 0.08),
    "comma": (0.07, 0.14),
    "beat":  (0.09, 0.15),
    "scene": (0.28, 0.36),
}
TARGET = {
    "inner": 0.045,
    "comma": 0.105,
    "beat":  0.125,
    "scene": 0.32,
}
XF = 0.018
PAUSE_BEFORE = {
    ("raw", 10):  0.16,  # « …تقريبا، [0.16] 2,3 هكتار » (impact chiffre)
    ("na5", 0):   0.15,  # « …كتعتاني بيه. [0.15] وهاد السيدة… » (enchaînement naturel)
    ("na5", 6):   0.06,  # « …الوحيدة [0.06] ديال كاع… » (coupe la micro-pause 0,42 s)
    ("raw", 104): 0.18,  # « وفأقل من عامين، [0.18] ف 15 janvier 2018… »
    ("raw", 111): 0.18,  # « داز تقريبا عام، [0.18] ومفاجأة: »
    ("raw", 112): 0.16,  # « ومفاجأة: [0.16] الطبيب دار faillite »
    ("raw", 155): 0.16,  # « قلبات الموازين: [0.16] هاد المنع… »
    ("raw", 190): 0.14,  # « ماشي نهائي، [0.14] وما كيعنيش… » (même phrase continue)
    ("raw", 249): 0.025, # « بزيارات و » fluide
    ("raw", 250): 0.02,  # « و [0.02] des téléphones » (hésitation totalement supprimée)
    ("haq", 0):   0.045, # « وهذا [0.045] حق »
    ("raw", 172): 0.045, # « حق [0.045] كيحميه »
    ("raw", 230): 0.18,  # « شنو الرأي ديالك؟ [0.18] طبيب… »
    ("raw", 242): 0.18,  # « …ديالو؟ [0.18] خلي ليا… »
}

def quietest(A, t0, t1, win=0.028):
    t0 = max(0.0, t0)
    t1 = min(len(A) / SR, t1)
    if t1 - t0 < 0.012:
        return (t0 + t1) / 2
    seg = A[int(t0 * SR):int(t1 * SR)]
    nw = int(win * SR)
    if len(seg) < nw + 2:
        return (t0 + t1) / 2
    e = np.convolve(seg ** 2, np.ones(nw) / nw, mode="same")
    return t0 + int(np.argmin(e)) / SR

seq = []
for bid, parts in BEATS:
    flat = [(src, i) for src, idx in parts for i in idx]
    for j, (src, i) in enumerate(flat):
        if not seq:
            kind = None
        elif j == 0:
            kind = "scene" if bid in SCENE_START else "beat"
        else:
            ptxt = ""
            for prev_e in reversed(seq):
                ptxt = FIX.get((prev_e["src"], prev_e["i"]), SRC[prev_e["src"]][1][prev_e["i"]]["text"].strip('"'))
                if ptxt:
                    break
            kind = "comma" if ptxt.endswith(("،", ":", "؟", "…")) else "inner"
        seq.append({"src": src, "i": i, "beat": bid, "last": j == len(flat) - 1, "kind": kind})

W = lambda e: SRC[e["src"]][1][e["i"]]
AU = lambda e: SRC[e["src"]][0]

pieces = []  # (src, a, b, fill_before)
w0 = W(seq[0])
cur = (seq[0]["src"], quietest(AU(seq[0]), max(0, w0["start"] - 0.10), w0["start"] - 0.015))
fill_before = 0.10  # attaque quasi immédiate dès t=0,10 s

for k in range(1, len(seq)):
    p, q = seq[k - 1], seq[k]
    wp, wq = W(p), W(q)
    extra = EXTRA.get(p["beat"], 0.0) if p["last"] else 0.0
    lo, hi = RANGE[q["kind"]]
    lo += extra
    hi += extra
    pb = PAUSE_BEFORE.get((q["src"], q["i"]), None)
    if pb is not None:
        lo = hi = pb
    same = p["src"] == q["src"]
    contiguous = same and (q["i"] == p["i"] + 1) and (wp["end"] <= wq["start"])
    gap = wq["start"] - wp["end"]
    if contiguous and lo <= gap <= hi:
        continue
    if contiguous and gap < lo:
        c = quietest(AU(p), wp["end"] - 0.015, wq["start"] + 0.015)
        pieces.append((cur[0], cur[1], c, fill_before))
        cur, fill_before = (q["src"], c), lo - gap + XF
        continue
    target = (pb if pb is not None else TARGET[q["kind"]]) + (0.0 if pb is not None else extra)
    Wp, Wq = SRC[p["src"]][1], SRC[q["src"]][1]
    nxt_after = Wp[p["i"] + 1]["start"] if (p["i"] + 1 < len(Wp) and Wp[p["i"] + 1]["start"] >= wp["end"]) else wp["end"] + 0.35
    prv_before = Wq[q["i"] - 1]["end"] if (q["i"] > 0 and Wq[q["i"] - 1]["end"] <= wq["start"]) else max(0.0, wq["start"] - 0.35)
    # Cas virtuels 83 -> 249 -> 250 -> 85
    if p["src"] == "raw" and p["i"] == 249:
        nxt_after = 51.70
    if q["src"] == "raw" and q["i"] == 250:
        prv_before = 51.06
    if p["src"] == "raw" and p["i"] == 250:
        nxt_after = 53.50
    if q["src"] == "raw" and q["i"] == 249:
        prv_before = 50.08
    half = (target + XF) / 2
    max_tail = min(nxt_after - 0.01, wp["end"] + min(0.10, max(0.026, half + 0.004)))
    max_head = max(prv_before + 0.01, wq["start"] - min(0.08, max(0.020, half - 0.004)))
    tail = quietest(AU(p), wp["end"] + 0.016, max_tail)
    head = quietest(AU(q), max_head, wq["start"] - 0.012)
    tail = max(tail, wp["end"] + 0.014)
    head = min(head, wq["start"] - 0.010)
    fill = max(0.0, target + XF - (tail - wp["end"]) - (wq["start"] - head))
    pieces.append((cur[0], cur[1], tail, fill_before))
    cur, fill_before = (q["src"], head), fill

we = W(seq[-1])
pieces.append((cur[0], cur[1], quietest(AU(seq[-1]), we["end"] + 0.05, we["end"] + 0.16), fill_before))

out = np.zeros(0, np.float32)
maps = []
nx = int(XF * SR)
fin = np.sin(np.linspace(0, np.pi / 2, nx)) ** 2
fout = 1.0 - fin

def append(x):
    global out
    if len(out) >= nx and len(x) >= nx:
        o = len(out) - nx
        out = np.concatenate([out[:o], out[o:] * fout + x[:nx] * fin, x[nx:]]).astype(np.float32)
        return o
    o = len(out)
    out = np.concatenate([out, x]).astype(np.float32)
    return o

for src, a, b, f in pieces:
    if f > 0:
        append(np.zeros(int((f + XF) * SR), np.float32))
    seg = SRC[src][0][int(a * SR):int(b * SR)]
    o = append(seg)
    maps.append((src, a, b, o / SR))
out = np.concatenate([out, np.zeros(int(0.14 * SR), np.float32)])

def piece_of(src, s, e):
    best, best_ov = None, -1.0
    for m in maps:
        if m[0] != src:
            continue
        ov = min(e, m[2]) - max(s, m[1])
        if ov > best_ov:
            best, best_ov = m, ov
    if best is not None and best_ov >= -1e-3:
        return best
    raise ValueError(f"mot hors des morceaux : {src} {s}-{e}")

def t1x(src, i, key):
    w = SRC[src][1][i]
    _, pa, pb, po = piece_of(src, w["start"], w["end"])
    return po + min(max(w[key], pa), pb) - pa

_lastH = [x for x in BEATS if x[0] == HEAD[-1]][0][1][-1]
_first = [x for x in BEATS if x[0] == "b3"][0][1][0]
SPLIT = (t1x(_lastH[0], _lastH[1][-1], "end") + t1x(_first[0], _first[1][0], "start")) / 2
tmap = lambda x: x / TEMPO_HEAD if x < SPLIT else SPLIT / TEMPO_HEAD + (x - SPLIT) / TEMPO

out_beats = []
for bid, parts in BEATS:
    toks = []
    for src, idx in parts:
        for i in idx:
            w = SRC[src][1][i]
            _, pa, pb, po = piece_of(src, w["start"], w["end"])
            s0 = tmap(po + max(w["start"], pa) - pa)
            e0 = tmap(po + min(w["end"], pb) - pa)
            text = FIX.get((src, i), w["text"].strip('"'))
            if text == "" and toks:
                toks[-1][2] = e0
            elif "|" in text:
                ps = text.split("|")
                step = (e0 - s0) / len(ps)
                for pi, pt in enumerate(ps):
                    toks.append([pt, s0 + pi * step, s0 + (pi + 1) * step])
            else:
                toks.append([text, s0, e0])
    merged = []
    for t in toks:
        if merged and merged[-1][0].endswith("ـ"):
            a = merged[-1][0][:-1] if "\u0621" <= t[0][:1] <= "\u064a" else merged[-1][0]
            merged[-1] = [a + t[0], merged[-1][1], t[2]]
        else:
            merged.append(t)
    out_beats.append({
        "id": bid,
        "text": " ".join(x[0] for x in merged),
        "words": [[round(x[1], 3), round(x[2], 3)] for x in merged],
        "start": round(merged[0][1], 3),
        "end": round(merged[-1][2], 3),
    })

def write_wav(path, sig):
    with wave.open(path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes((np.clip(sig, -1.0, 1.0) * 32767).astype("<i2").tobytes())

write_wav(os.path.join(D, "edited_1x.wav"), out)
ns = int(SPLIT * SR)
for nm, seg, tp in (("_tete", out[:ns], TEMPO_HEAD), ("_suite", out[ns:], TEMPO)):
    p_in = os.path.join(D, nm + "_1x.wav")
    p_out = os.path.join(D, nm + ".wav")
    write_wav(p_in, seg)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", p_in, "-af", f"atempo={tp}", "-ar", str(SR), "-ac", "1", p_out], check=True)
subprocess.run([
    "ffmpeg", "-v", "error", "-y",
    "-i", os.path.join(D, "_tete.wav"), "-i", os.path.join(D, "_suite.wav"),
    "-filter_complex", "[0:a][1:a]concat=n=2:v=0:a=1", "-ar", str(SR), "-ac", "1",
    os.path.join(D, "edited.wav"),
], check=True)

# Durée exacte réelle de edited.wav
dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", os.path.join(D, "edited.wav")]).decode().strip())
json.dump({"duration": round(dur, 3), "tempo_head": TEMPO_HEAD, "tempo": TEMPO, "split": round(SPLIT / TEMPO_HEAD, 3), "beats": out_beats},
          open(os.path.join(D, "edl.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

# --- mastering « voice-off » v2 (SKILL.md § Voix 10) -> voice.wav
CH = ("highpass=f=70,equalizer=f=140:t=q:w=0.9:g=2.5,equalizer=f=320:t=q:w=1.2:g=-3,"
      "equalizer=f=2800:t=q:w=1.5:g=1.5,equalizer=f=5200:t=q:w=1.2:g=2,highshelf=f=10000:g=2,"
      "deesser=i=0.5,acompressor=threshold=-24dB:ratio=3.5:attack=5:release=80:knee=4:makeup=3,"
      "aexciter=amount=0.8:drive=6:freq=7000:ceil=16000")
m = subprocess.run(
    ["ffmpeg", "-hide_banner", "-i", os.path.join(D, "edited.wav"), "-af", CH + ",loudnorm=I=-15:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"],
    capture_output=True, text=True,
).stderr
ln = json.loads(m[m.rindex("{"):m.rindex("}") + 1])
LN = (f"loudnorm=I=-15:TP=-1.5:LRA=11:measured_I={ln['input_i']}:measured_TP={ln['input_tp']}:measured_LRA={ln['input_lra']}"
      f":measured_thresh={ln['input_thresh']}:offset={ln['target_offset']}:linear=true")
voice_out = os.path.join(EP, "voice.wav")
subprocess.run(
    ["ffmpeg", "-v", "error", "-y", "-i", os.path.join(D, "edited.wav"), "-af", CH + "," + LN + ",alimiter=limit=0.8:level=0",
     "-ar", str(SR), "-ac", "1", voice_out],
    check=True,
)

J = lambda o: json.dumps(o, ensure_ascii=False)
with open(os.path.join(EP, "beats.js"), "w", encoding="utf-8") as f:
    f.write("// AKTE 10 (« الأرض للطبيب » — BGH IV ZR 93/24 + OLG Hamm 10 U 14/24) — texte EXACT de la voix de l'auteur (Audio12).\n"
            "// Un beat = une phrase = un sous-titre. Généré par montage_voix.py (corriger FIX dans montage_voix.py).\n"
            "window.BEATS = [\n" + "".join(f"  [{J(b['id'])}, {J(b['text'])}],\n" for b in out_beats) + "];\n")
tim = {
    "audio": "voice.wav",
    "duration": round(dur, 3),
    "source": f"voix auteur (Audio12, 10 prises) · ElevenLabs Voice Isolator + Scribe v2 · montage par phrase · égalisation spectrale · tempo x{TEMPO_HEAD} (accroche) / x{TEMPO}",
    "beats": [{"id": b["id"], "start": b["start"], "end": b["end"], "words": b["words"], "conf": 1} for b in out_beats],
}
with open(os.path.join(EP, "timings.js"), "w", encoding="utf-8") as f:
    f.write("// généré par montage_voix.py — minutage mot par mot\nwindow.TIMINGS = " + J(tim) + ";\n")

print(f"edited.wav / voice.wav : {dur:.2f} s (1x={len(out)/SR:.2f} s, x{TEMPO_HEAD} jusqu'à {SPLIT/TEMPO_HEAD:.2f} s, puis x{TEMPO}), {len(pieces)} morceaux")
print(f"silence b11 -> b12 : {out_beats[10]['start'] - out_beats[9]['end']:.2f} s")
print(f"voice input_i={ln['input_i']} LUFS -> mastered -15.0 LUFS")
for b in out_beats:
    print(f"{b['id']:>4} {b['start']:6.2f}-{b['end']:6.2f} ({b['end']-b['start']:4.2f}s)  {b['text']}")
