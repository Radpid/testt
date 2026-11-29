# AKTE 05 « الگروپ » — la musique se recompose sur la voix : sections calées sur les repères (cuetimes.mjs), plan écrit dans
# son/musique_plan.json, puis générée par ElevenLabs Music (music_v1) dans out/son/music.mp3.
# Usage (depuis sketch-video/) : ELEVEN_KEY_FILE=… python3 videos/akte-siegburg-whatsapp/son/musique.py <durée_totale_s> [--plan-seul]
import json, os, subprocess, sys
EP = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOTAL = float(sys.argv[1])
G = ["light ironic acoustic jazz trio for a true-story explainer", "upright double bass, pizzicato", "finger snaps on beats 2 and 4",
     "brushes on a snare drum", "muted jazz guitar", "dry close recording, small room", "swing feel, around 104 bpm", "F minor blues colour",
     "playful, tongue-in-cheek", "clean sparse mix with lots of space for a voice-over"]
N = ["vocals", "choir", "impacts", "whooshes", "risers", "swells", "booms", "beeps", "notification sounds", "ringtones", "synthesizers",
     "sub drops", "hand claps", "cymbal crashes", "EDM", "trailer music", "electric bass", "loud brass", "reverb tails"]
# (début = repère, nom, styles, à éviter) — plan_son.md § 3
SEC = [
 ("0", "Hook", ["mischievous two-bar pizzicato double bass riff", "finger snaps on 2 and 4", "a full beat of silence early on, then the riff restarts", "muted guitar asks a question with two chords at the end"], ["drums", "piano"]),
 ("i1", "Author intro", ["the same riff, lighter", "double bass alone, then very soft brushes", "relaxed, under the voice"], ["guitar solo", "busy"]),
 ("b4", "The group, Thursday", ["walking double bass", "finger snaps", "small muted guitar touches", "everyday, good-natured, then tender: bass and brushes only"], ["piano", "loud"]),
 ("b6", "Saturday", ["irritation building up, comic", "bass moves to eighth notes", "snaps on every beat, ghost notes on the snare", "guitar strums on the offbeat", "builds by adding instruments, no crescendo"], ["synth", "riser"]),
 ("b9", "The last line", ["everything drops out except the double bass", "a few single plucked notes, deadpan", "two notes going down, the last one unresolved", "stops abruptly at the end"], ["drums", "guitar", "snaps"]),
 ("b11@أنها", "After", ["sober and a little sad, no more irony", "arco double bass, long low notes", "felt upright piano, two or three sparse notes", "no snaps", "the bass alone at the end"], ["swing", "snaps", "drums"]),
 ("b14", "Court", ["a dry exchange, question and answer", "two pizzicato notes, then one arco note", "very light brushes"], ["melody", "loud"]),
 ("b16", "The judgment", ["serious but not dramatic", "the opening riff at half tempo played arco", "ends on a sustained unresolved chord, in suspense"], ["drums", "snaps"]),
 ("b18", "The rule", ["clear and calm, something to remember", "the walking bass comes back, relaxed", "finger snaps on 2 and 4", "muted guitar"], ["dark", "piano"]),
 ("b19@end", "Ending and poster", ["the opening riff returns", "the cadence resolves", "one last finger snap alone", "a light reprise of the riff, clean ending"], ["fade-out", "drums"]),
]
cues = [s[0] for s in SEC if s[0] != "0"]
r = subprocess.run(["node", "tools/cuetimes.mjs", os.path.join(EP, "index.html")] + cues, capture_output=True, text=True, check=True)
T = dict(json.loads(r.stdout.strip().splitlines()[-1])); T["0"] = 0.0
bounds = [round(T[s[0]] * 1000) for s in SEC] + [round(TOTAL * 1000)]
sections = [{"section_name": s[1], "positive_local_styles": s[2], "negative_local_styles": s[3], "duration_ms": bounds[i + 1] - bounds[i], "lines": []}
            for i, s in enumerate(SEC)]
assert all(x["duration_ms"] >= 3000 for x in sections), [(x["section_name"], x["duration_ms"]) for x in sections]   # minimum de l'API
plan = {"composition_plan": {"positive_global_styles": G, "negative_global_styles": N, "sections": sections}, "model_id": "music_v1"}
json.dump(plan, open(os.path.join(EP, "son", "musique_plan.json"), "w"), ensure_ascii=False, indent=1)
print("sections :", ", ".join(f"{x['section_name']} {x['duration_ms'] / 1000:.1f} s" for x in sections))
if "--plan-seul" in sys.argv: sys.exit(0)
KEY = open(os.environ["ELEVEN_KEY_FILE"]).read().strip()
out = os.path.join(EP, "out", "son", "music.mp3")
r = subprocess.run(["curl", "-sS", "-o", out, "-w", "%{http_code}", "-X", "POST", "https://api.elevenlabs.io/v1/music?output_format=mp3_44100_128",
                    "-H", "xi-api-key: " + KEY, "-H", "Content-Type: application/json", "--data-binary", "@" + os.path.join(EP, "son", "musique_plan.json"),
                    "--max-time", "600"], capture_output=True, text=True)
print("music.mp3 :", r.stdout.strip())
