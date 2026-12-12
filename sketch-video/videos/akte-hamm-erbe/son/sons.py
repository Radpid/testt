#!/usr/bin/env python3
"""AKTE 10 v4 (« الأرض للطبيب ») — génération de la bibliothèque SFX (ElevenLabs sound-generation).

Pack hybride conforme à son/sfx_pack_plan.md :
- Famille A (9 effets viraux Instagram Reels : motion, tension & twists — 9,0 s)
- Famille B (15 foley acoustiques naturels + 2 boucles d'ambiance — 18,3 s)
- Variantes / replis optionnels (activés uniquement via --include-optional ou --only)

Règles strictes :
- Toujours passer `duration_seconds` explicitement (0.5–3.0 s => 40 crédits/s au lieu de 200 cr forfaitaires).
- Format `mp3_44100_128` (compatible Starter) et modèle `eleven_text_to_sound_v2`.
- Maximum 4 requêtes parallèles ; skip automatique si le fichier existe déjà (> 1 Ko), sauf `--force`.
- Ne jamais afficher la clé API (lue depuis $ELEVEN_KEY_FILE ou le chemin de repli configuré).
- Zéro vibreur de téléphone (`phone_pickup` = combiné/boîtier manipulé sur bois uniquement).

Usage :
  python3 son/sons.py out/son
  python3 videos/akte-hamm-erbe/son/sons.py videos/akte-hamm-erbe/out/son --only fahhh_shock,fahhh_editorial --force
  python3 videos/akte-hamm-erbe/son/sons.py --quota
"""

import argparse
import concurrent.futures as cf
import datetime
import json
import os
import sys
import urllib.error
import urllib.request

DEFAULT_KEY_PATH = os.environ.get("ELEVENLABS_KEY_FILE", "")
EP_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
API_BASE = "https://api.elevenlabs.io/v1"
MODEL_ID = "eleven_text_to_sound_v2"
OUTPUT_FORMAT = "mp3_44100_128"
MAX_WORKERS = 4

REELS_FX = (
    " Clean modern short-form video editing sound effect, punchy studio mix,"
    " crisp transients, tight tail. No background music, no melody, no speech."
)
REELS_VOCAL = (
    " Isolated viral short-form editing sound effect, clean studio compression."
    " No background music, no melody, no instruments, no crowd."
)
FOLEY_DRY = (
    " Realistic foley recording, close microphone, dry small room, single clean"
    " acoustic sound. No music, no whoosh, no synth, no voices, no vibration buzz."
)
AMB_LOOP = (
    " Seamless steady ambient background recording, soft natural stereo width,"
    " constant level. No music, no voices, no speech, no sudden spikes."
)

# nom: (durée_s, prompt_influence, suffixe, loop, description)
CORE_SFX = {
    # --- Famille A : Effets viraux Instagram Reels (9 sons · 9,0 s) ---
    "fahhh_shock": (
        1.2,
        0.45,
        REELS_VOCAL,
        False,
        'Single dramatic raw male voice shouting a loud short exasperated "Faaah!"'
        " exclamation of shock and disbelief, explosive raspy breathy F consonant onset"
        ' bursting into a tense descending open "aaah" yell, drenched in bold wide hall'
        " echo reverb tail fading out cleanly.",
    ),
    "zoom_whoosh": (
        0.7,
        0.60,
        REELS_FX,
        False,
        "Smooth punchy modern cinematic zoom-in air whoosh transition, deep tight"
        " low-mid body sweeping rapidly upward in pitch then cutting clean with subtle"
        " Doppler air pressure.",
    ),
    "whip_swipe": (
        0.5,
        0.65,
        REELS_FX,
        False,
        "Ultra-fast snappy whip-pan swoosh swipe transition for dynamic social media"
        " reel cut, crisp focused air snap, very short dry decay, tight high-mid energy.",
    ),
    "riser_tension": (
        2.2,
        0.55,
        REELS_FX,
        False,
        "Modern documentary suspense tension riser swell, reverse filtered airy shimmer"
        " layered with muted dark bowing pulse building steadily in intensity and pitch"
        " to a tight abrupt cutoff at the end, no final hit.",
    ),
    "riser_short": (
        1.0,
        0.55,
        REELS_FX,
        False,
        "Fast crisp one-second reverse noise and tonal suction riser leading into a"
        " reveal cut, smooth exponential swell stopping dead silent right at the peak,"
        " no boom.",
    ),
    "boom_twist": (
        1.4,
        0.55,
        REELS_FX,
        False,
        "Loud punchy modern Vine-style cinematic bass boom impact for a dramatic"
        " documentary plot twist, full strong initial low thump and clear warm midrange"
        " knock dropping smoothly into a rich deep resonant boom tail, mastered full"
        " studio level, clean without harsh clipping.",
    ),
    "record_scratch": (
        0.6,
        0.65,
        REELS_FX,
        False,
        "Short sharp single vinyl record scratch brake stop, turntable needle pulled"
        " cleanly backward halting momentum for a sudden narrative twist, crisp dry"
        " analog texture.",
    ),
    "shutter_snap": (
        0.6,
        0.70,
        REELS_FX,
        False,
        "Crisp vintage mechanical DSLR camera shutter click and mirror snap freezing a"
        " documentary evidence photo, tight tactile metallic transient, dry clean close"
        " pickup.",
    ),
    "cash_snap": (
        0.8,
        0.65,
        REELS_FX,
        False,
        "Crisp satisfying riffle snap of fresh thick euro paper banknotes fanned and"
        " snapped smartly between fingers once, sharp snappy paper texture, bright close"
        " studio microphone.",
    ),
    # --- Famille B : Foley acoustique naturel (15 sons · 18,3 s) ---
    "map_unfold": (
        1.0,
        0.65,
        FOLEY_DRY,
        False,
        "Large thick folded paper cadastral land map unfolded briskly flat onto a solid"
        " wooden desk by hand, crisp heavy paper creases snapping open.",
    ),
    "page_flip": (
        0.6,
        0.70,
        FOLEY_DRY,
        False,
        "Single crisp thick legal document paper sheet turned cleanly by hand over a"
        " wooden table, brisk natural dry rustle.",
    ),
    "pen_sign": (
        1.2,
        0.65,
        FOLEY_DRY,
        False,
        "Fountain pen nib scratching briskly across thick notary parchment paper to sign"
        " a handwritten signature, realistic ink-on-grain friction.",
    ),
    "wax_seal": (
        0.8,
        0.72,
        FOLEY_DRY,
        False,
        "Close tactile foley of a small heavy solid brass signet stamp tapping and"
        " pressing firmly into thick warm wax seal on heavy cardboard over an oak desk,"
        " short dense wooden dull thump and tiny tacky release peel. No hiss, no air puff,"
        " no breath, no blow.",
    ),
    "stamp_thud": (
        0.7,
        0.70,
        FOLEY_DRY,
        False,
        "Heavy wooden official rubber stamp slammed firmly once onto a thick paper"
        " folder on a solid oak desk, decisive crisp thud and slight spring click.",
    ),
    "gavel_slam": (
        1.0,
        0.70,
        FOLEY_DRY,
        False,
        "Single authoritative wooden courtroom judge gavel struck decisively onto a"
        " hardwood sounding block, crisp natural wood crack with subtle short courtroom"
        " decay.",
    ),
    "paper_burst": (
        1.2,
        0.55,
        FOLEY_DRY,
        False,
        "Leather briefcase clasp popping suddenly open followed immediately by a chaotic"
        " burst of crumpled paper bills and invoices rustling and scattering across a"
        " desk.",
    ),
    "paper_crack": (
        0.9,
        0.65,
        FOLEY_DRY,
        False,
        "Thick framed stiff certificate parchment paper sharply bending, cracking and"
        " starting to tear slightly, tense crisp dry fiber snap.",
    ),
    "teacup_clink": (
        0.7,
        0.72,
        FOLEY_DRY,
        False,
        "Clear close-microphone foley of a porcelain teacup set squarely down onto a"
        " ceramic saucer resting on a wooden kitchen table, one crisp warm resonant"
        " ceramic double-clink at strong clean recording level.",
    ),
    "footsteps_gravel": (
        1.8,
        0.65,
        FOLEY_DRY,
        False,
        "Three slow steady footsteps of leather boots walking across dry countryside"
        " farm courtyard gravel, distinct natural stone crunch on each step.",
    ),
    "door_knock": (
        0.9,
        0.70,
        FOLEY_DRY,
        False,
        "Two polite firm knuckle knocks on a solid wooden front house door of a"
        " countryside home, natural hollow wood resonance, dry close mic.",
    ),
    "phone_pickup": (
        0.8,
        0.75,
        FOLEY_DRY,
        False,
        "Solid plastic telephone handset picked up cleanly off a wooden bedside table,"
        " soft dry tactile knock and click of lifting the casing. No vibration buzz, no"
        " ringtone, no dial tone, no beep, no notification sound.",
    ),
    "ribbon_snip": (
        0.7,
        0.70,
        FOLEY_DRY,
        False,
        "Sharp steel tailor scissors closing with one clean crisp decisive metallic snip"
        " cutting straight through a taut woven fabric ribbon.",
    ),
    "farm_breeze": (
        3.0,
        0.50,
        AMB_LOOP,
        True,
        "Gentle calm rural German countryside afternoon breeze brushing softly through"
        " tall meadow grass and distant tree leaves, peaceful open air atmosphere.",
    ),
    "court_room": (
        3.0,
        0.50,
        AMB_LOOP,
        True,
        "Very quiet calm natural room tone of a large empty European courthouse hall,"
        " subtle neutral spacious air ambience only.",
    ),
}

OPTIONAL_SFX = {
    "fahhh_editorial": (
        1.2,
        0.45,
        REELS_VOCAL,
        False,
        'Hybrid viral shock impact blending a deep strained raspy male vocal yell "faaah!"'
        " layered behind a punchy dark low sub impact with sleek moody hall reverb tail,"
        " intense documentary plot-twist energy, serious not goofy.",
    ),
    "sub_drop": (
        1.1,
        0.60,
        REELS_FX,
        False,
        "Clean cinematic sub-bass drop impact swooping deep down from warm chest punch"
        " to low rumble with subtle airy transient hit on frame one, tight tail.",
    ),
    "tape_stop_el": (
        0.8,
        0.60,
        REELS_FX,
        False,
        "Smooth classic analog cassette tape machine power-down stop effect, pitch"
        " winding rapidly downward to dead silence, warm subtle hiss.",
    ),
    "glint_chime_el": (
        0.8,
        0.60,
        REELS_FX,
        False,
        "Subtle refined single high crystalline sparkle glint chime ping, delicate bright"
        " shimmer fading smoothly in under a second, editorial documentary highlight.",
    ),
    "pop_soft_el": (
        0.5,
        0.65,
        REELS_FX,
        False,
        "Single clean warm organic bubble pop UI accent sound, gentle muted pluck, ultra"
        " short tight finish, pleasant modern explainer reel click.",
    ),
    "marker_swipe": (
        0.6,
        0.70,
        FOLEY_DRY,
        False,
        "Single brisk firm stroke of a broad chisel-tip yellow highlighter marker sliding"
        " horizontally across thick matte paper, clean soft fibrous squeak.",
    ),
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


def generate_one(name: str, spec: tuple, out_dir: str, key: str, force: bool, model_id: str) -> dict:
    dur, influence, suffix, loop, desc = spec
    dur = round(max(0.5, min(3.0, float(dur))), 2)
    dest = os.path.join(out_dir, f"{name}.mp3")
    if not force and os.path.exists(dest) and os.path.getsize(dest) > 1000:
        return {"name": name, "status": "skip", "bytes": os.path.getsize(dest), "cost": 0, "dur_req": dur}

    payload = {
        "text": desc + suffix,
        "duration_seconds": dur,
        "prompt_influence": influence,
        "model_id": model_id,
    }
    if loop:
        payload["loop"] = True

    body = json.dumps(payload).encode("utf-8")
    url = f"{API_BASE}/sound-generation?output_format={OUTPUT_FORMAT}"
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
    try:
        with urllib.request.urlopen(req, timeout=180) as resp:
            audio = resp.read()
            code = resp.status
            cost_hdr = resp.headers.get("character-cost")
            cost = int(cost_hdr) if (cost_hdr and cost_hdr.isdigit()) else None
        if code != 200 or len(audio) <= 1000:
            return {"name": name, "status": f"bad_resp({code},{len(audio)}B)", "bytes": len(audio), "cost": cost, "dur_req": dur}
        tmp = dest + ".tmp"
        with open(tmp, "wb") as fh:
            fh.write(audio)
        os.replace(tmp, dest)
        return {"name": name, "status": "ok", "bytes": len(audio), "cost": cost, "dur_req": dur}
    except urllib.error.HTTPError as exc:
        err_snip = ""
        try:
            err_snip = exc.read().decode("utf-8", errors="replace")[:160].replace("\n", " ")
        except Exception:
            pass
        return {"name": name, "status": f"http_{exc.code}: {err_snip}", "bytes": 0, "cost": 0, "dur_req": dur}
    except Exception as exc:
        return {"name": name, "status": f"err_{type(exc).__name__}", "bytes": 0, "cost": 0, "dur_req": dur}


def main() -> int:
    parser = argparse.ArgumentParser(description="Génère les SFX AKTE 10 v4 via ElevenLabs.")
    parser.add_argument("out_dir", nargs="?", default=os.path.join(EP_DIR, "out", "son"))
    parser.add_argument("--only", help="Liste séparée par des virgules de sons à générer")
    parser.add_argument("--include-optional", action="store_true", help="Inclure aussi OPTIONAL_SFX")
    parser.add_argument("--force", action="store_true", help="Régénérer même si le MP3 existe (> 1 Ko)")
    parser.add_argument("--model", default=MODEL_ID, help=f"Modèle ElevenLabs (défaut: {MODEL_ID})")
    parser.add_argument("--quota", action="store_true", help="Afficher uniquement le quota restant")
    args = parser.parse_args()

    key = load_api_key()
    if args.quota:
        print_quota(key, "quota")
        return 0

    catalog = dict(CORE_SFX)
    catalog.update(OPTIONAL_SFX)

    if args.only:
        names = [n.strip() for n in args.only.split(",") if n.strip()]
        unknown = [n for n in names if n not in catalog]
        if unknown:
            print(f"Erreur : sons inconnus : {', '.join(unknown)}", file=sys.stderr)
            return 2
    else:
        names = list(CORE_SFX.keys()) + (list(OPTIONAL_SFX.keys()) if args.include_optional else [])

    os.makedirs(args.out_dir, exist_ok=True)
    print_quota(key, "before")
    est_s = sum(max(0.5, min(3.0, float(catalog[n][0]))) for n in names)
    print(f"Target: {len(names)} sounds ({est_s:.1f} s max, ~{round(est_s * 40)} cr if none skipped) -> {args.out_dir}")

    results = []
    with cf.ThreadPoolExecutor(max_workers=MAX_WORKERS) as ex:
        futs = [ex.submit(generate_one, n, catalog[n], args.out_dir, key, args.force, args.model) for n in names]
        for fut in futs:
            res = fut.result()
            results.append(res)
            print(
                f"  {res['name']:18s} {res['status']:10s} req={res['dur_req']:4.1f}s"
                f" size={res['bytes']:6d}B cost={res['cost']}"
            )

    total_cost = sum(r["cost"] for r in results if isinstance(r["cost"], int))
    ok_n = sum(1 for r in results if r["status"] == "ok")
    skip_n = sum(1 for r in results if r["status"] == "skip")
    fail_n = len(results) - ok_n - skip_n
    print(f"Summary: ok={ok_n} skip={skip_n} fail={fail_n} reported_cost={total_cost} cr")
    print_quota(key, "after")
    return 1 if fail_n else 0


if __name__ == "__main__":
    raise SystemExit(main())
