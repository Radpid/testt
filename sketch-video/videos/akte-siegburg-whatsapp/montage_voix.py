# Montage de la voix : par phrase, plusieurs prises (enregistrement principal + reprises de l'auteur),
# voix isolée par ElevenLabs, rythme resserré, puis accélération légère (atempo, hauteur conservée).
# AKTE 05 « الگروپ » (ArbG Siegburg 2026 ; dossier akte-siegburg-whatsapp, ancien n° provisoire 07). Usage : python3 montage_voix.py out/voix
#   sources (dans out/voix, hors git) : raw.iso.mp3 + scribe.json (enregistrement principal du 29.11.2026, Scribe v2),
#   take2.iso.mp3 + take2.scribe.v1.json (phrase ajoutée après l'accroche, Scribe v1), intro.iso.mp3 + intro.scribe2.json (intro commune)
#   -> out/voix/edited.wav (×1,3), edl.json, puis voice.wav (masterisé), beats.js, timings.js
# Règle de l'auteur (29.11.2026) : quand il a redit une phrase, c'est la 2e version qui est la bonne.
import json, subprocess, sys, os, wave
import numpy as np

D = sys.argv[1]                 # prises de l'épisode (raw.iso.mp3 + scribe.json)
D_INTRO = D                     # intro commune à la série (copiée depuis AKTE 02)
SR = 48000
# 29.11.2026 : commentaires du public « vraiment très rapide » (×1,3) ; mais Metricool : rétention 46 % à 92 s → 24 % à 112 s.
# Compromis : ×1,2 (accroche ×1,1, validée par l'auteur dans AKTE 04).
TEMPO = float(os.environ.get("TEMPO", "1.2"))
TEMPO_HEAD, HEAD = float(os.environ.get("TEMPO_HEAD", "1.1")), ("b1", "b2")

def load(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()
def words_of(js):
    ws = [w for w in json.load(open(js))["words"] if w.get("type") != "spacing"]
    for w in ws: w["text"] = w["text"].strip("\u202b\u202c\u200f\u200e ")
    return ws

# --- égalisation d'appariement : les reprises (micro plus proche, autre réglage) prennent le timbre de l'original
def speech_of(a, ws):
    return np.concatenate([a[int(w["start"] * SR):int(w["end"] * SR)] for w in ws if w.get("type", "word") == "word"])
NF = 4096; FQ = np.fft.rfftfreq(NF, 1 / SR)
def psd(x):
    win = np.hanning(NF); P = np.zeros(NF // 2 + 1); k = 0
    for i in range(0, len(x) - NF, NF // 2): P += np.abs(np.fft.rfft(x[i:i + NF] * win)) ** 2; k += 1
    return P / max(k, 1)
def smooth_oct(P, frac=6):
    out = np.empty_like(P)
    for i, f in enumerate(FQ):
        if f < 20: out[i] = P[i]; continue
        lo, hi = f * 2 ** (-1 / (2 * frac)), f * 2 ** (1 / (2 * frac))
        out[i] = P[(FQ >= lo) & (FQ <= hi)].mean()
    return out
def match(x, ws, ref_psd, ref_rms):
    g = 10 * np.log10(ref_psd / (smooth_oct(psd(speech_of(x, ws))) + 1e-20) + 1e-20)
    ref = g[(FQ >= 800) & (FQ <= 2500)].mean(); g -= ref               # on ne touche qu'au timbre ici
    g = np.clip(g, -14, 9); g[FQ < 60] = -14; g[FQ > 15000] = np.minimum(g[FQ > 15000], 6)
    h = np.fft.irfft(10 ** (g / 20), NF); h = np.roll(h, NF // 2) * np.hanning(NF)   # FIR phase linéaire
    L = len(x) + NF; nfft = 1 << (L - 1).bit_length()
    y = np.fft.irfft(np.fft.rfft(x, nfft) * np.fft.rfft(h, nfft), nfft)[NF // 2: NF // 2 + len(x)].astype(np.float32)
    y *= ref_rms / (np.sqrt(np.mean(speech_of(y, ws) ** 2)) + 1e-12)   # même niveau que l'original
    return y
raw_a, raw_w = load(os.path.join(D, "raw.iso.mp3")), words_of(os.path.join(D, "scribe.json"))
raw_sp = speech_of(raw_a, raw_w); REF_PSD = smooth_oct(psd(raw_sp)); REF_RMS = float(np.sqrt(np.mean(raw_sp ** 2)))
intro_w = words_of(os.path.join(D_INTRO, "intro.scribe2.json"))
t2_w = words_of(os.path.join(D, "take2.scribe.v1.json"))
t3_w = words_of(os.path.join(D, "take3.scribe.v1.json"))   # phrase ajoutée « pour mieux comprendre » (29.11.2026, 2e envoi)
SRC = {"raw": (raw_a, raw_w),
       "t2": (match(load(os.path.join(D, "take2.iso.mp3")), t2_w, REF_PSD, REF_RMS), t2_w),          # phrase ajoutée (autre prise) égalisée
       "t3": (match(load(os.path.join(D, "take3.iso.mp3")), t3_w, REF_PSD, REF_RMS), t3_w),
       "intro": (match(load(os.path.join(D_INTRO, "intro.iso.mp3")), intro_w, REF_PSD, REF_RMS), intro_w)}

R = lambda a, b: list(range(a, b + 1))
BEATS = [   # phrases de SA voix (indices Scribe v2 de raw), mêmes identifiants que le storyboard
  ("b1", [("raw", R(0, 7))]),                    # « …خلصات 1000 أورو » gardé (choix de l'auteur, pas de reprise) : b2 dit aussitôt « حكمات عليها تخلصهم »
  ("b2", [("raw", R(8, 19))]),
  ("b3", [("raw", R(20, 27))]),
  ("b3b", [("t2", R(0, 8))]),                    # ajoutée par l'auteur après l'accroche (29.11.2026)
  ("i1", [("intro", R(0, 4))]), ("i2", [("intro", R(5, 16))]), ("i3", [("intro", R(17, 25))]),
  ("b4", [("raw", R(28, 46))]),
  ("b5", [("raw", R(47, 66))]),
  ("b5b", [("t3", R(0, 14))]),                   # ajoutée par l'auteur : « هاد الطبيب كانو عندو des gardes فالـweekend، وكان شي واحد ضروري خصو يremplacer »
  ("b6", [("raw", R(67, 78))]),
  ("b7", [("raw", R(79, 92))]),
  ("b8", [("raw", R(93, 110))]),
  ("b9", [("raw", R(111, 111))]),                # « وزادت، » : la bulle allemande s'écrit…
  ("b10", [("raw", R(112, 117))]),               # … et sa phrase à lui la dit en darija (à la place de la traduction [FR])
  ("b11", [("raw", R(129, 139))]),               # 2e version (choix de l'auteur) ; 1re (118–127) retirée ; « المهم، » (128) retiré
  ("b12", [("raw", R(140, 153))]),
  ("b13", [("raw", R(154, 167))]),
  ("b14", [("raw", R(169, 179))]),               # « المهم، » (168) retiré
  ("b15", [("raw", R(180, 192))]),
  ("b16", [("raw", R(193, 205))]),
  ("b17", [("raw", R(206, 214))]),
  ("b18", [("raw", R(215, 222))]),               # faux départ « في الـ group… » (223–225) retiré
  ("b19", [("raw", R(226, 242))]),
  # b20 retiré (choix de l'auteur, 29.11.2026) : « المهم، في اللخر هاد الطبيبة خلصات 1000 أورو » (243–250, on ne sait pas si elle a payé)
  # et « والحكم بقى مكتوب هكا » (251–254, on l'entendait « le jugement est resté comme ça » = définitif) : la vidéo finit sur la règle
]
FIX_INTRO = {0: "أنا", 1: "ياسين،", 2: "طبيب", 3: "فألمانيا.", 4: "", 5: "فهاد", 6: "", 7: "السلسلة", 8: "كنحكي", 9: "ليكم",
             10: "قصص", 11: "حقيقية", 12: "من", 13: "المحاكم", 14: "الألمانية،", 15: "باش|نتعلمو", 16: "منها.", 17: "إلا",
             18: "عجباتك،", 19: "دير", 20: "j'aime", 21: "و|abonne،", 22: "باش|ما", 23: "تفوتكش", 24: "القصة", 25: "الجاية."}
# sous-titres dans SA darija (Scribe v2 écrit parfois en arabe standard ou se trompe ; v1 et les reprises par segment départagent)
FIX = {("raw", k): v for k, v in {
  1: "message", 3: "فـ", 4: "WhatsApp", 5: "خلصات",
  10: "كتباتو", 12: "فـ", 13: "ألمانيا،", 15: "حكمات",
  26: "الزميل",
  28: "فواحد", 29: "", 33: "فيه", 34: "9", 37: "كيتناقشو", 41: "الكونجيات،", 43: "الكادوات،",
  51: "فهاد", 52: "", 59: "سبيطارهم،", 61: "فالـ", 62: "",
  74: "غادي", 80: "هادشي،", 82: "ليها",
  93: "وفنفس", 94: "", 101: "عاوداتهم", 102: "ليها", 109: "فـ",
  112: "هادا", 114: "غير", 115: "كيتبوحط", 116: "",   # mot confirmé par l'auteur (29.11.2026)
  134: "هاداك",
  141: "قبلاتش،", 143: "كتباتهاش،", 151: "فـ",
  154: "هاداك", 160: "وفاللخر", 161: "", 165: "حتى",
  174: "هاداك", 181: "جاوباتها،", 183: "كيتناقشو", 188: "تقريبا",
  194: "فـ", 196: "حكمات", 202: "لداك",
  213: "ولى",
  215: "فـ", 216: "", 217: "الـgroup",
  226: "فـ", 227: "أي",
  254: "هكا."}.items()}
FIX.update({("t2", k): v for k, v in {6: "هنا", 7: "فـ", 8: "ألمانيا."}.items()})
FIX.update({("t3", k): v for k, v in {6: "فـ"}.items()})
FIX.update({("intro", k): v for k, v in FIX_INTRO.items()})
# Rythme : enchaîné ; pause seulement quand le contexte change complètement (valeurs AVANT ×1,3).
SCENE_START = {"i1", "b4", "b14", "b18"}
EXTRA = {"b10": 1.0}   # le message est parti : silence ≈ 0,9 s à l'écoute (scène 11) ; 1,5 → 1,0 (relecture : ce n'est pas un décès, durée)
RANGE = {"inner": (0.0, 0.22), "beat": (0.09, 0.2), "scene": (0.48, 0.6)}
TARGET = {"inner": 0.07, "beat": 0.14, "scene": 0.55}
XF = 0.02
PAUSE_BEFORE = {("raw", 28): 0.65, ("raw", 67): 0.36}   # fin de l'intro → histoire ; nouveau jour (samedi) ; dernière phrase

def quietest(A, t0, t1, win=0.03):
    if t1 - t0 < 0.012: return (t0 + t1) / 2
    seg = A[int(t0 * SR):int(t1 * SR)]
    if len(seg) < int(win * SR) + 2: return (t0 + t1) / 2
    e = np.convolve(seg ** 2, np.ones(int(win * SR)) / int(win * SR), mode="same")
    return t0 + int(np.argmin(e)) / SR

seq = []
for bid, parts in BEATS:
    flat = [(src, i) for src, idx in parts for i in idx]
    for j, (src, i) in enumerate(flat):
        kind = None if not seq else ("inner" if j > 0 else ("scene" if bid in SCENE_START else "beat"))
        seq.append({"src": src, "i": i, "beat": bid, "last": j == len(flat) - 1, "kind": kind})

W = lambda e: SRC[e["src"]][1][e["i"]]
AU = lambda e: SRC[e["src"]][0]
pieces = []   # (src, a, b, fill_before)
w0 = W(seq[0])
cur = (seq[0]["src"], quietest(AU(seq[0]), max(0, w0["start"] - 0.2), w0["start"] - 0.02)); fill_before = 0.15
for k in range(1, len(seq)):
    p, q = seq[k - 1], seq[k]
    wp, wq = W(p), W(q)
    extra = EXTRA.get(p["beat"], 0) if p["last"] else 0
    lo, hi = RANGE[q["kind"]]; lo += extra; hi += extra
    PB = PAUSE_BEFORE.get((q["src"], q["i"]), 0); lo = max(lo, PB); hi = max(hi, PB)   # pause imposée, même entre mots qui se suivent
    same = p["src"] == q["src"]
    contiguous = same and q["i"] == p["i"] + 1
    gap = wq["start"] - wp["end"]
    if contiguous and lo <= gap <= hi: continue
    if contiguous and gap < lo:
        c = quietest(AU(p), wp["end"] - 0.02, wq["start"] + 0.02)
        pieces.append((cur[0], cur[1], c, fill_before)); cur, fill_before = (q["src"], c), lo - gap
        continue
    target = hi if contiguous else TARGET[q["kind"]] + extra
    target = max(target, PAUSE_BEFORE.get((q["src"], q["i"]), 0))
    Wp, Wq = SRC[p["src"]][1], SRC[q["src"]][1]
    nxt_after = Wp[p["i"] + 1]["start"] if p["i"] + 1 < len(Wp) else wp["end"] + 0.4
    prv_before = Wq[q["i"] - 1]["end"] if q["i"] > 0 else max(0, wq["start"] - 0.4)
    tail = quietest(AU(p), wp["end"] + 0.03, min(nxt_after - 0.01, wp["end"] + min(0.2, target / 2 + 0.05)))
    head = quietest(AU(q), max(prv_before + 0.01, wq["start"] - min(0.16, target / 2 + 0.03)), wq["start"] - 0.015)
    tail = max(tail, wp["end"] + 0.01); head = min(head, wq["start"] - 0.005)
    fill = max(0.0, target - (tail - wp["end"]) - (wq["start"] - head))
    pieces.append((cur[0], cur[1], tail, fill_before)); cur, fill_before = (q["src"], head), fill
we = W(seq[-1])
pieces.append((cur[0], cur[1], quietest(AU(seq[-1]), we["end"] + 0.05, we["end"] + 0.3), fill_before))

out = np.zeros(0, np.float32); maps = []
nx = int(XF * SR); fin = np.sin(np.linspace(0, np.pi / 2, nx)) ** 2; fout = 1 - fin
def append(x):
    global out
    if len(out) >= nx and len(x) >= nx:
        o = len(out) - nx
        out = np.concatenate([out[:o], out[o:] * fout + x[:nx] * fin, x[nx:]]).astype(np.float32); return o
    o = len(out); out = np.concatenate([out, x]).astype(np.float32); return o
for src, a, b, f in pieces:
    if f > 0: append(np.zeros(int((f + XF) * SR), np.float32))
    o = append(SRC[src][0][int(a * SR):int(b * SR)])
    maps.append((src, a, b, o / SR))
out = np.concatenate([out, np.zeros(int(0.4 * SR), np.float32)])

def piece_of(src, t):
    for m in maps:
        if m[0] == src and m[1] - 1e-3 <= t <= m[2] + 1e-3: return m
    raise ValueError(f"mot hors des morceaux : {src} {t}")

# point de coupe des deux vitesses : au milieu de la pause entre la fin de l'accroche (b2) et b3 (temps du montage ×1)
def t1x(src, i, key):
    w = SRC[src][1][i]; _, pa, pb, po = piece_of(src, w["start"]); return po + min(w[key], pb) - pa
_lastH = [x for x in BEATS if x[0] == HEAD[-1]][0][1][-1]; _first = [x for x in BEATS if x[0] == "b3"][0][1][0]
SPLIT = (t1x(_lastH[0], _lastH[1][-1], "end") + t1x(_first[0], _first[1][0], "start")) / 2
tmap = lambda x: x / TEMPO_HEAD if x < SPLIT else SPLIT / TEMPO_HEAD + (x - SPLIT) / TEMPO
out_beats = []
for bid, parts in BEATS:
    toks = []
    for src, idx in parts:
        for i in idx:
            w = SRC[src][1][i]
            _, pa, pb, po = piece_of(src, w["start"])
            s0 = tmap(po + w["start"] - pa); e0 = tmap(po + min(w["end"], pb) - pa)
            text = FIX.get((src, i), w["text"].strip('"'))
            if text == "" and toks: toks[-1][2] = e0
            elif "|" in text:
                p1, p2 = text.split("|"); m = (s0 + e0) / 2
                toks.append([p1, s0, m]); toks.append([p2, m, e0])
            else: toks.append([text, s0, e0])
    merged = []
    for t in toks:
        if merged and merged[-1][0].endswith("ـ"):   # « الـ », « فـ », « بـ » collés au mot suivant ; « فـ » + mot arabe → « ف » (فألمانيا)
            a = merged[-1][0][:-1] if "\u0621" <= t[0][:1] <= "\u064a" else merged[-1][0]
            merged[-1] = [a + t[0], merged[-1][1], t[2]]   # « الـ », « والـ », « للـ » collés au mot suivant
        else: merged.append(t)
    out_beats.append({"id": bid, "text": " ".join(x[0] for x in merged), "words": [[round(x[1], 3), round(x[2], 3)] for x in merged],
                      "start": round(merged[0][1], 3), "end": round(merged[-1][2], 3)})

tmp = os.path.join(D, "edited_1x.wav")
with wave.open(tmp, "wb") as wf:
    wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes((np.clip(out, -1, 1) * 32767).astype("<i2").tobytes())
ns = int(SPLIT * SR)   # deux vitesses : tête ×1,1, suite ×1,3 (coupe dans un silence), puis recollées
for nm, seg, tp in (("_tete", out[:ns], TEMPO_HEAD), ("_suite", out[ns:], TEMPO)):
    with wave.open(os.path.join(D, nm + "_1x.wav"), "wb") as wf:
        wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes((np.clip(seg, -1, 1) * 32767).astype("<i2").tobytes())
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(D, nm + "_1x.wav"), "-af", f"atempo={tp}", "-ar", str(SR), "-ac", "1", os.path.join(D, nm + ".wav")], check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(D, "_tete.wav"), "-i", os.path.join(D, "_suite.wav"), "-filter_complex", "[0:a][1:a]concat=n=2:v=0:a=1",
                "-ar", str(SR), "-ac", "1", os.path.join(D, "edited.wav")], check=True)
dur = tmap(len(out) / SR)
json.dump({"duration": round(dur, 3), "tempo": TEMPO, "beats": out_beats}, open(os.path.join(D, "edl.json"), "w"), ensure_ascii=False, indent=1)
print(f"edited.wav : {dur:.1f} s (tempo x{TEMPO_HEAD} jusqu'à {SPLIT / TEMPO_HEAD:.2f} s, puis x{TEMPO}), {len(pieces)} morceaux")
for b in out_beats: print(f"{b['id']:>5} {b['start']:6.2f}-{b['end']:6.2f}  {b['text']}")


# --- mastering « voice-off » (SKILL : Voix § 10) -> voice.wav, puis beats.js / timings.js
EP = os.path.dirname(os.path.abspath(__file__))
# v2 (28.11.2026, « rendre la voix plus attirante ») : plus de chaleur (140 Hz), moins de carton (320 Hz), présence 2,8 / 5,2 kHz,
# un peu d'air, compression « radio » un peu plus serrée, léger excitateur d'harmoniques au-dessus de 7 kHz.
CH = ("highpass=f=70,equalizer=f=140:t=q:w=0.9:g=2.5,equalizer=f=320:t=q:w=1.2:g=-3,equalizer=f=2800:t=q:w=1.5:g=1.5,"
      "equalizer=f=5200:t=q:w=1.2:g=2,highshelf=f=10000:g=2,deesser=i=0.5,"
      "acompressor=threshold=-24dB:ratio=3.5:attack=5:release=80:knee=4:makeup=3,aexciter=amount=0.8:drive=6:freq=7000:ceil=16000")
m = subprocess.run(["ffmpeg", "-hide_banner", "-i", os.path.join(D, "edited.wav"), "-af", CH + ",loudnorm=I=-15:TP=-1.5:LRA=11:print_format=json",
                    "-f", "null", "-"], capture_output=True, text=True).stderr
ln = json.loads(m[m.rindex("{"):m.rindex("}") + 1])
LN = (f"loudnorm=I=-15:TP=-1.5:LRA=11:measured_I={ln['input_i']}:measured_TP={ln['input_tp']}:measured_LRA={ln['input_lra']}"
      f":measured_thresh={ln['input_thresh']}:offset={ln['target_offset']}:linear=true")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(D, "edited.wav"), "-af", CH + "," + LN + ",alimiter=limit=0.8:level=0",
                "-ar", str(SR), "-ac", "1", os.path.join(EP, "voice.wav")], check=True)
J = lambda o: json.dumps(o, ensure_ascii=False)
with open(os.path.join(EP, "beats.js"), "w") as f:
    f.write("// AKTE 05 (ArbG Siegburg 2026, « الگروپ ») — texte EXACT de la voix de l'auteur (+ intro commune), mots sans importance retirés.\n"
            "// Un beat = une phrase = un sous-titre. Généré par montage_voix.py (ne pas modifier à la main : corriger FIX dans montage_voix.py).\n"
            "window.BEATS = [\n" + "".join(f"  [{J(b['id'])}, {J(b['text'])}],\n" for b in out_beats) + "];\n")
tim = {"audio": "voice.wav", "duration": round(dur, 3),
       "source": "voix auteur · ElevenLabs Voice Isolator + Scribe · montage par phrase · reprises égalisées · intro commune · tempo x" + str(TEMPO_HEAD) + " (accroche) / x" + str(TEMPO),
       "beats": [{"id": b["id"], "start": b["start"], "end": b["end"], "words": b["words"], "conf": 1} for b in out_beats]}
with open(os.path.join(EP, "timings.js"), "w") as f:
    f.write("// généré par montage_voix.py — minutage mot par mot\nwindow.TIMINGS = " + J(tim) + ";\n")
print("voice.wav, beats.js, timings.js écrits")
