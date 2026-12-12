# Revue QA visuelle, continuité motion-design & technique — AKTE 10 v5 (`akte-hamm-erbe`)

- **Épisode :** AKTE 10 v5 — *« الأرض للطبيب »* (`100 %` vectoriel `rough.js`/SVG + photo originale intacte de Yassine, `0 %` IA / `0 %` Nano Banana, voix verrouillée Audio12, 20 beats narratifs `b1–b21` + Sc. 21 affiche finale `5×4`)
- **Durée mesurée (`SV.duration`) :** **`89,436 s`** (`85,336 s` fin `b21` + `hold 3,8 s` + `finish 0,3 s`, strictement dans `[89,0 ; 89,8 s]`)
- **Date :** 11.12.2026
- **Vérificateur :** `qa-v5` (auditeur lecteur indépendant, **0** fichier code `.js`/`.html`/`.css` modifié)
- **Verdict final :** **VALIDÉ — 0 défaut bloquant** (3 tours : audit complet Tour 1 → correctifs ciblés des 5 propriétaires `#191–#195` & `#197` → re-vérification automatisée & inspection visuelle intégrale Tour 2–3)

---

## 1. Résultats chiffrés finaux (Tour 3 — état final sur disque)

| Contrôle | Commande / périmètre | Résultat Tour 1 | Résultat final (Tour 3) | Statut |
| :--- | :--- | :--- | :--- | :---: |
| Erreurs JS / 404 | `node tools/errcheck.mjs videos/akte-hamm-erbe/index.html` + audit Playwright `requestfailed` | `SV.error=undefined`, 0 erreur / 0 404 | `SV.error=undefined`, **0** erreur JS/console, **0** ressource 404 (`reqFail: []`), **`SV.duration = 89,436 s`** | **OK** |
| Chevauchements SVG & double HUD | `node tools/overlapscan.mjs videos/akte-hamm-erbe/index.html 0 89.4 0.1` | 8 collisions en `b20` (`cash` `€` + `diploma` split) | **0 collision** sur tout `0 → 89,4 s` (pas `0,1 s`), **0 double `H.tag`** pendant les overlaps `inDur` | **OK** |
| Sous-titres karaoké & BiDi | `node tools/soustitres.mjs videos/akte-hamm-erbe` + inspection planches | `238/238` OK, 0 rétréci | **238/238 mots vérifiés**, **0** mot rétréci, **0** sortie de cadre, BiDi propre (`2,3`, `des téléphones،`, `15 janvier 2018…`, `l'infirmier،`, `l'aide-soignant…`) | **OK** |
| Mouvement image | `node tools/mouvement.mjs videos/akte-hamm-erbe --min 5` + fenêtres ciblées `b1`/`b11`/`b20` | 2 `FIGÉ` (`b1` `3,6 %`, `b7a` `2,8 %`) ; silence `b11` bougeait (`4,62 %`) | **20/20 beats animés (`5,1 %` à `27,5 %`) → `OK : tout bouge (≥ 5 %)`** ; `b1` actif dès `0–1,77 s` (**`15,4–16,1 %`**) ; `b20` sur `74,4–74,8 s` (**`24,56 %`**) ; **seul le silence figé gris `b11` (`38,90 → 41,10 s`) immobile (`0,00 %` scène / `0,01 %` barre `#prog`)** | **OK** |
| 0 % IA / 0 % Nano Banana & vérité factuelle | `rg` termes interdits sur `{index.html,story.js,anim-extra.js,decor-5.js,decor-6.js,scenes-1..4.js,cover.html}` + audit DOM `<image>` | 0 match, seuls 2 `<image>` = `assets/portrait.png` | **0 résultat `rg`** (`nb3`, `portrait_wink`, `portrait_half`, `decor-2.js`, `decor-3.js`, `laut Urteil`, `Rekonstruktion`, `Keine Rechtsberatung`, `800 €`, `LAG Hamm`) ; 0 PNG IA dans le DOM | **OK** |
| Intégrité `portrait.png` | Comparaison PIL pixel-pour-pixel vs photo originale `image.jpeg` | Exact RGB `960×960` | **Correspondance RGB exacte (`True`, `(960, 960, 3)`, `max_diff = 0`, `mean_diff = 0.0`)** — 0 retouche IA | **OK** |
| Palette PIL (rouge/rose & vert) | Scan HSV/RGB sur les 38 frames sans photo originale (`planche_01..04`) + couverture hors médaillon | `0` rouge/rose vif, max vert `0,81 %` | **`0` pixel rouge/rose** (`vivid_red = 0`, `blush: false` effectif partout), **vert sauge `#4A7C59` strictement limité à parcelle/ferme : max `0,86 %` vidéo (`≤ 5 %`)**, `2,75 %` couverture (`≤ 5 %`) | **OK** |
| Zones Instagram & continuité visuelle | Inspection visuelle des 4 planches normales + 4 `--ig` + 12 détails HD | 4 défauts visuels (`b6` stéthoscope, `b14` tampon `OLG Hamm ✓`, `b17` manche marteau, `b11` zoom) | **Tout le contenu clé dans `X ∈ [110, 900], Y ∈ [285, 1310]`**, **0 doublon `@dr.aguilo`** sur `b21`, `BEK` toujours **`casual`** (jamais `scrubs`), `PF1`/`AZU` uniquement en `b21`, `b11` sans hôpital/ECG, `27.12.2019` (`b12`), `نهائي؟ / غير مؤكد` pointillé (`b18`), 0 clé/frais (`b17`), `≤ 100.000 €` + `Approbation` (`b20`), grille **`5×4` complète 20/20 vignettes vectorielles nettes** (`FREEZE[i] < brStart`) | **OK** |
| Transitions & match-cuts (19/19 + dézoom) | Capture `80` frames (`4` instants par coupe sur `transitions/planche_01..05.png`) + inspection visuelle | 3 coupes imparfaites (`b5→b6` blanc, `b8→b7` saut `unroll`, `b16→b17` pop marteau) + 2 polish (`b4→b5`, `b7→b9`) | **19/19 transitions + dézoom `b21 → Sc. 21` validés frame-par-frame**, 0 saut, 0 objet dédoublé ou manquant, 0 double `H.tag`, origines `iris` / `zoomIn` / `splitOpen` alignées | **OK** |
| Couverture v5 | Inspection `out/AKTE10_couverture_v5.png` (`1080×1920`) & `out/AKTE10_couverture_v5_grid34.png` (`1080×1440`) | OK | **100 % vectoriel (`parcelleHero` + `marteauTampon`) + photo originale intacte** dans anneau jaune rough.js, BiDi `2,3` propre, 1 seule puce `@dr.aguilo`, cadrage grille `3:4` net et centré | **OK** |

### Détail `mouvement.mjs --min 5` (état final Tour 3)

- `b1` (`0,2 s`) : **`15,5 % / 21,3 %`** *(fenêtres précoces `0,00→0,40 = 16,10 %`, `0,40→0,80 = 15,95 %`, `0,80→1,20 = 15,42 %`, `1,20→1,60 = 15,69 %`)*
- `b3` (`5,7 s`) : `9,1 % / 6,3 %` · `b4` (`9,3 s`) : `6,7 % / 7,9 %` · `b5` (`13,6 s`) : `5,6 % / 6,4 %` · `b6` (`17,4 s`) : `6,3 % / 5,5 %`
- `b7a` (`21,6 s`) : **`10,0 % / 17,9 %`** · `b8` (`26,7 s`) : `5,1 % / 8,7 %` · `b7` (`30,0 s`) : `9,4 % / 6,4 %` · `b9` (`33,9 s`) : `6,3 % / 6,7 %`
- `b11` (`36,1 s`) : **`5,8 % / 6,2 %`** *(avant `tac_final` `38,853 s`, puis silence gris figé **`38,90 → 41,10 s = 0,00 %`** scène / `0,01 %` `#prog`)*
- `b12` (`41,2 s`) : `20,6 % / 9,1 %` · `b13` (`43,9 s`) : `7,4 % / 7,9 %` · `b14` (`50,5 s`) : `10,4 % / 8,5 %` · `b15` (`55,1 s`) : `9,9 % / 9,1 %`
- `b16` (`58,8 s`) : `24,4 % / 23,8 %` · `b17` (`63,2 s`) : `8,0 % / 6,2 %` · `b18` (`67,8 s`) : `12,4 % / 9,0 %` · `b19` (`69,0 s`) : `25,3 % / 26,8 %`
- `b20` (`72,6 s`) : **`24,6 % / 27,5 %`** *(fenêtre `74,40 → 74,80 s = 24,56 %`)* · `b21` (`78,9 s`) : `7,0 % / 6,2 %`

---

## 2. Défauts détectés et corrigés entre Tour 1 et Tour 3

1. **`@hero-b` (`decor-6.js` · `#193`)** — *[Bloquant `overlapscan.mjs`]*
   - 8 collisions en `b20` (`74.70 € <-> €`, `75.75 € <-> ≤ 100.000 €`, `78.90 URKUNDE / Approbation / als Arzt / Ärztin` en double sous `split > 0.01`) : les `€` des billets et `§` du sceau sont tracés en `<path>` vectoriel pur, la pastille `≤ 100.000 €` est placée en `y = 134`, l'interligne du diplôme est aéré (`-hh+94 / 150 / 208`) et le mode `split > 0.01` scinde proprement les textes entre moitiés gauche/droite (`half: "L" | "R"`) → **0 collision**.
2. **`@ep1-v5` (`scenes-1.js` · `#192`)** — *[Bloquant `mouvement.mjs`]*
   - `b1` mesuré `FIGÉ` à `3,6 %` en fenêtre 1 (`1,74→2,14 s`) et `0,41–2,64 %` sur `0,00→1,60 s` : poussée caméra `0,89 → 1,01` dès `t = 0`, rayons `m.rays` (`op: 0.23, speed: 16`), poussières `m.dust` (`16, speed: 26`), halo jaune respirant et tracé cadastral accéléré → **`15,5 % / 21,3 %`** (`≥ 15,4 %` dès `0,00 s`).
3. **`@ep2-v5` (`scenes-2.js` · `#195`, `#197`)** — *[Bloquant `mouvement.mjs` + visuel + continuité + `overlapscan.mjs`]*
   - `b7a` `FIGÉ` (`2,8 %`) : dérive caméra linéaire `0,89 → 0,945` + `m.rays` + `m.dust` + halo pulsant lancés dès `21,58 s` → **`10,0 % / 17,9 %`**.
   - `b6` stéthoscope trop haut sur le menton/barbe de `MED` : descendu en **`(620, 982)`** à **`scale: 0.78`** (propagé aux bridges `b5→b6` et `b6→b7a`), visage et barbe 100 % dégagés.
   - `b5→b6` écran quasi blanc à `17,42 s` : `cupOp` maintenu jusqu'à `p = 0,68`, courbe d'encre vapeur→tubulure continue, tracé `stethoscopeHero` dès `p = 0,28`.
   - `b8→b7` saut de taille `30,20 → 30,27 s` : fondu croisé sur `D.contratPlume({ unroll: 1 })` et démarrage `b7` à `unroll: 1` (0 saut).
   - `b4→b5` & `b7→b9` : montée douce de la tasse seule (`windowP: 0`) sur `13,66→13,84 s` (0 pop) ; fondu de la vraie feuille signée sur `33,75→33,87 s` avec `seal = 0` dès `br7Start` (`#197`) supprimant le dernier `overlapscan` (`33.80 § <-> §`) → **0 collision**.
4. **`@ep3-v5` (`scenes-3.js` · `#191`)** — *[Bloquant silence `b11` + visuel tampon `b14`]*
   - `b11` silence figé `38,88→41,15 s` bougeait de `4,62 %` à cause de `V.breathe` : `sc11` passée en `view: false` avec caméra terminant net à `tStop = 38,853 s` → **`0,00 %`** sur tout le silence (`worldToScreen` conservé pixel-exact).
   - `b14` tampon `OLG Hamm ✓` (`w: 246`) avait le `✓` sur le dernier `m` : élargi à `w: 292` et recadré en `x = 740` (scène + bridge `b14→b15`, `maxX = 883 < 900` IG) → texte 100 % net et aéré.
5. **`@ep4-v5` (`scenes-4.js` · `#194`)** — *[Bloquant continuité `b16→b17` + visuel marteau `b17`]*
   - `b16→b17` pop sec du marteau à `63,45 s` : fondu croisé sur `p ∈ [0,58, 1,0]` vers le socle exact `D.marteauTampon` + levée douce du marteau sur `63,35→63,65 s`.
   - `b17` manche du marteau traversant les lunettes d'`INS` à `-44°` (`64,32 / 64,86 s`) : `GAVEL_SCALE` réduit `0,80 → 0,68`, `JOLG`/pupitre remontés `Y 890 → 872`, `INS` décalé en `x = 788` (`< 895` IG) → visage d'`INS` totalement dégagé.
   - Retrait du `st.flash(X.SUM_AT, ...)` redondant (`story.js` L1154 le porte déjà).

---

## 3. Contrôle frame-par-frame des 19 transitions + dézoom `b21 → Sc. 21` (20/20 OK)

| # | Coupe | Fenêtre (`s`) | Mécanisme vérifié (`transitions/planche_01..05.png`) | Statut |
| :-: | :--- | :---: | :--- | :---: |
| 1 | `b1 → b3` | `5.52 → 5.90` | Morph polygone `parcelleHero (fold 0→1)` → pignon exact `fermeEpuree (540, 760)` (`planche_01` R1) | **OK** |
| 2 | `b3 → b4` | `9.10 → 9.56` | Zoom caméra continu sur tête `PAT1` `(500, 759)` + `zoomIn [540, 940]` (`planche_01` R2) | **OK** |
| 3 | `b4 → b5` | `13.46 → 13.84` | Croix noire `✗` glisse et pivote `45° → +` + cadre fenêtre + montée douce tasse (`planche_01` R3) | **OK** |
| 4 | `b5 → b6` | `17.25 → 17.65` | Volute vapeur centrale épaissie en courbe encre continue → stéthoscope `(620, 982)` (`planche_01` R4) | **OK** |
| 5 | `b6 → b7a` | `21.46 → 21.92` | Pavillon rond `(620, 982)` s'élargit → loupe `r=265` `(540, 840)` synchro `iris` (`planche_02` R1) | **OK** |
| 6 | `b7a → b8` | `26.56 → 26.98` | Flèche-arc jaune se redresse en rail vertical `X=540` + `splitOpen` (`planche_02` R2) | **OK** |
| 7 | `b8 → b7` | `29.84 → 30.22` | Cordon noir trace le cadre `520×680` + fondu croisé exact sur `contratPlume (unroll: 1)` (`planche_02` R3) | **OK** |
| 8 | `b7 → b9` | `33.75 → 34.13` | Sceau cire jaune (sans doublon `§`) se pince en 2 cônes sablier `(715, 860)` (`planche_02` R4) | **OK** |
| 9 | `b9 → b11` | `35.99 → 36.45` | Sablier centré `(540, 820)`, dernier grain → pivot d'horloge `r=250` solennel (`planche_03` R1) | **OK** |
| 10 | `b11 → b12` | `41.20 → 41.36` | **Rupture sèche volontaire** : horloge grise figée éclate sous micro-flash jaune `#F8CE4E` (`planche_03` R2) | **OK** |
| 11 | `b12 → b13` | `43.80 → 44.14` | Mallette referme son rabat, réduit `0.88 → 0.42` et glisse dans la main d'`INS` `(265, 1065)` (`planche_03` R3) | **OK** |
| 12 | `b13 → b14` | `50.30 → 50.77` | Zoom caméra sur tête exacte `BEK (715, 817)` + `zoomIn [540, 940]` (`planche_03` R4) | **OK** |
| 13 | `b14 → b15` | `55.01 → 55.45` | 2 tampons reliés en fléau + axe vertical `X=540` + `splitOpen` balance BGH (`planche_04` R1) | **OK** |
| 14 | `b15 → b16` | `58.65 → 59.05` | Colonne balance `(540, 880)` → reliure `livreGrundgesetz` ouvert en éventail (`planche_04` R2) | **OK** |
| 15 | `b16 → b17` | `63.07 → 63.45` | Livre replié (`foldBlock`) fondu croisé exact → socle bois `(540, 872)` + levée douce marteau (`planche_04` R3) | **OK** |
| 16 | `b17 → b18` | `67.59 → 67.99` | Zoom caméra sec sur tête `BEK (275, 815)` + `zoomIn [540, 940]` (`planche_04` R4) | **OK** |
| 17 | `b18 → b19` | `68.94 → 69.26` | `?` pointillé soudé en anse métallique + corps jaune `cadenasSanctions` `(540, 880)` (`planche_05` R1) | **OK** |
| 18 | `b19 → b20` | `72.45 → 72.89` | Fente de serrure `(540, 912)` étirée en rail vertical `X=540` + `splitOpen` NRW (`planche_05` R2) | **OK** |
| 19 | `b20 → b21` | `78.79 → 79.29` | 2 moitiés fissurées `Approbation` s'écartent pendant l'`iris` jaune sur photo originale `(540, 665)` (`planche_05` R3) | **OK** |
| 20 | `b21 → Sc. 21` | `85.56 → 87.60` | `st.flash` + dézoom continu `st.summary` depuis vignette #20 vers affiche `5×4` complète (`planche_05` R4) | **OK** |

---

## 4. Planches QA v5 générées (pour inspection finale du coordinateur)

- **Planches complètes (41 frames, 2 par beat `b1–b21` + affiche `89,14 s`) :**
  - `videos/akte-hamm-erbe/out/v5-qa/planche/planche_01.png`
  - `videos/akte-hamm-erbe/out/v5-qa/planche/planche_02.png`
  - `videos/akte-hamm-erbe/out/v5-qa/planche/planche_03.png`
  - `videos/akte-hamm-erbe/out/v5-qa/planche/planche_04.png`
- **Planches avec zones de sécurité Instagram Reels (`--ig`) :**
  - `videos/akte-hamm-erbe/out/v5-qa/planche-ig/planche_01_ig.png`
  - `videos/akte-hamm-erbe/out/v5-qa/planche-ig/planche_02_ig.png`
  - `videos/akte-hamm-erbe/out/v5-qa/planche-ig/planche_03_ig.png`
  - `videos/akte-hamm-erbe/out/v5-qa/planche-ig/planche_04_ig.png`
- **Planches transitions & match-cuts (80 frames, 4 instants × 19 transitions + dézoom `b21 → Sc. 21`) :**
  - `videos/akte-hamm-erbe/out/v5-qa/transitions/planche_01.png` (`b1→b3`, `b3→b4`, `b4→b5`, `b5→b6`)
  - `videos/akte-hamm-erbe/out/v5-qa/transitions/planche_02.png` (`b6→b7a`, `b7a→b8`, `b8→b7`, `b7→b9`)
  - `videos/akte-hamm-erbe/out/v5-qa/transitions/planche_03.png` (`b9→b11`, `b11→b12`, `b12→b13`, `b13→b14`)
  - `videos/akte-hamm-erbe/out/v5-qa/transitions/planche_04.png` (`b14→b15`, `b15→b16`, `b16→b17`, `b17→b18`)
  - `videos/akte-hamm-erbe/out/v5-qa/transitions/planche_05.png` (`b18→b19`, `b19→b20`, `b20→b21`, `b21→Sc.21`)
- **Planche détails HD (12 frames `540 px` : `b1` bornes, `b6` stéthoscope, `b11` silence figé `38.80/39.80/41.10`, `b12` burst, `b14` tampons, `b17` marteau `-44°`, `b20` fissure, `5×4` final) :**
  - `videos/akte-hamm-erbe/out/v5-qa/details/planche_01.png`
- **Couverture v5 (validée) :**
  - `videos/akte-hamm-erbe/out/AKTE10_couverture_v5.png`
  - `videos/akte-hamm-erbe/out/AKTE10_couverture_v5_grid34.png`
