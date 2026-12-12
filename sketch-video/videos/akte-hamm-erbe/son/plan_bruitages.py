"""AKTE 10 v4 (« الأرض للطبيب ») — plan de bruitages hybride (Instagram Reels + foley naturel).

Calé EXCLUSIVEMENT sur les 20 beats réels de `beats.js` / `timings.js` (voix verrouillée Audio12,
85,524 s : b1, b3, b4, b5, b6, b7a, b8, b7, b9, b11, b12, b13, b14, b15, b16, b17, b18, b19,
b20, b21 — aucun ancien repère b2, i1–i3 ou b10 ; aucun mot purement numérique pour rester
100 % compatible avec `engine/runtime.js:parseCue`).

Deux règles sacrées :
  1. Décès `b11` (15.01.2018) : musique en fondu achevé à `b11@end` (38,43 s), horloge stoppée
     net sur un dernier « tac. » à `b11@end+0.42` (38,85 s), puis SILENCE NUMÉRIQUE TOTAL
     (`−∞ dB` strict, `TOTAL_SILENCE`) de `b11@end+0.45` (38,88 s) à `b12-0.05` (41,15 s).
  2. Zéro vibreur de téléphone : `phone_pickup` en `b8@des` = combiné sec saisi sur bois uniquement.

Champs de `P` (MP3 de `out/son/`, normalisés à 0 dBFS de crête avant application du gain `g`) :
  - s               : nom du MP3 (sans `.mp3`)
  - at              : repère symbolique (`bN`, `bN@mot`, `bN@end±x`, ou `"0"`)
  - g               : gain en dB relatifs à 0 dBFS crête
  - off             : décalage additionnel en secondes (défaut 0.0)
  - dur             : durée maximale en secondes
  - until           : repère de fin (boucle par crossfade si le MP3 est plus court)
  - src             : offset de lecture dans le MP3 source (s)
  - fade            : fondu de sortie (s)
  - fin             : fondu d'entrée (s, défaut 0.006)
  - rate            : ratio vitesse/hauteur (>1 plus haut/sec, <1 plus grave/lourd)
  - pan             : panoramique puissance constante (−1 gauche … +1 droite)
  - sweep           : tuple `(pan_debut, pan_fin)`
  - wide            : True = élargissement stéréo Haas 23 ms
  - lpf             : fréquence de coupure passe-bas douce (Hz)
  - duck_after      : repère à partir duquel la traîne du son est atténuée (dB via `duck_db`)
  - duck_db         : atténuation de la traîne après `duck_after` (ex. −6.0 dB)

Champs de `SYNTH` (8 briques NumPy locales, 0 crédit) :
  - `sub_drop_pure` : sweep 85→28 Hz + harmoniques `tanh` 100–220 Hz (audible HP iPhone)
  - `tape_stop`     : géré directement sur le bus stéréo `music.mp3` via `TAPE_STOPS`
  - `pop_soft`      : bulle UI mate `290→760→480 Hz`
  - `glint_chime`   : triade cristalline éditoriale douce
  - `clock_tick`    : horloge murale bois mécanique (`tic` / `tac`)
  - `counter_click` : rafale de micro-clics ease-out sur compteurs
  - `stone_pop`     : borne cadastrale bois-pierre
  - `heartbeat_low` : double battement grave feutré `lub-dub` (interdit dans `b11` !)
"""


def E(s, at, g, off=0.0, **k):
    return dict(s=s, at=at, g=g, off=off, **k)


def S(kind, at, g, off=0.0, **k):
    return dict(kind=kind, at=at, g=g, off=off, **k)


# Fondu musique achevé à b11@end (38,43 s), silence musique strict jusqu'à b12-0.05 (41,15 s)
MUSIC_SILENCE = ("b11@end", "b12-0.05", 0.78, 0.08)  # (start_zero, end_zero, fade_out_s, fade_in_s)

# Silence TOTAL numérique (−∞ dB sur L et R : voix + musique + SFX + ambiances)
TOTAL_SILENCE = ("b11@end+0.45", "b12-0.05")  # 38,88 -> 41,15 s

# Tape-stop discret appliqué directement sur la piste stéréo music.mp3 : (debut, fin, vitesse_min, mute_apres_s)
TAPE_STOPS = [
    ("b12@ومفاجأة-0.36", "b12@ومفاجأة-0.04", 0.14, 0.08),  # micro-arrêt de bande juste avant « مفاجأة »
    ("b18@ماشي", "b18@نهائي+0.14", 0.10, 0.16),             # suspension nette sur « ماشي نهائي »
]

# Panoramiques & réglages par défaut (bornés à ±0,55 pour rester mono-compatibles sur iPhone)
PAN = {
    "fahhh_shock": 0.0,
    "boom_twist": 0.0,
    "record_scratch": -0.18,
    "shutter_snap": 0.0,
    "cash_snap": -0.22,
    "wax_seal": 0.28,
    "stamp_thud": 0.15,
    "gavel_slam": 0.0,
    "paper_crack": 0.30,
    "teacup_clink": 0.0,
    "door_knock": -0.42,
    "phone_pickup": 0.25,
    "ribbon_snip": 0.0,
}

WIDE = {"farm_breeze", "court_room", "paper_burst", "riser_tension"}

# ==============================================================================
# 1. BRUITAGES MP3 (`videos/akte-hamm-erbe/out/son/*.mp3`)
# ==============================================================================
P = [
    # --- b1 · Hook : 250.000 € / 2,3 ha (0.17 -> 5.39 s) ---
    E("zoom_whoosh", "0", -17.5, dur=0.62, sweep=(-0.45, 0.45), fade=0.08),
    E("map_unfold", "b1@أرض", -16.5, off=-0.10, dur=0.82, sweep=(-0.45, 0.45), fade=0.14),
    E("riser_short", "b1@ألف", -19.5, off=-1.48, dur=0.77, fade=0.03),  # coupe ~80 ms avant « 250 » (2.53 s)
    E("boom_twist", "b1@ألف", -14.5, off=-0.63, dur=0.92, pan=0.0, fade=0.24),
    E("cash_snap", "b1@أورو", -14.5, off=-0.02, pan=-0.22),

    # --- b3 · La ferme en NRW · 80 ans (5.66 -> 9.20 s) [swipe L->R] ---
    E("whip_swipe", "b3", -19.5, off=-0.08, sweep=(-0.50, 0.50)),
    E("farm_breeze", "b3", -35.0, until="b6", wide=True, fin=0.45, fade=0.65),
    E("footsteps_gravel", "b3@الفلاح", -18.5, dur=1.65, sweep=(-0.48, -0.15), fade=0.25),

    # --- b4 · Famille & refus du Heim (9.30 -> 13.50 s) [zoom C] ---
    E("zoom_whoosh", "b4", -20.5, off=-0.06, rate=1.10, dur=0.52, pan=0.0, fade=0.06),
    E("footsteps_gravel", "b4@عائلتو", -22.0, off=0.08, src=0.45, dur=0.95, sweep=(-0.20, -0.52), lpf=1900, fade=0.25),
    E("stamp_thud", "b4@ورافض", -16.5, rate=0.92, pan=0.28),

    # --- b5 · La dame depuis 1985 & héritière unique (13.60 -> 20.98 s) [whip R->L] ---
    E("whip_swipe", "b5", -21.0, off=-0.06, sweep=(0.48, -0.48)),
    E("page_flip", "b5", -21.0, off=-0.03, rate=0.88, sweep=(0.35, -0.10)),
    E("shutter_snap", "b5@سنة", -18.0, off=0.20, pan=0.25),  # pile sur « 1985 » (15.55 s)
    E("teacup_clink", "b5@كتعتاني", -15.5, pan=0.0),
    E("wax_seal", "b5@الوريثة", -17.0, pan=0.20),  # sceau doré héritière unique

    # --- b6 · 2015 : le nouveau Hausarzt (17.39 -> 21.33 s) [swipeR R->L] ---
    E("whip_swipe", "b6", -19.5, off=-0.06, sweep=(0.50, -0.50)),
    E("page_flip", "b6@وفـ2015", -18.5, rate=1.12, sweep=(0.35, -0.35)),
    E("footsteps_gravel", "b6@كيمشي", -19.5, off=-0.10, rate=1.18, dur=0.78, sweep=(0.45, 0.15), fade=0.15),

    # --- b7a · Décision legs ~250.000 € (21.58 -> 26.58 s) [whipUp C] ---
    E("zoom_whoosh", "b7a", -19.5, off=-0.07, rate=1.08, dur=0.56, pan=0.0, fade=0.06),
    E("map_unfold", "b7a@الأرض", -18.5, dur=0.80, sweep=(-0.40, 0.40), fade=0.15),
    E("boom_twist", "b7a@ساوية", -16.5, off=0.38, dur=0.78, pan=0.0, fade=0.24),  # pile sur « 250 » (25.41 s)
    E("cash_snap", "b7a@أورو", -15.5, off=-0.02, pan=-0.20),

    # --- b8 · Promesses : visites & téléphones (26.68 -> 29.88 s) [zoom C] — ZÉRO VIBREUR ! ---
    E("zoom_whoosh", "b8", -20.5, off=-0.06, rate=1.12, dur=0.52, pan=0.0, fade=0.06),
    E("door_knock", "b8@بزيارات", -14.5, dur=0.72, pan=-0.42, fade=0.08),
    E("phone_pickup", "b8@des", -14.5, dur=0.72, pan=0.25, fade=0.08),

    # --- b7 · Signature devant notaire & Vertrag (29.98 -> 33.77 s) ---
    E("whip_swipe", "b7", -20.5, off=-0.05, sweep=(0.48, -0.48)),
    E("page_flip", "b7", -18.5, rate=0.95, sweep=(-0.30, 0.30)),
    E("pen_sign", "b7@وبـVertrag", -15.5, dur=1.08, sweep=(-0.28, 0.12), fade=0.12),
    E("wax_seal", "b7@بوثيقة", -13.5, off=-0.05, pan=0.28),
    E("shutter_snap", "b7@بوثيقة", -18.5, off=0.22, pan=0.0),

    # --- b9 · Clause notariée au décès (33.87 -> 36.01 s) [zoom doux C] ---
    E("zoom_whoosh", "b9", -23.5, off=-0.06, rate=0.92, dur=0.48, pan=0.0, lpf=4200, fade=0.10),
    E("wax_seal", "b9@موثقة", -20.0, dur=0.55, pan=0.0, fade=0.10),

    # --- b11 · Décès 15.01.2018 (36.11 -> 38.43 s) [fade] : AUCUN whoosh/riser ; silence strict 38.88 -> 41.15 s ---
    E("page_flip", "b11", -26.0, rate=0.80, lpf=2600, dur=0.52, pan=0.0, fade=0.15),

    # --- b12 · TWIST #1 : faillite du médecin (41.20 -> 43.80 s) — reprise À SEC à 41.20 s ---
    E("whip_swipe", "b12", -19.0, sweep=(-0.52, 0.52)),
    E("map_unfold", "b12", -18.5, rate=1.18, dur=0.50, sweep=(-0.40, 0.40), fade=0.10),
    E("riser_short", "b12", -21.5, off=0.06, dur=0.86, fade=0.03),  # 41.26 -> 42.12 s (~80 ms avant « مفاجأة »)
    E("record_scratch", "b12@ومفاجأة", -19.0, off=-0.16, dur=0.26, pan=-0.18, fade=0.05),
    E("boom_twist", "b12@ومفاجأة", -17.0, dur=0.72, pan=0.0, fade=0.22),
    # fahhh_shock #1/2 (MAX 2× sur tout l'épisode) — assise boom + sub_drop_pure + paper_burst
    E("fahhh_shock", "b12@faillite", -14.0, wide=True, dur=1.05, fade=0.18, duck_after="b13+0.05", duck_db=-6.5),
    E("boom_twist", "b12@faillite", -17.0, dur=0.72, pan=0.0, fade=0.22, duck_after="b13+0.05", duck_db=-5.0),
    E("paper_burst", "b12@faillite", -18.0, off=0.03, wide=True, dur=0.82, fade=0.18, duck_after="b13+0.05", duck_db=-5.0),

    # --- b13 · Insolvenzverwalter réclame la parcelle (43.90 -> 50.27 s) ---
    E("page_flip", "b13", -20.5, off=0.02, rate=1.15, sweep=(0.35, -0.35)),
    E("footsteps_gravel", "b13@دخل", -18.0, rate=1.15, dur=1.12, sweep=(0.48, 0.05), fade=0.20),
    E("stamp_thud", "b13@بالأرض", -16.0, rate=0.90, pan=0.0),

    # --- b14 · Match Acte 1 : LG Bielefeld & OLG Hamm 2024 → rejet (50.52 -> 55.03 s) [whip L->R] ---
    E("whip_swipe", "b14", -19.5, off=-0.06, sweep=(-0.50, 0.50)),
    E("page_flip", "b14", -18.5, rate=1.08, sweep=(-0.30, 0.30)),
    E("court_room", "b14", -35.0, until="b18@end+0.12", wide=True, fin=0.35, fade=0.45),
    E("stamp_thud", "b14@رفضات", -14.5, pan=0.0),
    E("gavel_slam", "b14@محاكم", -12.5, rate=1.06, pan=-0.18),
    E("stamp_thud", "b14@ممنوع", -15.5, rate=1.04, pan=0.25),
    E("riser_tension", "b15", -19.5, off=-1.68, src=0.58, dur=1.60, wide=True, fade=0.03),  # cut 80 ms avant BGH

    # --- b15 · TWIST #2 : BGH Karlsruhe 2025 renverse les rôles (55.13 -> 58.70 s) [whipUp C] ---
    E("zoom_whoosh", "b15", -18.0, off=-0.05, dur=0.58, pan=0.0, fade=0.06),
    E("page_flip", "b15", -19.5, rate=1.18, sweep=(-0.35, 0.35)),
    E("shutter_snap", "b15@الـBGH", -16.5, pan=0.0),
    E("ribbon_snip", "b15@قلبات", -12.5, pan=0.0),
    # fahhh_shock #2/2 (dernier de l'épisode) — sur « الموازين: » (56.58 s), traîne duckée sous « هاد »
    E("fahhh_shock", "b15@الموازين", -14.0, wide=True, dur=0.96, fade=0.18, duck_after="b15@هاد", duck_db=-6.5),

    # --- b16 · Liberté testamentaire protégée par la Constitution (58.79 -> 63.11 s) [zoom C] ---
    E("zoom_whoosh", "b16", -20.0, off=-0.05, rate=1.06, dur=0.52, pan=0.0, fade=0.06),
    E("riser_tension", "b17@حكمات", -19.5, off=-1.68, src=0.60, dur=1.60, wide=True, fade=0.03),  # cut 80 ms avant verdict

    # --- b17 · Match Acte 3 : OLG Hamm 2026 (63.21 -> 67.68 s) [swipeR R->L] ---
    E("whip_swipe", "b17", -18.5, off=-0.06, sweep=(0.50, -0.50)),
    E("page_flip", "b17", -18.5, rate=0.94, sweep=(0.35, -0.35)),
    E("gavel_slam", "b17@حكمات", -12.0, rate=0.86, pan=0.20),
    E("boom_twist", "b17@حكمات", -14.0, dur=1.02, pan=0.0, fade=0.26),
    E("map_unfold", "b17@تسلم", -17.5, dur=0.72, sweep=(-0.45, 0.45), fade=0.14),
    E("cash_snap", "b17@الأرض", -16.5, pan=0.25),
    E("stamp_thud", "b17@لـInsolvenzverwalter", -18.5, off=0.15, rate=0.78, dur=0.35, pan=-0.35, fade=0.08),
    E("stamp_thud", "b17@لـInsolvenzverwalter", -18.0, off=0.35, rate=0.74, dur=0.35, pan=-0.35, fade=0.08),
    E("stamp_thud", "b17@لـInsolvenzverwalter", -17.5, off=0.55, rate=0.70, dur=0.35, pan=-0.35, fade=0.08),

    # --- b18 · Décision non définitive (67.77 -> 68.93 s) [zoom doux C] ---
    E("zoom_whoosh", "b18", -22.5, off=-0.05, rate=0.92, dur=0.46, pan=0.0, lpf=4500, fade=0.08),
    E("shutter_snap", "b18@نهائي", -15.5, pan=0.0),

    # --- b19 · Règle médecin 1 : aucun feu vert (69.03 -> 72.47 s) [whip L->R] ---
    E("whip_swipe", "b19", -18.5, off=-0.05, sweep=(-0.50, 0.50)),
    E("page_flip", "b19", -19.5, rate=1.05, sweep=(-0.30, 0.30)),
    E("stamp_thud", "b19@هدايا", -14.0, pan=0.30),

    # --- b20 · Règle médecin 2 : ≤ 100.000 € & Approbation (72.57 -> 78.68 s) [whipUp C] ---
    E("zoom_whoosh", "b20", -20.5, off=-0.06, dur=0.54, pan=0.0, fade=0.06),
    E("riser_short", "b20@لـ100", -19.5, off=-0.92, dur=0.84, fade=0.03),  # cut 80 ms avant « 100 » (75.46 s)
    E("cash_snap", "b20@أورو", -14.5, off=-0.02, pan=-0.25),
    E("paper_crack", "b20@الـApprobation", -13.0, off=-0.20, pan=0.30),
    E("boom_twist", "b20@الـApprobation", -15.0, dur=0.90, pan=0.0, fade=0.25),

    # --- b21 · Question finale [iris -> zoom_whoosh doux C] & affiche-résumé st.summary (78.93 -> ~89.4 s) ---
    E("zoom_whoosh", "b21", -21.0, off=-0.06, rate=0.95, dur=0.54, pan=0.0, lpf=5200, fade=0.10),
    E("map_unfold", "b21@end+0.25", -18.0, rate=0.88, dur=0.88, sweep=(-0.42, 0.42), fade=0.20),
    E("zoom_whoosh", "b21@end+0.28", -20.5, rate=0.82, dur=0.72, sweep=(0.35, -0.35), fade=0.18),
]

# ==============================================================================
# 2. SYNTHÈSES NUMPY HAUTE PRÉCISION (calées à la frame, 0 crédit ElevenLabs)
# ==============================================================================
SYNTH = [
    # --- b1 : compteur 250k, sub-drop, glint 2,3 ha, 4 bornes cadastrales ---
    S("counter_click", "b1@ألف", -20.0, off=-0.66, dur=0.88, count=7, pan=0.0),
    S("sub_drop_pure", "b1@ألف", -17.5, off=-0.63, dur=0.75, pan=0.0),
    S("glint_chime", "b1@تقريبا", -19.5, off=0.53, dur=0.55, pan=0.20),
    S("stone_pop", "b1@هكتار", -16.5, off=-0.25, count=4, step=0.09, sweep=(-0.35, 0.35)),

    # --- b3 : compteur 80 ans ---
    S("counter_click", "b3@عام", -22.0, off=-0.34, dur=0.35, count=4, pan=0.15),

    # --- b4 : pastille famille ---
    S("pop_soft", "b4@عائلتو", -19.5, pan=-0.35, pitch=0.95),

    # --- b5 : médaillon BEK, éclat héritière unique & lien mini ferme+parcelle ---
    S("pop_soft", "b5@وهاد", -18.5, pitch=1.08, pan=0.15),
    S("glint_chime", "b5@الوحيدة", -19.0, dur=0.52, pan=0.10),
    S("pop_soft", "b5@الأملاك", -18.5, pitch=1.18, pan=-0.15),

    # --- b6 : badge stéthoscope Hausarzt ---
    S("glint_chime", "b6@الـHausarzt", -20.5, dur=0.50, pan=0.28),

    # --- b7a : compteur 250k ---
    S("counter_click", "b7a@ساوية", -20.5, off=0.36, dur=0.64, count=6, pan=0.0),

    # --- b8 : pastille promesse ---
    S("pop_soft", "b8@واعدو", -19.5, pan=-0.25, pitch=1.02),

    # --- b9 : 1 seul double battement feutré, éteint net AVANT b11 (34.93 -> 35.71 s) ---
    S("heartbeat_low", "b9@وقتما", -18.0, pan=0.0),

    # --- b11 : horloge murale bois ralentissant puis COUPÉE NET à b11@end+0.42 (38.85 s) ---
    S("clock_tick", "b11", -19.0, off=0.07, tone="tic", pan=0.34),
    S("clock_tick", "b11", -19.5, off=0.57, tone="tac", pan=0.34),
    S("clock_tick", "b11", -19.0, off=1.07, tone="tic", pan=0.34),
    S("clock_tick", "b11", -19.5, off=1.57, tone="tac", pan=0.34),
    S("clock_tick", "b11", -18.5, off=2.11, tone="tic", pan=0.34),
    S("clock_tick", "b11@end+0.42", -17.5, tone="tac_final", dur=0.028, pan=0.34),  # fin ≤ 38.878 s < 38.88 s

    # --- b12 : assise sub-drop sous fahhh_shock #1 (faillite) ---
    S("sub_drop_pure", "b12@faillite", -17.5, dur=0.78, pan=0.0, duck_after="b13+0.05", duck_db=-5.0),

    # --- b13 : 3 silhouettes dettes / créanciers ---
    S("pop_soft", "b13@الديون", -19.5, off=0.00, pan=0.14, pitch=0.96),
    S("pop_soft", "b13@الديون", -19.5, off=0.10, pan=0.30, pitch=1.06),
    S("pop_soft", "b13@الديون", -19.5, off=0.20, pan=0.46, pitch=1.16),

    # --- b15 : assise sub-drop + glint sur retournement BGH ---
    S("sub_drop_pure", "b15@الموازين", -17.0, dur=0.72, pan=0.0, duck_after="b15@هاد", duck_db=-5.0),
    S("glint_chime", "b15@الموازين", -19.0, off=0.14, dur=0.55, pan=0.25),

    # --- b16 : éclat Constitution ---
    S("glint_chime", "b16@الدستور", -18.5, dur=0.55, pan=0.0),

    # --- b17 : sub-drop verdict Hamm 2026 + micro-ticks montant cédé ---
    S("sub_drop_pure", "b17@حكمات", -16.5, dur=0.85, pan=0.0),
    S("counter_click", "b17@الأرض", -21.5, off=0.04, dur=0.42, count=4, pan=0.30),

    # --- b19 : puce règle médecin ---
    S("pop_soft", "b19@الحق", -19.5, pan=-0.20, pitch=1.00),

    # --- b20 : compteur 100.000 €, sub-drop & éclat ---
    S("counter_click", "b20@لـ100", -19.5, dur=0.58, count=6, pan=-0.22),
    S("sub_drop_pure", "b20@لـ100", -17.5, dur=0.68, pan=0.0),
    S("glint_chime", "b20@أورو", -19.5, off=0.06, dur=0.50, pan=-0.18),

    # --- b21 : 3 métiers, CTA commentaire & 3 clins d'œil exacts de Yassine (scenes-4.js + story.js) ---
    S("glint_chime", "b21@ديالك+0.05", -19.5, dur=0.46, pan=-0.12),
    S("pop_soft", "b21@طبيب", -18.0, pan=-0.35, pitch=0.98),
    S("pop_soft", "b21@infirmier", -18.0, pan=0.00, pitch=1.09),
    S("pop_soft", "b21@soignant", -18.0, pan=0.35, pitch=1.20),
    S("glint_chime", "b21@تعليق-0.10", -17.0, dur=0.52, pan=0.25),
    S("pop_soft", "b21@تعليق", -18.0, pan=0.25, pitch=1.18),
    S("pop_soft", "b21@end+1.6", -16.5, pan=0.0, pitch=1.08),
    S("glint_chime", "b21@end+2.15", -16.0, dur=0.62, pan=-0.30),
]
