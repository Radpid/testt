# AKTE 05 « الگروپ » — placement des bruitages sur les repères de la voix de l'auteur (sons générés : son/sons.py ; plan : son/plan_son.md).
# Sons NATURELS seulement ; AUCUN son d'interface (le téléphone est en silencieux : vibreur sur du bois, doigts sur du verre).
# Champs : s = son, at = repère, off = décalage (s), g = gain (dB, son ramené à 0 dBFS de crête), dur = durée max,
#          until = repère de fin (le son boucle jusque-là), fade = fondu de sortie, src = départ dans le fichier
# Repères = ceux de la page (beats.js : SES mots, 29.11.2026). Un repère tout en chiffres est un RANG (b1@5 = « 1000 »).
def E(s, at, g, off=0.0, **k): return dict(s=s, at=at, g=g, off=off, **k)

P = [
 # 1 · accroche : le tribunal répond dans le fil
 E("room_calm", "0", -36, until="b2", fade=0.2),
 E("vib_double", "0", -10),
 E("marker_circle", "b1@message", -22),
 E("highlighter", "b1@فـWhatsApp", -24),
 E("vib_long", "b1@5", -10, off=0.1),
 # 2 · elle, le ticket
 E("doctors_room", "b2", -30, until="b3", fade=0.15),
 E("vib_hand", "b2@والمحكمة", -14),
 E("inhale", "b2@حكمات", -22),
 E("receipt_print", "b2@تخلصهم", -18, dur=0.9, fade=0.1),
 E("heel_tap", "b2@جيبها", -14),
 # 3 · pas un patient, un collègue
 E("room_calm", "b3", -36, until="b3b", fade=0.15, src=2.0),
 E("marker_line", "b3@كتباتش", -24),
 E("marker_x", "b3@مريض", -16, off=0.12),
 E("marker_circle", "b3@زميل", -22),
 # 3b · la carte : quinze petites bulles (des doigts sur du verre, très légers), toi au milieu
 E("page_turn", "b3b", -20, off=-0.05),
 E("type_slow", "b3b@الغلطة", -28, until="b3b@لأي", fade=0.1),
 E("pin_cork", "b3b@هنا", -18),
 # 4 · l'intro
 E("vib_short", "i1", -16),
 E("tap_glass", "i3@j'aime", -22),
 E("tap_glass", "i3@abonne", -22, src=0.05),
 # 5 · le groupe
 E("vib_short", "b4", -16),
 E("doctors_room", "b4", -36, until="b5", fade=0.3, src=3.0),
 E("type_slow", "b4@5", -24, dur=0.5, fade=0.1),
 E("vib_short", "b4@les", -20),
 E("page_turn", "b4@les", -24, off=0.1),
 E("vib_short", "b4@الكونجيات", -20),
 E("vib_short", "b4@الكادوات", -20),
 E("paper_unfold", "b4@الكادوات", -24, off=0.1),
 # 6 · jeudi, le canapé
 E("vib_short", "b5", -16),
 E("living_room", "b5", -32, until="b6", fade=0.3),
 E("sofa_creak", "b5", -22, off=0.3),
 E("paper_unfold", "b5@مشى", -18),
 E("stamp", "b5@للمستعجلات", -14),
 E("pen_write", "b5@سبيطارهم", -24, dur=0.6, fade=0.1),
 E("type_slow", "b5@وكتب", -22, until="b5@مريض", fade=0.1),
 E("mug_down", "b5@مريض", -22, off=0.2),
 # 7 · samedi, la salle des médecins
 E("vib_short", "b6", -16),
 E("doctors_room", "b6", -30, until="b7", fade=0.2),
 E("type_fast", "b6", -20, off=0.1, until="b7", fade=0.1),
 E("sigh_nose", "b6", -22, off=0.35),
 E("sticky_note", "b6@الزميلة", -26, off=0.25),
 E("magnet", "b6@تاخد", -12),
 E("magnet", "b6@gardes", -12, src=0.05),
 # 8 · le brouillon : 549 €
 E("type_fast", "b7", -20, off=0.2, dur=0.7, fade=0.1, src=0.6),
 E("type_fast", "b7@4", -20, dur=0.7, fade=0.1, src=1.3),
 E("highlighter", "b7@4", -24, off=0.3),
 E("ticket_tear", "b7@حيت", -12),
 E("card_drop", "b7@حيت", -22, off=0.35),
 E("type_fast", "b7@voyage", -22, dur=0.6, fade=0.1, src=2.0),
 # 9 · les diagnostics
 E("marker_line", "b8", -24),
 E("marker_black", "b8@كتبات", -14),
 E("marker_black", "b8@diagnostic", -14, off=0.3, src=0.1),
 E("card_drop", "b8@عاوداتهم", -18),
 E("marker_dots", "b8@ليها", -26),
 E("marker_x", "b8@المستعجلات", -20, off=0.2),
 # 10 · la dernière ligne : elle s'écrit pendant « وزادت، هادا راه غير… », puis SA phrase dessous ; l'appui du pouce
 E("tape_strip", "b9", -20, off=-0.1),
 E("type_fast", "b9", -18, off=0.05, until="b10@كيتبوحط", fade=0.05),
 E("highlighter", "b10@راه", -22),
 E("pen_write", "b10@كيتبوحط", -24, dur=0.8, fade=0.1),
 E("thumb_press", "b10@end", -12, off=-0.05),
 # 11 · le silence : seulement le fond de la pièce et sept vibreurs lointains
 E("room_calm", "b10@end", -38, until="b11", fade=0.1, src=4.0),
 E("vib_far", "b10@end", -26, off=0.3, dur=0.9, fade=0.1),
 # 12 · l'été, la lettre
 E("phone_down", "b11", -14),
 E("summer_window", "b11", -30, until="b12@فمشى", fade=0.3),
 E("envelope", "b11", -18, off=0.12),
 E("pen_write", "b11@طلب", -24, dur=0.7, fade=0.1),
 E("pen_roll", "b11@تعاود", -26, dur=0.4, fade=0.1),
 E("stamp", "b12@كتباتهاش", -10),
 E("pen_roll", "b12@كتباتهاش", -18, off=0.15, src=0.3),
 # 13 · « Plans » : Siegburg
 E("vib_hand", "b12@فمشى", -16, off=0.3),
 E("type_slow", "b12@Arbeitsgericht", -22, dur=0.6, fade=0.1),
 E("card_drop", "b12@فمدينة", -24),
 E("pin_cork", "b12@Siegburg", -14),
 # 14 · il part
 E("vib_short", "b13", -16),
 E("doctors_room", "b13", -36, until="b14", fade=0.3, src=1.5),
 E("magnet", "b13", -16, off=0.3, dur=0.5),
 E("footsteps", "b13@حتى", -18),
 E("door", "b13@حتى", -16, off=0.5),
 # 15–16 · l'appel vidéo, le tribunal
 E("vib_call", "b14", -12, off=0.2),
 E("tap_glass", "b14", -20, off=0.45),
 E("courtroom", "b14", -30, off=0.5, until="b16", fade=0.4),
 E("marker_dots", "b14@70%", -22),
 E("pen_write", "b15@جاوباتها", -24, dur=0.5, fade=0.1),
 E("marker_black", "b15@30%", -20, dur=0.6, fade=0.1),
 E("marker_line", "b15@ماشي", -16),
 E("chair_creak", "b15@privé", -22),
 # 17 · le jugement dans le fil : la somme (le même vibreur qu'à la 1re seconde), puis l'interdiction
 E("vib_short", "b16", -14),
 E("room_calm", "b16", -36, until="b18", fade=0.3, src=1.0),
 E("vib_long", "b16@بـ1000", -10, off=0.25),
 E("marker_dots", "b16@تعويض", -26),
 E("receipt_print", "b16@لداك", -18, off=0.1, dur=0.9, fade=0.15),
 E("stamp", "b16@ممنوع", -16, off=0.15),
 # 18 · première instance
 E("ticket_tear", "b17", -22, off=0.4),
 E("watch_tick", "b17", -30, off=0.25, until="b18", fade=0.2),
 E("type_slow", "b17@لقيناش", -22, off=-0.2, until="b17@ولى", fade=0.1),
 # 19 · la règle (1)
 E("vib_short", "b18", -16),
 E("type_slow", "b18@كتب", -20, off=0.1, dur=0.5, fade=0.1),
 E("marker_x", "b18@غير", -16),
 E("highlighter", "b18@krank", -22),
 E("type_slow", "b18@يعني", -20, dur=0.6, fade=0.1, src=1.0),
 E("marker_circle", "b18@المريض", -22, dur=0.5),
 # 20 · la règle (2) : le coffre
 E("metal_thud", "b19", -14),
 E("paper_unfold", "b19", -24, off=0.2),
 E("safe_door", "b19@diagnostic", -10, off=0.55),
 E("safe_dial", "b19@diagnostic", -16, off=0.85),
 E("metal_thud", "b19@ديالك", -18, off=0.25, src=0.05),
 E("keys", "b19@بلا", -14),
 E("keys", "b19@الإذن", -16, src=0.1),
 E("highlighter", "b19@ديالو", -22),
 # 21 · le message dans le jugement
 E("phone_down", "b20", -18),
 E("paper_stack", "b20", -14, off=0.1),
 E("page_turn", "b20@بقى", -16),
 E("marker_circle", "b20@مكتوب", -22),
 E("paperclip", "b20@هكا", -24),
 # 22 · l'affiche
 E("papers_spread", "b20@end", -24, off=1.25, dur=2.0, fade=0.4),
 E("card_drop", "b20@end", -22, off=3.45),
 E("pen_write", "b20@end", -24, off=3.55, dur=1.0, fade=0.2),
]

SILENCE = ("b10@end", "b11")   # aucune musique : le message est parti (coupe nette, 60 ms), la musique revient avec l'été
SILENCE_FADES = (0.06, 0.4)
# image : le téléphone est au centre ; le décor (aimants, tableau) à gauche, la machine à café à droite
PAN = {"magnet": -0.35, "sticky_note": 0.35, "heel_tap": 0.1, "sofa_creak": -0.15, "mug_down": -0.4, "door": -0.45, "footsteps": -0.2,
       "keys": 0.4, "pin_cork": -0.2, "chair_creak": 0.2, "envelope": 0.15, "pen_roll": 0.3, "card_drop": -0.15}
SWEEP = {"page_turn": (0.6, -0.6), "papers_spread": (-0.5, 0.5)}
WIDE = {"room_calm", "doctors_room", "living_room", "summer_window", "courtroom", "vib_far"}
BOOST = (3.0, 1.0)   # bruits forts / gestes : un peu plus présents (retour AKTE 04 : « son plus fort »)
