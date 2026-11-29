# AKTE 05 « الگروپ » — bruitages générés par ElevenLabs (sound-generation) : uniquement de VRAIS bruits d'objets (plan : son/plan_son.md).
# Jamais de whoosh, pop, ding, riser, swell, boom, son inversé (= sons « typiques IA »).
# Histoire de messagerie SANS son d'interface : pas de notification, pas de « plop », pas de clic de clavier ; le téléphone est en mode
# silencieux, il ne fait que des bruits PHYSIQUES (le vibreur sur du bois, des doigts sur du verre).
# Usage : python3 son/sons.py out/son        (ne régénère pas un son déjà présent ; clé lue dans $ELEVEN_KEY_FILE)
import json, os, sys, subprocess, concurrent.futures as cf

OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
KEY = open(os.environ["ELEVEN_KEY_FILE"]).read().strip()
REAL = (" Realistic foley recording, close microphone, dry small room, one natural acoustic sound only."
        " No music, no whoosh, no synth, no sci-fi, no cinematic effect, no added reverb.")
S = {  # nom : (durée s, description)
 "room_calm":     (8.0, "Quiet empty room tone, a smartphone lying on a wooden table, faint air and a refrigerator humming very far away. No events."),
 "vib_double":    (1.0, "A smartphone in silent mode vibrating on a wooden table: two short dry buzzes of the vibration motor, the case rattling slightly on the wood."),
 "vib_long":      (1.2, "A smartphone vibrating on a wooden table: one long buzz of the vibration motor, the phone slides a centimetre on the wood."),
 "vib_short":     (0.6, "One very short buzz of a smartphone vibration motor on a wooden table."),
 "vib_hand":      (0.6, "One short buzz of a smartphone vibrating inside a hand, muffled, no table."),
 "vib_call":      (2.2, "A smartphone on a wooden table vibrating for an incoming call: two long regular buzzes with a pause, no ringtone, no melody."),
 "vib_far":       (1.2, "Seven tiny phone vibration buzzes one after another, each one at a different distance: in a bag, in the next room, down a corridor. Very faint."),
 "type_slow":     (3.0, "Thumbs typing slowly on a smartphone glass screen: soft muffled taps of fingertips on glass, no keyboard click sounds."),
 "type_fast":     (3.0, "Thumbs typing fast and hard on a smartphone glass screen in angry bursts: muffled fingertip taps on glass, no click sounds."),
 "tap_glass":     (0.5, "One single fingertip tap on a smartphone glass screen, small dull tap."),
 "thumb_press":   (0.5, "One firm press of a thumb on a smartphone glass screen, a single decisive tap."),
 "marker_circle": (1.0, "A felt-tip marker drawing one quick circle on paper."),
 "marker_x":      (0.7, "A thick felt marker draws one big X across paper, two quick strokes."),
 "marker_line":   (0.8, "A felt-tip marker drawing one quick arrow line on paper."),
 "highlighter":   (0.6, "One stroke of a highlighter pen on paper, soft squeak."),
 "marker_black":  (1.2, "A thick black permanent marker scribbling hard over a line of text on paper, two squeaky pressed strokes."),
 "marker_dots":   (0.8, "A felt-tip pen tapping a dotted line on paper, quick small taps."),
 "doctors_room":  (8.0, "Hospital staff room ambience: a coffee machine humming softly, an occasional drip, ventilation. No voices."),
 "inhale":        (0.6, "A woman's short sharp intake of breath through the mouth, surprised, no voice."),
 "sigh_nose":     (0.8, "A woman's short annoyed exhale through the nose, no voice."),
 "receipt_print": (1.5, "A small thermal receipt printer printing in short bursts, the paper coming out."),
 "heel_tap":      (0.5, "A shoe heel taps once on a linoleum floor."),
 "living_room":   (8.0, "Quiet living room, a distant street behind a closed window. No voices, no music."),
 "sofa_creak":    (1.2, "A fabric sofa creaks as someone settles in and pulls a blanket up."),
 "paper_unfold":  (0.8, "A sheet of paper unfolded by hand."),
 "stamp":         (0.7, "A rubber stamp pressed hard onto a sheet of paper on a wooden desk, one firm thud."),
 "mug_down":      (0.6, "A ceramic mug set down on a wooden table."),
 "magnet":        (0.9, "A fridge magnet falls into a metal gutter, then another magnet clacks onto a whiteboard."),
 "sticky_note":   (0.5, "A paper sticky note pressed onto a board."),
 "ticket_tear":   (0.8, "A thick cardboard ticket torn along a perforation."),
 "tape_strip":    (0.8, "Two short strips of adhesive tape pulled and stuck down."),
 "card_drop":     (0.8, "A thick paper card falls flat onto a wooden table, soft slap."),
 "phone_down":    (0.6, "A smartphone placed face down on a wooden table, dull knock."),
 "summer_window": (8.0, "Summer afternoon heard through an open window: swifts calling in the sky, a lawnmower very far away."),
 "envelope":      (1.2, "A paper envelope slid across a table, torn open, a letter pulled out and unfolded."),
 "pen_write":     (1.0, "A ballpoint pen writing one line on paper."),
 "pen_roll":      (1.2, "A ballpoint pen rolls across a table and drops onto the floor."),
 "pin_cork":      (0.5, "A push pin pressed into a cork board, small tight click."),
 "footsteps":     (2.5, "Five footsteps of one person walking on a linoleum floor, a mug clinks inside a cardboard box he carries."),
 "door":          (2.0, "A door handle pressed down, an office door opens, then swings back and the latch clicks."),
 "courtroom":     (8.0, "Steady quiet room tone of a large courtroom, light reverberation, a chair, papers. No voices."),
 "chair_creak":   (0.8, "An office chair creaks as someone leans back."),
 "page_turn":     (0.8, "One page of paper turned quickly by hand."),
 "safe_door":     (1.0, "The heavy steel door of a small safe swings shut, deep short thud and latch."),
 "safe_dial":     (1.0, "The combination dial of a safe turned, quick ratcheting clicks."),
 "keys":          (0.8, "Two metal keys jingle on their hooks."),
 "metal_thud":    (0.7, "A heavy metal box set down on a hard floor, dull thud."),
 "watch_tick":    (4.0, "A mechanical wristwatch ticking very close, fine and regular."),
 "paper_stack":   (0.8, "A stack of paper dropped flat onto a desk."),
 "paperclip":     (0.5, "A metal paperclip slid onto a stack of paper."),
 "papers_spread": (2.0, "Sheets of paper spread out across a table by hand."),
}

def gen(name):
    f = os.path.join(OUT, name + ".mp3")
    if os.path.exists(f) and os.path.getsize(f) > 1000: return name, "déjà là"
    d, txt = S[name]
    body = json.dumps({"text": txt + REAL, "duration_seconds": max(0.5, d), "prompt_influence": 0.6})
    r = subprocess.run(["curl", "-sS", "-o", f, "-w", "%{http_code}", "-X", "POST", "https://api.elevenlabs.io/v1/sound-generation",
                        "-H", "xi-api-key: " + KEY, "-H", "Content-Type: application/json", "-d", body, "--max-time", "180"],
                       capture_output=True, text=True)
    return name, r.stdout.strip()

if __name__ == "__main__":
    with cf.ThreadPoolExecutor(4) as ex:   # 4 requêtes en parallèle au plus
        for name, st in ex.map(gen, S): print(f"{name:15} {st}")
