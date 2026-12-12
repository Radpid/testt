#!/usr/bin/env python3
"""AKTE 10 v4 (« الأرض للطبيب ») — plan et génération de la musique stéréo (ElevenLabs Music).

Écrit `son/musique_plan.json` et génère `out/son/music.mp3` (90 500 ms = 90,5 s, mp3_44100_128,
model_id=music_v1), aligné sur la voix verrouillée (`voice.wav` = 85,524 s, vidéo totale ~89,4 s
avec l'affiche-résumé finale `st.summary`).

Sections ≥ 3 000 ms (somme exacte = 90 500 ms) :
  - M1 Hook                             :  0,00 ->  5,55 s ( 5 550 ms)
  - M2 Ferme & 1985                     :  5,55 -> 17,35 s (11 800 ms)
  - M3 Hausarzt & Deal 250k             : 17,35 -> 36,10 s (18 750 ms)
  - M4 Bascule décès (muté dans mixage) : 36,10 -> 41,15 s ( 5 050 ms)
  - M5 Twist faillite & Insolvenzverw.  : 41,15 -> 50,40 s ( 9 250 ms)
  - M6 Match tribunaux 2024–2026        : 50,40 -> 69,00 s (18 600 ms)
  - M7 Avertissement & Question finale  : 69,00 -> 90,50 s (21 500 ms)

Usage (depuis sketch-video/) :
  python3 videos/akte-hamm-erbe/son/musique.py [--plan-seul] [--force] [--quota]
"""

import argparse
import datetime
import json
import os
import sys
import urllib.error
import urllib.request

DEFAULT_KEY_PATH = os.environ.get("ELEVENLABS_KEY_FILE", "")
EP_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SON_DIR = os.path.join(EP_DIR, "son")
PLAN_PATH = os.path.join(SON_DIR, "musique_plan.json")
OUT_PATH = os.path.join(EP_DIR, "out", "son", "music.mp3")
API_BASE = "https://api.elevenlabs.io/v1"
OUTPUT_FORMAT = "mp3_44100_128"
TOTAL_MS = 90500

POSITIVE_GLOBAL = [
    "modern acoustic investigative documentary storytelling score for short-form Instagram Reels",
    "felt upright piano, crisp intimate close microphone",
    "low pizzicato strings, double bass and cello",
    "warm expressive solo bowed cello",
    "clean dry wooden chamber room acoustic",
    "D minor tonal center, cinematic yet light and gripping",
    "sparse transparent arrangement leaving generous midrange headroom for a voice-over",
    "purely instrumental, refined European editorial tone",
]

NEGATIVE_GLOBAL = [
    "vocals",
    "singing",
    "choir",
    "humming",
    "speech",
    "spoken word",
    "drums",
    "drum kit",
    "kick drum",
    "snare",
    "hi-hat",
    "percussion loop",
    "EDM",
    "electronic",
    "synthesizers",
    "synth pad",
    "whooshes",
    "risers",
    "swells",
    "sub drops",
    "booms",
    "trailer hits",
    "braams",
    "sound effects",
    "beeps",
    "ringtones",
    "electric guitar",
    "loud brass",
    "heavy reverb",
    "muddy bass",
    "silence",
    "dead air",
    "long pauses",
    "early ending",
    "stop playing",
    "fade out early",
]

# (section_name, duration_ms, positive_local_styles, negative_local_styles)
# Note : ne jamais mettre "silence/stillness/fade out/ending" dans M1–M7 (music_v1 peut couper
# trop tôt) ; le silence solennel b11 (38,43–41,15 s) et le fade-out final 2,2 s sont appliqués
# proprement dans mixage.py.
SECTIONS_SPEC = [
    (
        "M1 Hook",
        5550,
        [
            "immediate gripping investigative hook from the first beat",
            "crisp dry low pizzicato double bass and cello ostinato at 110 bpm",
            "tense intriguing felt upright piano minor chord stabs",
            "continuous unbroken playing, modern documentary Reel vibe",
        ],
        ["slow intro", "pause", "silence", "drums"],
    ),
    (
        "M2 Ferme & 1985",
        11800,
        [
            "warm human tender rural storytelling, steady 86 bpm",
            "singing expressive solo bowed cello melody sustained gracefully",
            "continuous gentle arpeggiated felt upright piano chords in F major and D minor",
            "intimate nostalgic wooden chamber warmth, steady level",
        ],
        ["aggressive", "silence", "pause", "drums", "horror"],
    ),
    (
        "M3 Hausarzt & Deal 250k",
        18750,
        [
            "steady clockwork pizzicato double bass and cello groove at 104 bpm",
            "mysterious rhythmic felt upright piano repeating subtle motif",
            "continuous investigative pulse like a true-story legal mystery unfolding",
            "light active momentum with clean midrange space for narration",
        ],
        ["silence", "pause", "drums", "loud brass"],
    ),
    (
        "M4 Bascule décès",
        5050,
        [
            "solemn warm sustained low bowed cello legato chord at steady audible level",
            "gentle sparse felt upright piano held chords underneath, slower dignified feel",
            "continuous unbroken chamber sound across the full five seconds",
        ],
        ["silence", "complete stop", "fast", "drums", "bells"],
    ),
    (
        "M5 Twist faillite & Insolvenzverwalter",
        9250,
        [
            "sharp energetic dry staccato entry right on beat one",
            "driving nervous low pizzicato double bass and cello pulse at 114 bpm",
            "punchy rhythmic felt upright piano low minor chords, tight momentum",
            "continuous unbroken investigative urgency across the whole section",
        ],
        ["silence", "pause", "gap", "slow", "drums"],
    ),
    (
        "M6 Match tribunaux 2024–2026",
        18600,
        [
            "continuous energetic courtroom storytelling groove at 114 bpm with zero pauses",
            "steady interlocking pizzicato double bass and cello carrying nonstop rhythm",
            "resonant expressive bowed cello soaring nobly with bright piano harmonies in the middle",
            "firm resolute D minor felt piano chords maintaining strong uninterrupted pulse through the end",
        ],
        ["silence", "pause", "gap", "stop", "fade out", "drums", "choir"],
    ),
    (
        "M7 Avertissement & Question finale",
        21500,
        [
            "unbroken continuous instrumental groove from start to the very last second, 108 bpm",
            "firm clear crisp felt upright piano chords with grounded cello pulse in the first half",
            "lively catchy light pizzicato strings and bright curious upright piano riff in the second half",
            "keeps playing steadily right through second 90 with warm upbeat investigative resolution",
        ],
        ["silence", "early ending", "fade out", "pause", "gap", "stop", "drums", "vocals"],
    ),
]


def build_plan() -> dict:
    total = sum(ms for _, ms, _, _ in SECTIONS_SPEC)
    assert total == TOTAL_MS, f"Section sum {total} != {TOTAL_MS}"
    sections = []
    for name, dur_ms, pos, neg in SECTIONS_SPEC:
        assert dur_ms >= 3000, f"Section {name} too short: {dur_ms} ms"
        sections.append(
            {
                "section_name": name,
                "positive_local_styles": pos,
                "negative_local_styles": neg,
                "duration_ms": dur_ms,
                "lines": [],
            }
        )
    return {
        "composition_plan": {
            "positive_global_styles": POSITIVE_GLOBAL,
            "negative_global_styles": NEGATIVE_GLOBAL,
            "sections": sections,
        },
        "model_id": "music_v1",
    }


def load_api_key() -> str:
    path = os.environ.get("ELEVEN_KEY_FILE", DEFAULT_KEY_PATH)
    with open(path, "r", encoding="utf-8") as fh:
        raw = fh.read().strip()
    if "=" in raw and not raw.startswith("sk_"):
        raw = raw.split("=", 1)[1].strip().strip('"').strip("'")
    if not raw:
        raise RuntimeError("Empty ElevenLabs key file")
    return raw


def print_quota(key: str, label: str = "quota") -> None:
    req = urllib.request.Request(
        f"{API_BASE}/user/subscription",
        headers={"xi-api-key": key, "Accept": "application/json"},
        method="GET",
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    used = data.get("character_count")
    limit = data.get("character_limit")
    rem = (limit - used) if (isinstance(used, int) and isinstance(limit, int)) else None
    reset_ts = data.get("next_character_count_reset_unix")
    reset_iso = (
        datetime.datetime.fromtimestamp(reset_ts, tz=datetime.timezone.utc).isoformat()
        if reset_ts
        else None
    )
    print(
        f"[{label}] tier={data.get('tier')} used={used} limit={limit}"
        f" remaining={rem} reset_utc={reset_iso}"
    )


def main() -> int:
    parser = argparse.ArgumentParser(description="Génère la musique stéréo AKTE 10 v4 via ElevenLabs Music.")
    parser.add_argument("--plan-seul", action="store_true", help="Écrire uniquement son/musique_plan.json")
    parser.add_argument("--force", action="store_true", help="Régénérer même si music.mp3 existe")
    parser.add_argument("--quota", action="store_true", help="Afficher uniquement le quota ElevenLabs")
    parser.add_argument("-o", "--output", default=OUT_PATH, help=f"Chemin MP3 sortie (défaut: {OUT_PATH})")
    args = parser.parse_args()

    if args.quota:
        print_quota(load_api_key(), "quota")
        return 0

    plan = build_plan()
    os.makedirs(SON_DIR, exist_ok=True)
    with open(PLAN_PATH, "w", encoding="utf-8") as fh:
        json.dump(plan, fh, ensure_ascii=False, indent=2)
        fh.write("\n")

    secs = plan["composition_plan"]["sections"]
    cursor = 0.0
    print(f"Plan écrit -> {PLAN_PATH} (total = {TOTAL_MS / 1000:.2f} s) :")
    for s in secs:
        d = s["duration_ms"] / 1000.0
        print(f"  - {s['section_name']:38s} {cursor:5.2f} -> {cursor + d:5.2f} s ({s['duration_ms']:5d} ms)")
        cursor += d

    if args.plan_seul:
        return 0

    if not args.force and os.path.exists(args.output) and os.path.getsize(args.output) > 10000:
        print(f"Skip: {args.output} existe déjà ({os.path.getsize(args.output)} B). Utiliser --force pour régénérer.")
        return 0

    key = load_api_key()
    print_quota(key, "before")
    os.makedirs(os.path.dirname(os.path.abspath(args.output)), exist_ok=True)
    body = json.dumps(plan, ensure_ascii=False).encode("utf-8")
    url = f"{API_BASE}/music?output_format={OUTPUT_FORMAT}"
    req = urllib.request.Request(
        url,
        data=body,
        headers={
            "xi-api-key": key,
            "Content-Type": "application/json",
            "Accept": "audio/mpeg",
        },
        method="POST",
    )
    import time

    for attempt in range(1, 4):
        try:
            with urllib.request.urlopen(req, timeout=600) as resp:
                audio = resp.read()
                code = resp.status
                cost_hdr = resp.headers.get("character-cost")
            if code != 200 or len(audio) <= 10000:
                print(f"Erreur réponse API: HTTP {code}, taille={len(audio)} B", file=sys.stderr)
                return 1
            tmp = args.output + ".tmp"
            with open(tmp, "wb") as fh:
                fh.write(audio)
            os.replace(tmp, args.output)
            print(f"OK -> {args.output} ({len(audio)} B, character-cost={cost_hdr})")
            break
        except urllib.error.HTTPError as exc:
            err = exc.read().decode("utf-8", errors="replace")[:300]
            if exc.code in (429, 502, 503, 504) and attempt < 3:
                wait_s = 6 * attempt
                print(f"HTTP {exc.code} (tentative {attempt}/3), nouvelle tentative dans {wait_s} s…", file=sys.stderr)
                time.sleep(wait_s)
                continue
            print(f"HTTP {exc.code}: {err}", file=sys.stderr)
            return 1
        except Exception as exc:
            print(f"Erreur {type(exc).__name__}", file=sys.stderr)
            return 1

    print_quota(key, "after")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
