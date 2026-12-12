# AKTE 10 — « الأرض للطبيب » — STORYBOARD (v3 · histoire unique)

**Histoire unique :** *Hausarzt* (médecin de famille) & parcelle agricole de **2,3 ha** (**~250.000 €** estimés) — `BGH, 02.07.2025 – IV ZR 93/24` + `OLG Hamm, 03.02.2026 – 10 U 14/24` + `LG Bielefeld, 18.01.2024 – 19 O 124/22`. **Zéro affaire miroir.**
**Constantes `story.js` :** `AKTE_NO = "10"`, `AKTE_NEXT = "11"`, `TITRE = "الأرض للطبيب"`, question écrite de l'affiche (JAMAIS dite à l'oral) : `["واش متافق مع هاد الحكم؟", "كتب ليا رأيك فالكومنتير"]`.
**Minutage :** `beats.js` (23 beats : `b1–b2`, `i1–i3`, `b3–b20` · **168 mots parlés hors intro** dans `beats.js`, balise `[FR]` éditoriale gardée uniquement dans `scenario.md` · 27 mots intro · 195 mots au total) + `preview.json` (`extra: { "b11": 3.5 }`) + `timings.js` **PROVISOIRE** (**`72,53 s`** à ×1,3 · **`78,13 s`** affiche `5,6 s` comprise · projection **`~83,9 s`** à ×1,2).

---

## 1. Conventions techniques, visuelles & vérité

### 1.1 Cadrage moteur & zones Instagram (`1080 × 1920`)
- **Cadrage global `story.js` :** `view: { s: 1.06, oy: -20, breathe: 0.04 }` (sauf Sc. 22 affiche : `view: false`).
- **Caméra de base `BASE` :** `{ s: 1.0, cx: 540, cy: 910 }`. Zooms ciblés plafonnés à `cam.s ≤ 1.22` (aucun élément clé poussé dans le logo ni dans la colonne boutons).
- **Zones sûres obligatoires :**
  - **Décor complet** (murs, plinthe, ciel, sol, boiseries, table — *jamais un fond blanc vide !*) : monde `x 110 → 960`, `y 300 → 1365`.
  - **Contenu clé haut** (têtes, cartes, façades, repères) : monde `x 140 → 930`, `y 470 → 940` (écran `X 90–990`, `Y 250–970`).
  - **Contenu clé bas** (corps, mains, accessoires, piles de dossiers) : monde **`x 140 → 855`** (`≤ 820` lors d'un zoom/kick), `y 940 → 1320` → laisse **strictement VIDE** la colonne boutons **`X > 915, Y 980–1650`**.
  - **Bande sous-titres karaoké & ruby :** `captionBottom: 320` (étiquette bas `Y 1600`, haut normal `Y 1490`, scotch avec ruby `<rt>` jusqu'à `Y 1431`). Tout contenu visuel utile reste **au-dessus de `Y = 1410`** (seule exception : le titre arabe calme pendant le *silence* de la Scène 12 muette, à `Y = 1445`, quand aucun sous-titre n'est affiché).
  - **Bande repère HUD unique (`c.hud`) :** centrée en **`(540, 390)`** (`Y ≈ 340–465`), zone de décor dégagée dessous ; chaque repère reste visible **`≥ 1,05 s`** (`> 0,70 s` requis).
  - **Logo `@dr.aguilo` :** `right: 100px; top: 222px`, **MASQUÉ pendant l'intro (`i1–i3`, Sc. 3)**.
  - **Pseudo / légende Instagram (`Y > 1630`)** et **barre d'état (`Y < 250`) :** strictement vides.

### 1.2 Palette stricte (**ZÉRO ROUGE**)
- **Papier à points :** `#F7F7F1` (`SketchUI.dots(c)` + lavis/hachures d'ambiance par lieu — jamais un fond vide).
- **Encre :** `#1C1A1C` · **Blanc cartes :** `#FFFFFF` · **Hachures grises :** `#6E6B6E`, `#B5B2B5`, `MAT.light`, `MAT.grey`, `MAT.mid`, `MAT.wood`, `MAT.dark` · **Ombre portée :** `#D2D2CB`.
- **Jaune surligneur :** `#F8CE4E` (`MAT.yellow`) — montant `~250.000 €`, bornes `Grenzsteine`, sceaux et rubans notariés, halo de nuit, épingles carte, plateau parlementaire, `100.000 €`, **et le cœur `j'aime` de l'intro (`i3`)**.
- **Vert sauge signature (`#4A7C59`, `≤ 5 %` de la surface de l'image) :** **UNIQUEMENT** sur la parcelle agricole de 2,3 ha et la végétation/bordure de la ferme (`parcelle.png`, `cadastre_map.png`, `farmhouse.png` ; jamais sur les vêtements, murs ou salles d'audience).
- **ZÉRO ROUGE dans tout l'épisode :** ni `m.alarm`, ni tampon rouge, ni croix rouge, ni cœur rouge. Tous les tampons/barres de refus ou d'interdiction sont à l'**encre noire `#1C1A1C`**.

### 1.3 Écran épuré (règle auteur 10.12.2026)
- **1 seul repère court et choc actif à la fois par scène** (plus le sous-titre karaoké 1 ligne géré par `runtime.js`), ex. : `~250.000 €`, `2,3 ha`, `BGH`, `NRW · 1937`, `Heim`, `~1985`, `2015`, `22.01.2016`, `10`, `Vermächtnis`, `3,3 ha`, `Alleinerbin`, `15.01.2018`, `Insolvenz`, `Insolvenzverwalter`, `LG Bielefeld`, `OLG Hamm`, `Testierfreiheit`, `نهائي؟`, `§ 32 BO-Ä`, `≤ 100.000 €`, `Approbation`.
- **STRICTEMENT INTERDIT À L'ÉCRAN :** `laut Urteil`, `حسب الحكم`, `Rekonstruktion`, `مشهد تمثيلي`, `Rn.`, `Stand MM/YYYY`, `Keine Rechtsberatung`, `NICHT NICHTIG`, longues citations allemandes verbatim, numéros de dossier `Az.` ou articles secondaires illisibles (`§ 134`, `§ 138`, `§ 2171`, `§ 522 ZPO`, `§ 128 SGB V`, `§§ 299a/b StGB`). Toutes ces références figurent **uniquement** dans `instagram.md`.

### 1.4 Règles de mise en scène, mouvement & vérité
- **Personnages GRANDS et très animés :** plans moyens (`s: 0.96–1.10`) et gros plans buste (`s: 1.12–1.28`), jamais des figurines minuscules figées. Respiration continue (`lift`), clignements périodiques (`blink`), regard dirigé (`look2`), bras asymétriques à distance naturelle (`≈ 90–150 px` à `s=1`, mains en moufle, jamais croisés en X ni nouilles), `talk` **uniquement** sur un personnage qui parle. `≥ 5 %` de pixels en mouvement par tranche de `0,4 s` dans chaque scène hors gel final de la Scène 12 (`tools/mouvement.mjs`).
- **Transitions temporelles (`1985 → 2026`) :** onglets/folios d'acte notarié glissants en coin haut-gauche (`X = 165, Y = 305`, micro-repère discret `X.aides.folioFlip(c, at, an1, an2)`) avec 2 feuillets qui voltigent — **pas** de calendrier mural à feuillets arrachés (objet réservé à AKTE 06).
- **Transparence & statut non définitif (Sc. 19) :** **4 bornes foncières (`Grenzsteine`) en pointillés ouverts** qui respirent sans se refermer + main suspendue d'`INS` sans toucher le terrain — **pas** du motif interdit feuille + loupe + tampon vide + `?`, **pas** de remise de clés, **jamais** de mention définitif / *rechtskräftig*.
- **Décès sobre sans hôpital (Sc. 12) :** aucune chambre d'hôpital, aucun moniteur ECG, aucune perfusion, aucun bip. Dessin dédié `D.lyingFarmer` (profil paisible tourné vers le plafond sous la couette — **jamais** une tête Persona pivotée).
- **Anonymisation & villes :** aucun nom, initiale ni commune de la ferme. Carte d'Allemagne au trait (Berlin en repère + contour NRW) en Sc. 15, 16 et 18 avec épingles jaunes étiquetées **tribunaux** (`Bielefeld`, `Hamm`, `Karlsruhe` uniquement).
- **Pièges `serie/glossaire.js` neutralisés :** toujours `LG Bielefeld` = `المحكمة الابتدائية` (jamais `Landgericht` nu traduit en appel) ; sur `BEK`, toujours tenue civile `casual`, jamais `scrubs`, blouse, `Pflegekraft`, `Pflegerin` ni `Haushälterin`.
- **Repères `bN@mot` :** orthographe **strictement identique** à `beats.js`, **zéro repère purement numérique** (toujours un mot alphabétique ou `end`).

---

## 2. Distribution `CAST` (`story.js` — 10 silhouettes, 0 collision AKTE 02–09)

| const | rôle | look | hair | hairTone | beard | glasses | outfit | seed | scènes |
|---|---|---|---|---|---|---|---|---|---|
| `MED` | Le médecin généraliste (*Hausarzt*, ressort Westfalen-Lippe) | `man` | `shortcurly` | `grey` | `short` | `true` | `coat` | `1001` | 1, 2, 7, 8, 9, 10, 13, 14, 16 (vign.) |
| `PAT1` | L'agriculteur retraité né en 1937 (*Erblasser*, sobre et digne, zéro caricature) | `oldman` | `crown` | `blond` | `none` | `false` | `sweater` | `1002` | 1, 4, 5, 6, 7, 8, 12 (`D.lyingFarmer`), 16 (vign.) |
| `BEK` | Dame de longue date (~1985), *« pflegte den Erblasser »* (née 1952) — **TOUJOURS `casual` civil, JAMAIS `scrubs` !** | `oldwoman` | `longwave` | `brown` | — | `true` | **`casual`** | `1003` | 6, 8, 11, 12, 18, 19 |
| `FIL` | Sa fille (née 1980, cosignataire du 22.01.2016) | `woman` | `shortcurly` | `blond` | — | `false` | `sweater` | `1004` | 8, 11 |
| `NOT` | Le notaire (acte du 22.01.2016 au cabinet) | `oldman` | `short` | `brown` | `moustache` | `true` | `suit` | `1006` | 8 |
| `INS` | L'*Insolvenzverwalter* (administrateur de faillite, demandeur) | `man` | `bald` | `blond` | `none` | `true` | `suit` | `1005` | 14, 15, 18, 19 |
| `JLGB` | Le juge de 1re instance (`LG Bielefeld`) | `man` | `crown` | `grey` | `short` | `false` | `robe` | `1012` | 15 |
| `JOLG` | La juge de la cour d'appel (`OLG Hamm`) | `oldwoman` | `bun` | `brown` | — | `false` | `robe` | `1008` | 15, 18 |
| `JBGH` | La juge de la Cour fédérale (`BGH Karlsruhe`) | `woman` | `short` | `blond` | — | `true` | `robe` | `1007` | 2, 16, 17 |
| `MEDG` | Médecin générique féminine (**règle finale uniquement**, évite d'imputer une sanction à `MED`) | `woman` | `short` | `grey` | — | `false` | `coat` | `1014` | 20, 21 |

*(Note `persona.js` : aucun `badge: "Dr"` ; `coat` inclut le stéthoscope pour `MED` et `MEDG` ; `casual` garde `BEK` en tenue civile simple.)*

---

## 3. Inventaire & placement des 15 props Nano Banana 3 RGBA (`assets/nb3/`)

Tous en PNG **RGBA transparent natif**, **zéro texte**, **zéro rouge**, intégrés via `X.aides.nb3(c, name, x, y, w, parent)` (`preserveAspectRatio="xMidYMid meet"`). **Les 15 fichiers sont tous utilisés** dans un rôle fidèle aux faits :

| # | fichier `assets/nb3/` | vert `#4A7C59` ? | scènes | rôle & règle de vérité |
|---|---|---|---|---|
| 1 | `parcelle.png` | oui (≤ 5 %) | Sc. 1, 10, 14, 18, 19 | La parcelle agricole de 2,3 ha (~250.000 € estimés) |
| 2 | `cadastre_map.png` | oui (≤ 5 %) | Sc. 1, 3, 10, 11, 14, 19 | Plan cadastral (`Flurkarte`) de la division 2,3 ha / ~3,3 ha |
| 3 | `farmhouse.png` | oui (≤ 5 %) | Sc. 4, 5, 12 | Ferme traditionnelle allemande (*Fachwerkhof*, NRW) |
| 4 | `teacup_tray.png` | non | Sc. 6 | Thé chaud servi par `BEK` (~1985, chaleur quotidienne) |
| 5 | `stethoscope_badge.png` | non | Sc. 7, 20 | Nouveau `Hausarzt` (2015) puis règle déontologique `§ 32 BO-Ä` |
| 6 | `deed_scroll.png` | non | Sc. 2, 8, 11 | Acte notarié scellé (`Erbvertrag` 22.01.2016 ; testament 11.03.2016) |
| 7 | `contract.png` | non | Sc. 8, 9, 20 | Feuillets d'engagements (10 services) puis acte barré `§ 32 BO-Ä` |
| 8 | `phone_night.png` | non | Sc. 9 | Joignabilité soir/nuit/week-end (**halo visuel silencieux, zéro vibreur audio**) |
| 9 | `briefcase_debt.png` | non | Sc. 13, 14 | Mallette ouverte/factures de la faillite du médecin (`27.12.2019`) |
| 10 | `stamp.png` | non | Sc. 2, 15, 20 | Tampon encreur **noir** `#1C1A1C` (zéro rouge !) |
| 11 | `gavel_block.png` | non | Sc. 15, 18 | Marteau judiciaire (`LG Bielefeld` / `OLG Hamm`) |
| 12 | `bgh_facade.png` | non | Sc. 16 | Façade néoclassique du `BGH Karlsruhe` (`02.07.2025`) |
| 13 | `scales_justice.png` | non | Sc. 17 | Balance de la justice secondaire (Parlement vs règlement ordinal) |
| 14 | `cash.png` | non | **Sc. 21 uniquement** | **UNIQUEMENT** l'amende ordinale potentielle `≤ 100.000 €` NRW (**JAMAIS** remis par un patient !) |
| 15 | `diploma.png` | non | Sc. 21 | Diplôme / risque de retrait d'`Approbation` |

---

## 4. Aides partagées recommandées (`X.aides` dans `story.js`) & décors (`decor*.js`)

- **`X.aides.nb3(c, file, x, y, w, parent)` :** image SVG RGBA centrée sur `(x, y)` avec ancrage propre pour `pop`, `slide`, `slam`, `sway`, `rotateTo`.
- **`X.aides.folioFlip(c, at, anFrom, anTo)` :** coin d'onglet notarié discret en haut-gauche (`c.hud`, `X = 165, Y = 305`, `130 × 44 px`) qui pivote avec 2 petits feuillets blancs au trait qui s'envolent sur `0,45 s` (rythme musical `1985 → 2015 → 2016 → 2018 → 2019 → 2021 → 2024 → 2025 → 2026`).
- **`X.aides.hudTag(c, main, sub, at, hideAt, opts)` :** le **repère écran unique** (`c.hud`, centré `(540, 390)`), `kit.chip` jaune `#F8CE4E` ou gris clair hachuré, arabe détaché ≥ 26 px sur bande papier opaque (`paint-order: stroke`). Jamais deux `hudTag` simultanés.
- **`X.aides.bornes4(c, pts, at, step, openDashed)` :** 4 bornes cadastrales jaunes `#F8CE4E` qui tombent en cascade `1-2-3-4` (`step = 0,09 s`) avec anneau de poussière à l'impact, reliées soit par un trait continu, soit en pointillés ouverts pulsants (Sc. 19).
- **`X.aides.stepDust(c, x, y, at)` :** 3 micro-nuages d'encre au sol sous chaque foulée de `Pose.walk`.
- **`X.aides.glint(c, x, y, w, h, at)` :** reflet diagonal blanc-jaune rapide traversant un chiffre ou médaillon.
- **`X.aides.miniCarte(c, pins, arcFromTo, at)` :** carte compacte d'Allemagne au trait (`Berlin` en point discret + contour NRW grisé) en haut-gauche (`X = 215, Y = 545`, `w = 210 px`), épingles jaunes + `m.ripple` sur les tribunaux nommés (`Bielefeld`, `Hamm`, `Karlsruhe`).
- **Décors sur mesure (`decor.js`, `decor-2.js`, `decor-3.js`) :** `D.tableArchives` (table d'arpenteur en bois 3/4 + règle + compas + lampe architecte), `D.courFerme` (ciel hachuré, collines pâles, clôture bois, chemin de gravier, poteau, nuages), `D.cuisineFerme` (lambris bois, fenêtre à carreaux à rideaux souples, table rustique, horloge lointaine, étagère faïence), `D.cabinetMedical` (mur plinthe, armoire vitrée, table d'examen fond, plafonnier suspendu, tableau optique stylisé *sans lettres lisibles*, bureau au premier plan), `D.chambreFerme` (`bedBack`, **`D.lyingFarmer`** profil dédié allongé paisible sous couette en laine — *zéro tête Persona pivotée*, `bedFront`, fenêtre crépuscule, table de chevet, **horloge murale ronde à balancier + aiguille pilotés par `t`**), `D.couloirSombre` (perspective hachurée dramatique, cadre de porte, ombres portées), `D.escalierInstances` (marches latérales de tribunal, boiseries verticales, colonnes fines, faisceau oblique de lumière), `D.hemicycle` (gradins et pupitre stylisés en courbes au trait, faisceau vertical), `D.murRegle` (boiserie de conseil médical + ruban jaune diagonal discret).

---

## 5. Découpage scène par scène (4 parties · 22 scènes)

### PARTIE 1 — `scenes-1.js` (`0,00 → 20,84 s` · 5 scènes)

#### Scène 1 — Accroche 1 : Le terrain de `~250.000 €` (`b1` · `0,00 → 3,15 s`)
- **Voix (`b1`) :** `أرض بـ250 ألف أورو تقريبا، 2,3 هكتار، خلاها مريض لطبيبو.`
- **Transition d'entrée :** ouverture directe animée dès `t = 0,00 s` (image forte dès la 1re frame, zéro écran vide).
- **Repère écran unique (`c.hud`) :**
  - `0,05 → 1,76 s` (**1,71 s**) : **`~250.000 €`** (jaune `#F8CE4E`, gros corps `64 px`, `slam` léger à `0,05 s` — **prix visible < 1,5 s !**).
  - `b1@هكتار` (1,76) → `3,16 s` (**1,40 s**) : remplace proprement par **`2,3 ha`** (`أرض فلاحية`).
- **Décor complet :** `D.tableArchives` (fond quadrillé discret + planches de bois obliques, lampe d'architecte qui pend de haut-droite, règle et équerre posées dans les marges). `m.build` cascade ultra-rapide `0,00 / 0,06 / 0,12 s`. Lampe en `m.pend`.
- **Props NB3 :**
  - `cadastre_map.png` centré `(520, 885)`, `w = 560 px`, se déplie en `scaleY 0.25 → 1` à `0,00 s`.
  - `parcelle.png` posé en relief au-dessus `(520, 825)`, `w = 340 px`, `pop` rebond sur `b1@أرض` (0,15 s) puis flottement doux `±6 px`. *(Vert total ≈ 3,6 % < 5 %.)*
- **Personnages GRANDS & animés :**
  - `PAT1` (plan moyen-buste gauche `x = 265, y = 1235, s = 1.04, facing = 1`) : entre en léger glissement de buste/pas à `0,05 s`, pose `holdHandOutSide` douce vers la parcelle dès `b1@خلاها` (2,08 s), `expr: "calm" → "sad"`, `look2` dirigé sur `parcelle.png` puis sur `MED` à `b1@لطبيبو`.
  - `MED` (plan moyen-buste droite `x = 755, y = 1230, s = 1.06, facing = -1`) : fait un pas en avant `Pose.walk` rapide (`0,05 → 0,55 s`) + poussière de pas, `expr: "neutral" → "shock"` léger / sourcils haussés sur `b1@لطبيبو` (2,68 s), penche le buste `torsoLean: -7` vers le terrain, bras droit replié tenant `doctorBag`.
- **Micro-détails rythmiques (musique) :**
  1. `0,05 s` : reflet `glint` oblique traversant `~250.000 €` + rayons subtils `m.rays` derrière `parcelle.png`.
  2. `b1@ألف` (0,70 s) : trait de surligneur jaune `marker` qui balaie sous le chiffre.
  3. `b1@هكتار` (1,76 s) : **4 bornes jaunes tombent `1-2-3-4`** (`+0 / +0,09 / +0,18 / +0,27 s`) aux 4 coins de `parcelle.png` avec micro-nuages de poussière.
  4. `0,15 → 3,15 s` : 2 petits oiseaux au trait + brins d'herbe en bordure de `parcelle.png` qui ondulent doucement (`m.sway`).
- **Caméra :** `BASE` (`s: 1.0 → 1.06`) ; `c.kick("b1@ألف", 0.05)` ; `c.kick("b1@هكتار", 0.05)` ; `c.kick("b1@لطبيبو", 0.04)`.

#### Scène 2 — Accroche 2 : Moins d'un an… et le `BGH` refuse d'annuler (`b2` · `3,15 → 6,55 s`)
- **Voix (`b2`) :** `طبيب عائلة، أقل من عام، فـVermächtnis… والـBGH رفضات تبطلو!`
- **Transition d'entrée :** `swipe` diagonal dossier cadastral (`0,30 s`).
- **Repère écran unique (`c.hud`) :** **`BGH`** (`أعلى محكمة مدنية`), gris-jaune, apparaît à `b2@عام` (4,17) → `6,56 s` (**2,38 s**).
- **Décor complet :** boiseries monumentales stylisées en hachures verticales + arches pâles de palais fédéral en arrière-plan + comptoir sombre au bas-plan (`y = 1210`) + faisceau diagonal avec `m.dust`.
- **Props NB3 :**
  - `deed_scroll.png` `(500, 865)`, `w = 360 px`, glisse depuis la gauche sur `b2` (3,15 s), ruban jaune qui pulse sur `b2@Vermächtnis` (4,40 s).
  - `stamp.png` `(535, 690)`, `w = 220 px`, plonge verticalement à `b2@رفضات-0.18` pour écraser l'acte — **stoppé net en plein vol** à `y = 755` par la main levée de `JBGH`, puis rebondit incliné de `−24°` !
- **Personnages GRANDS & animés :**
  - `MED` (gros plan buste gauche `x = 285, y = 1255, s = 1.18, facing = 1`) : sourcils levés, `headTilt` interrogatif sur `b2@طبيب` (3,15 s), recule brusquement de `−35 px` (`sweat: true`, `expr: "shock"`) au choc de `b2@رفضات` (5,49 s), `look2` fixé sur le tampon bloqué.
  - `JBGH` (gros plan buste droite `x = 735, y = 1245, s = 1.16, facing = -1`) : entre ferme à `b2@والـBGH-0.25` (4,83 s), bras avant tendu paume verticale nette qui arrête `stamp.png` sur `b2@رفضات` (5,49 s), `expr: "focused"`, secoue une fois la tête `headTilt: -6 → +6 → 0` sur `b2@تبطلو` (5,81 s).
- **Micro-détails rythmiques (musique) :**
  1. `b2@أقل` (3,75 s) : arc de cadran minimal `< 12` qui se remplit à 80 % puis claque.
  2. `b2@Vermächtnis` (4,40 s) : **6 petits éclats d'encre et jaune** jaillissent du sceau de cire de `deed_scroll.png`.
  3. `b2@رفضات` (5,49 s) : **double onde de choc `m.ripple`** centrée sur le point de blocage entre la main de `JBGH` et `stamp.png` + `c.shake(10, 0.30)`.
  4. `3,15 → 6,55 s` : grains de poussière `m.dust` en dérive lente dans le rayon oblique du tribunal.
- **Caméra :** `{ s: 1.0, cx: 540, cy: 905 }` → léger zoom `s: 1.12` sur `b2@رفضات` (5,49 s) ; `c.kick("b2@Vermächtnis", 0.04)` ; `c.kick("b2@رفضات", 0.07)`.

#### Scène 3 — Intro auteur Yassine (`i1–i3` · `6,55 → 15,44 s` · **`summary: false`**)
- **Voix (`i1–i3`) :** intro commune identique à la série (déjà enregistrée).
- **Règles obligatoires :** logo `#brand` du haut **MASQUÉ** (`opacity: 0`) ; nom **`Yassine` SEUL** (**jamais** `Dr. Yassine`) ; `@dr.aguilo` ; vraie photo `assets/portrait.png` ; **bloc entier fini au-dessus de `Y = 1300`** ; cœur `j'aime` en **jaune `#F8CE4E` encadré `#1C1A1C` (ZÉRO ROUGE !)**.
- **Transition d'entrée :** `iris` doux (`0,35 s`).
- **Décor complet :** `D.tableArchives` calme en plongée oblique + `cadastre_map.png` centré en sous-main `(540, 830, w = 640 px, opacity: 0.42)` traversé en diagonale par un ruban notarié jaune + `m.shapes` légers dans les marges.
- **Éléments & animation :**
  - Cadre portrait rond au trait + anneau jaune rotatif lent autour de `assets/portrait.png` (`X = 540, Y = 700, r = 165 px`), `pop` sur `i1`.
  - Ruban blanc + surligneur jaune **`Yassine`** (`X = 540, Y = 935`, `wipe` sur `i1@ياسين` `6,78 s`).
  - Pilule avec petite icône Instagram au trait + **`@dr.aguilo`** (`X = 540, Y = 1025`, `fade` sur `i1@فألمانيا` `7,38 s`).
  - Pendant `i2` (`7,94 → 11,79 s`) : 3 petites vignettes au trait floues/muettes (marteau, acte, stéthoscope) gravitent très doucement derrière le cadre sans jamais le couvrir, léger `sway` du ruban notarié.
  - Barre interaction bas (`Y = 1175`, **finit à `Y ≈ 1245 < 1300`**) : cœur jaune `#F8CE4E` **`j'aime`** (`X = 390`, `pulse` + 5 petites étincelles sur `i3@دير` `12,49 s`) + bouton **`abonne`** (`X = 670`, bascule blanc → jaune sur `i3@abonne` `13,19 s` avec petit curseur main moufle qui appuie).
- **Micro-détails rythmiques :** (1) rotation lente de l'anneau jaune en pointillés ; (2) `m.shapes` flottants dans les 4 coins ; (3) 5 micro-étoiles jaunes au clic `i3@دير` ; (4) reflet `glint` traversant le bouton `abonne` à `i3@abonne+0.12`.
- **Caméra :** `BASE` très douce (`s: 1.0 → 1.03`).

#### Scène 4 — La ferme en NRW · Agriculteur né en 1937 (`b3` · `15,44 → 18,17 s`)
- **Voix (`b3`) :** `فلاح متقاعد مزيود فـ1937، بلا زواج ولا ولاد، مريض.`
- **Transition d'entrée :** `swipeR` pliage dossier cadastral (`0,35 s`). Logo `#brand` réapparaît.
- **Repère écran unique (`c.hud`) :** **`NRW · 1937`** (`15,44 → 18,17 s`, **2,73 s**).
- **Décor complet :** `D.courFerme` (ciel hachuré léger, 2 nuages dérivants `m.drift`, collines grises douces au fond, barrière en bois `m.build("rise")`, chemin de gravier en perspective au premier plan `y = 1090 → 1350`, touffes d'herbe grises/encre).
- **Props NB3 :** `farmhouse.png` posée sur le tiers moyen-droit `(660, 880)`, `w = 450 px`, `m.build("rise", "b3+0.05")`. *(Vert limité au rebord d'herbe de la vignette, ≈ 2,1 % < 5 %.)*
- **Personnage GRAND & animé :**
  - `PAT1` (plan moyen en pied `s = 1.02`, sobre et digne, zéro caricature) **entre en marche lente** `Pose.walk` de `x = 205` à `x = 365` (`y = 1265, facing = 1`) entre `b3@فلاح` (15,44 s) et `b3@بلا` (16,77 s), puis s'arrête fatigué (`torsoLean: 6`), porte doucement la main gauche près du cœur/hanche sur `b3@مريض` (17,78 s), `expr: "calm" → "sad" → "pain"`, `look2` regarde brièvement la ferme vide puis baisse les yeux.
- **Micro-détails rythmiques (musique) :**
  1. `b3@فلاح`, `b3@متقاعد`, `b3@مزيود` (`15,44 / 15,72 / 16,08 s`) : **3 nuages de poussière de pas** (`stepDust`) calés sous les foulées de `PAT1`.
  2. `15,44 → 18,17 s` : **3 petits oiseaux en V** dérivent lentement en haut du ciel (`x 220 → 790`).
  3. `15,44 → 18,17 s` : fine spirale de fumée au trait qui ondule hors de la cheminée de `farmhouse.png`.
  4. `b3@ولاد` (17,51 s) : une feuille sèche isolée se détache d'une branche latérale et descend en zigzag.
- **Caméra :** `BASE` → lent glissement vers `PAT1` (`cx: 540 → 500, s: 1.0 → 1.05`).

#### Scène 5 — Déçu par sa famille, il refuse le `Heim` (`b4` · `18,17 → 20,84 s`)
- **Voix (`b4`) :** `خاب أملو فعائلتو، رفض الـHeim، وبغا يبقى فالفيرما.`
- **Transition d'entrée :** `cut` fluide (même cour de ferme, angle rapproché).
- **Repère écran unique (`c.hud`) :** **`Heim`** (sur panneau indicateur bois-papier en haut-centre/droite `(540, 390)`, barré d'un **double trait noir `#1C1A1C`** sur `b4@Heim` — **zéro rouge !**, `19,09 → 20,84 s`, **1,75 s** ; sous-ligne `دار العجزة`).
- **Décor complet :** même `D.courFerme` en plan plus serré ; à gauche fond (`x = 180 → 120, y = 1130`), **3 silhouettes familiales grises translucides (`sil`, `opacity: 0.45`)** de dos qui s'éloignent lentement dès `b4@فعائلتو` (18,68 s) ; à droite (`x = 770, y = 1030`), poteau fléché gris au trait tombant en `m.build("drop", "b4@رفض")` avec petite icône d'immeuble anonyme.
- **Props NB3 :** `farmhouse.png` `(455, 860)`, `w = 390 px`, chaleureuse avec fenêtres jaunes qui s'illuminent d'un halo doux sur `b4@فالفيرما` (20,28 s).
- **Personnage GRAND & animé :**
  - `PAT1` (plan moyen rapproché `x = 465, y = 1275, s = 1.10`) : commence tourné à **gauche** (`facing = -1, expr: "sad"`), bras tombants en observant les silhouettes familiales partir (`b4@خاب` `18,17 s`) ; **pivote net à droite** (`facing = 1, expr: "angry" → "focused"`) sur `b4@رفض` (19,09 s), secoue fermement la tête (`headTilt: -10 → +10 → -8 → 0`) et repousse le panneau `Heim` d'un geste large de la main avant ; sur `b4@فالفيرما` (20,28 s), redresse les épaules (`torsoLean: 0`), bras posé sur la hanche, regard déterminé.
- **Micro-détails rythmiques (musique) :**
  1. `b4@فعائلتو` (18,68 s) : léger pas synchronisé des 3 silhouettes qui s'effacent (`opacity: 0.45 → 0.12`).
  2. `b4@رفض` (19,09 s) : éclats de poussière à la base du poteau qui se plante au sol.
  3. `b4@Heim` (19,32 s) : **double trait noir `✗` tracé à la main** (`stroke-dashoffset`) sur la pastille `Heim` + `c.kick(0.05)`.
  4. `b4@فالفيرما` (20,28 s) : lueur chaude jaune pulsatile dans les fenêtres de `farmhouse.png` + touffes d'herbe qui ondulent.
- **Caméra :** `{ s: 1.04, cx: 530, cy: 905 }` → micro-zoom `s: 1.10` sur `b4@فالفيرما` (20,28 s).

---

### PARTIE 2 — `scenes-2.js` (`20,84 → 39,05 s` · 6 scènes)

#### Scène 6 — La dame qui s'occupe de lui depuis `~1985` (`b5` · `20,84 → 23,71 s`)
- **Voix (`b5`) :** `ومعاه السيدة اللي كتهلا فيه فالدار، كيعرفها من 1985.`
- **Règle absolue `BEK` :** **TOUJOURS en tenue civile `casual`** (JAMAIS `scrubs`, JAMAIS blouse, JAMAIS de texte `Pflegekraft` / `Pflegerin` / `Haushälterin`).
- **Transition d'entrée :** `swipe` doux intérieur ferme (`0,32 s`).
- **Repère écran unique (`c.hud`) :** **`~1985`** (jaune chaud, `20,84 → 23,71 s`, **2,87 s**).
- **Décor complet :** `D.cuisineFerme` (lambris bois hachuré, fenêtre à carreaux au centre-haut avec rayon de soleil doux et rideaux qui ondulent `m.sway`, table en bois chaleureuse au premier plan `x 240–790, y = 1045`, nappe à rayures fines, étagère murale avec assiettes au trait).
- **Props NB3 :** `teacup_tray.png` (`w = 195 px`) tenu au niveau des mains de `BEK` pendant sa marche, puis **posé délicatement au centre de la table** `(505, 1005)` à `b5@كتهلا` (21,81 s) avec micro-rebond amorti.
- **Personnages GRANDS & animés :**
  - `PAT1` (plan moyen assis à gauche `x = 315, y = 1230, s = 1.06, facing = 1`) : épaules détendues derrière la table, `expr: "sad" → "smile"`, lève doucement la tête (`look2` suit `BEK`), tend les deux mains autour de la tasse chaude à `b5@فالدار` (22,36 s).
  - `BEK` (tenue civile `casual`, plan moyen `s = 1.04, facing = -1`) : **entre en marchant doucement** `Pose.walk` de `x = 815` à `x = 675` (`y = 1235`) sur `b5@ومعاه → b5@كتهلا` (`20,84 → 21,81 s`), **se penche avec chaleur** (`torsoLean: -12`) pour poser `teacup_tray.png`, `expr: "smile" → "love"`, pose brièvement une main bienveillante près de la tasse puis sourit à `PAT1`.
- **Micro-détails rythmiques (musique) :**
  1. `b5@السيدة` (21,17 s) : 2 petits nuages de pas discrets sous `BEK`.
  2. `21,81 → 23,71 s` : **3 volutes fines de vapeur** au trait s'élèvent en boucle sinusoïdale au-dessus de `teacup_tray.png`.
  3. `20,84 → 23,71 s` : grains de poussière dorés/jaunes très pâles `m.dust` flottant dans le rayon de la fenêtre + rideau `m.sway`.
  4. `b5@من` (23,13 s) : reflet `glint` chaleureux sur `~1985` + petit trait jaune souligné.
- **Caméra :** `BASE` très fluide (`s: 1.0 → 1.05`, légèreté intime).

#### Scène 7 — Printemps 2015 : le nouveau `Hausarzt` (`b6` · `23,71 → 26,56 s`)
- **Voix (`b6`) :** `فربيع 2015، جاه Hausarzt جديد، بلا صداقة قديمة.`
- **Transition d'entrée :** `swipe` dossier (`0,30 s`) + **`folioFlip(c, "b6", "~1985", "2015")`** (2 feuillets volants en rythme).
- **Repère écran unique (`c.hud`) :** **`2015`** (`Hausarzt`, `23,71 → 26,56 s`, **2,85 s**).
- **Décor complet :** seuil d'entrée du cabinet / porche vitré (`D.courFerme` côté gauche fondue en cloison propre à droite, porte entrouverte, petite plante en pot *encre/gris*, paillasson au trait, sol carrelé droit).
- **Props NB3 :** `stethoscope_badge.png` `(710, 650)`, `w = 215 px`, `pop` net avec légère rotation sur `b6@Hausarzt` (24,54 s), puis léger `m.pend`.
- **Personnages GRANDS & animés :**
  - `PAT1` (gauche `x = 290, y = 1255, s = 1.00, facing = 1`) : debout réservé, légère courbure, tend timidement la main sur `b6@جديد` (24,99 s), `expr: "neutral"`.
  - `MED` (blouse `coat` + `doctorBag`, droite `s = 1.04, facing = -1`) : **entre d'un pas vif et assuré** `Pose.walk` de `x = 845` à `x = 695` (`y = 1255`) sur `b6@فربيع → b6@جاه+0.55` (`23,71 → 24,85 s`), s'arrête net avec une distance polie (aucune accolade !), serre formellement la main ou hoche sobrement la tête (`expr: "neutral" → "smile"` professionnel), pose sa mallette au sol à `b6@جديد` (24,99 s).
- **Micro-détails rythmiques (musique) :**
  1. `b6` (23,71 s) : 2 feuillets datés qui tourbillonnent lors du `folioFlip` `~1985 → 2015`.
  2. `b6@فربيع`, `b6@جاه`, `b6@Hausarzt` (`23,71 / 24,30 / 24,54 s`) : 3 `stepDust` vifs sous les pas de `MED`.
  3. `b6@Hausarzt` (24,54 s) : reflet `glint` brillant sur le médaillon jaune de `stethoscope_badge.png`.
  4. `b6@صداقة` (25,50 s) : une **ligne verticale pointillée grise** descend entre `PAT1` et `MED` (distance professionnelle, zéro amitié préalable — aucun cœur, petit trait barré neutre à `b6@قديمة` `25,82 s`).
- **Caméra :** `BASE` (`s: 1.0 → 1.05`) ; `c.kick("b6@Hausarzt", 0.04)`.

#### Scène 8 — `22.01.2016` : signature de l'`Erbvertrag` dans le cabinet (`b7` · `26,56 → 29,86 s`)
- **Voix (`b7`) :** `فـ22 يناير 2016، فـcabinet طبيبو، سناو Erbvertrag قدام النوطير.`
- **Transition d'entrée :** `swipeR` pliage dossier (`0,32 s`) + **`folioFlip(c, "b7", "2015", "2016")`**.
- **Repère écran unique (`c.hud`) :** **`22.01.2016`** (jaune `#F8CE4E`, `26,56 → 29,86 s`, **3,30 s**).
- **Décor complet :** **`D.cabinetMedical`** — montre *visuellement* le lieu inhabituel de la signature : table d'examen avec rouleau papier au fond gauche, armoire vitrée d'instruments fond droite, tableau d'acuité visuelle au mur (barres/E stylisés, **zéro lettre parasite**), plafonnier suspendu oscillant (`m.pend`), grande table de bureau au premier plan (`x 135–870, y = 1060`).
- **Props NB3 :**
  - `deed_scroll.png` `(490, 1000)`, `w = 275 px`, `slam` doux à plat sur le bureau à `b7@cabinet` (27,43 s).
  - `contract.png` `(655, 1020)`, `w = 155 px`, feuillet annexe posé en éventail sous la main de `NOT` (`rot: 9°`).
- **Personnages GRANDS & animés (aucune tête qui cache une autre !) :**
  - `FIL` (arrière-plan gauche `x = 175, y = 1170, s = 0.84, facing = 1, expr: "neutral"`) : discrète, légère respiration, observe la signature.
  - `BEK` (tenue civile `casual`, gauche `x = 290, y = 1215, s = 0.94, facing = 1`) : buste légèrement penché, `expr: "worried" → "neutral"`, `look2` posé sur `deed_scroll.png`.
  - `PAT1` (centre-gauche `x = 435, y = 1225, s = 0.98, facing = 1`) : **se penche franchement en avant** (`torsoLean: 14`) sur `b7@سناو` (28,25 s), bras droit animé en mouvement de va-et-vient qui signe l'acte avec la plume.
  - `NOT` (centre-droit `x = 610, y = 1215, s = 0.96, facing = -1`) : tend l'acte puis presse le **sceau de cire jaune** d'un geste sec vertical sur `b7@النوطير` (29,34 s), `talk` discret `b7@Erbvertrag → b7@النوطير`, `expr: "focused"`.
  - `MED` (blouse `coat`, droite `x = 768, y = 1225, s = 0.98, facing = -1`) : debout chez lui dans *son* propre cabinet, légère inclination attentive (`torsoLean: -8`), bras gauche sur le revers de la blouse, `look2` alternant `PAT1` et l'acte.
- **Micro-détails rythmiques (musique) :**
  1. `b7` (26,56 s) : `folioFlip` `2015 → 2016` + plafonnier du cabinet qui se balance (`m.pend`).
  2. `b7@سناو` (28,25 s) : **plume zoomée/tracé de signature manuscrite en direct** (`stroke-dashoffset` dans un petit ruban papier au-dessus de l'acte) + 3 gouttelettes d'encre.
  3. `b7@النوطير` (29,34 s) : **éclats du sceau de cire jaune** (6 traits radiaux + `m.ripple` serré) + `c.kick(0.05)`.
  4. `26,56 → 29,86 s` : reflet discret qui traverse la vitre de l'armoire médicale.
- **Caméra :** `{ s: 1.0, cx: 520, cy: 905 }` → léger zoom `s: 1.12, cx: 520, cy: 960` sur `b7@سناو` (28,25 s).

#### Scène 9 — Les `10` services promis par le médecin (`b8` · `29,86 → 33,66 s`)
- **Voix (`b8`) :** `وعد بـ10 خدمات: زيارات، تيليفون الليل والويكاند، أوراق وPatientenverfügung.`
- **Transition d'entrée :** `cut` dynamique serré (focus sur `MED` et les engagements).
- **Repère écran unique (`c.hud`) :** **`10`** (`خدمات`, compteur au trait qui défile vite `1 → 10` entre `29,86` et `30,55 s` puis reste fixé à **`10`**, jaune `#F8CE4E`, **3,80 s**).
- **Décor complet :** mur de bureau/cabinet avec **grande fenêtre cintrée en arrière-plan qui glisse du jour clair au ciel nocturne hachuré** (croissant de lune balançant `m.pend` + 5 étoiles encre/jaune qui scintillent) sur `b8@الليل` (31,47 s) ! Table basse au premier plan.
- **Props NB3 :**
  - `phone_night.png` `(585, 895)`, `w = 235 px`, surgit et **oscille silencieusement avec ses arcs d'encre et halo jaune pulsant** à `b8@تيليفون` (31,06 s) — *attention : aucun vibreur audio dans `plan_son.md` !*
  - `contract.png` `(255, 920)`, `w = 240 px`, s'ouvre à gauche sur `b8@أوراق` (32,29 s) avec 3 coches jaunes qui se tracent en cascade (`+0 / +0,14 / +0,28 s`).
- **Personnage GRAND & animé :**
  - `MED` (gros plan buste `x = 465, y = 1270, s = 1.18, facing = 1`) : actif sur **chaque mot** ! À `b8@زيارات` (30,69 s), soulève vivement sa `doctorBag` vers la gauche (avec micro-icône porte + maison au trait) ; à `b8@تيليفون` (31,06 s), pivote la tête vers `phone_night.png` et tend la main droite pour le décrocher/porter vers l'oreille (`talk` léger, `expr: "smile" → "focused"`) ; à `b8@أوراق` (32,29 s), se tourne à gauche (`facing = -1`) en pointant `contract.png` qui reçoit un ruban coché jaune.
- **Micro-détails rythmiques (musique) :**
  1. `b8@وعد → b8@خدمات` (`29,86 → 30,37 s`) : **compteur rythmé `1-2-3-4-5-6-7-8-9-10`** dans la pastille jaune + micro-rebond à `10`.
  2. `b8@زيارات` (30,69 s) : médaillon croqué de porte/toquer avec 2 petits traits d'impact.
  3. `b8@تيليفون` (31,06 s) : **arcs de halo jaune pulsants** autour de `phone_night.png` + **croissant de lune oscillant** + étoiles clignotantes par la fenêtre.
  4. `b8@أوراق` (32,29 s) : enveloppes/feuilles qui glissent en cascade + **3 coches jaunes `✓ ✓ ✓`** tracées sur `contract.png`.
  5. `b8@وPatientenverfügung` (32,61 s) : petit trait de signature + reflet `glint` sur le sceau du document.
- **Caméra :** `{ s: 1.0, cx: 525, cy: 905 }` ; `c.kick("b8@خدمات", 0.05)` ; `c.kick("b8@تيليفون", 0.05)` ; `c.kick("b8@أوراق", 0.04)`.

#### Scène 10 — Le legs de `2,3 ha` (`Vermächtnis`) & clause de décès rapide (`b9` · `33,66 → 35,98 s`)
- **Voix (`b9`) :** `مقابل 2,3 هكتار، واخا يموت دغيا بفرق كبير.`
- **Transition d'entrée :** `swipe` dossier cadastral (`0,28 s`).
- **Repère écran unique (`c.hud`) :**
  - `33,66 → 34,77 s` (**1,11 s**) : **`2,3 ha`** (`~250.000 €` non répété pour rester 1 seul repère ; sous-ligne arabe `أرض فلاحية`).
  - `b9@يموت` (34,77) → `35,83 s` (**1,22 s**) : bascule proprement vers **`Vermächtnis`** (`وصية بهاد الأرض، ماشي وارث`, jaune `#F8CE4E`).
- **Décor complet :** `D.tableArchives` vue oblique 3/4 + quadrillage cadastral léger sur le plateau + lampe d'architecte + **sablier au trait** sur la gauche (`x = 225, y = 800, h = 190 px`) représentant la clause expresse acceptant un fort déséquilibre en cas de décès rapide.
- **Props NB3 :**
  - `cadastre_map.png` posé à plat `(470, 915)`, `w = 540 px`.
  - `parcelle.png` `(470, 835)`, `w = 325 px`, **se détache et s'élève en perspective** hors de la carte (`dy: +25 → -18 px`) avec ombre portée qui s'élargit dessous ! *(Vert total ≈ 3,5 % < 5 %.)*
- **Personnage GRAND & animé :**
  - `MED` (plan moyen-buste droite `x = 760, y = 1255, s = 1.12, facing = -1`) : penché vers la carte (`torsoLean: -10`), main droite posée sur le bord du plan, regard `look2` plongé sur `parcelle.png` puis bref coup d'œil vers le sablier à `b9@دغيا` (35,04 s), `expr: "focused"`.
- **Micro-détails rythmiques (musique) :**
  1. `b9@هكتار` (34,17 s) : **4 bornes jaunes tombent `1-2-3-4`** (`+0 / +0,09 / +0,18 / +0,27 s`) avec anneaux de poussière.
  2. `b9@واخا` (34,49 s) : le **sablier pivote à `180°`** et son cône de sable jaune file rapidement de haut en bas (`34,77 → 35,75 s`).
  3. `b9@كبير` (35,59 s) : reflet `glint` traversant la pastille `Vermächtnis` + petite flèche de dénivelé courte (`<<` / `>>`) qui se trace sobrement.
- **Caméra :** `{ s: 1.0, cx: 525, cy: 905 }` → léger zoom `s: 1.09` sur `b9@كبير` ; `c.kick("b9@هكتار", 0.05)`.

#### Scène 11 — Le reste (`~3,3 ha`) & testament `Alleinerbin` (`11.03.2016`, `b10` · `35,98 → 39,05 s`)
- **Voix (`b10`) :** `والباقي 3,3 هكتار ليها وبنتها، وولات Alleinerbin فمارس.`
- **Transition d'entrée :** `cut` panoramique glissé vers l'autre côté du plan cadastral + **`folioFlip(c, "b10", "01.2016", "03.2016")`**.
- **Repère écran unique (`c.hud`) :**
  - `35,98 → 37,86 s` (**1,88 s**) : **`~3,3 ha`** (`الباقي ليها وبنتها`).
  - `b10@Alleinerbin` (37,86) → `38,90 s` (**1,19 s**) : **`Alleinerbin`** (`الوارثة الوحيدة`, jaune `#F8CE4E`).
- **Décor complet :** `D.cuisineFerme` lumineuse (partie gauche) fusionnant avec le bord bois de `D.tableArchives` à droite ; lumière douce traversant les carreaux.
- **Props NB3 :**
  - `cadastre_map.png` côté droit `(695, 865)`, `w = 390 px`, avec la **plus grande zone voisine (~3,3 ha) entourée au feutre épais + hachures grises** (la petite part verte 2,3 ha reste en retrait discret, ≈ 1,8 % vert).
  - `deed_scroll.png` `(455, 990)`, `w = 225 px`, glisse doucement dans les mains de `BEK` sur `b10@Alleinerbin` (37,86 s), ruban jaune bien visible.
- **Personnages GRANDS & animés :**
  - `BEK` (tenue civile `casual`, plan moyen premier plan gauche `x = 285, y = 1255, s = 1.06, facing = 1`) : `expr: "calm" → "smile"`, reçoit `deed_scroll.png` contre sa poitrine/mains sur `b10@Alleinerbin` (37,86 s), hoche doucement la tête (`headTilt`).
  - `FIL` (plan moyen juste à sa droite en léger retrait `x = 445, y = 1245, s = 0.96, facing = -1`) : pose chaleureusement un **bras complice autour de l'épaule** (`armAround`) sur `b10@وبنتها` (37,17 s), `expr: "smile"`, regarde `BEK` (`look2`).
- **Micro-détails rythmiques (musique) :**
  1. `b10` (35,98 s) : `folioFlip` doux `01.2016 → 03.2016` (1 feuillet calme).
  2. `b10@هكتار` (36,58 s) : **tracé animé au crayon** (`stroke-dashoffset`) entourant la grande part de ~3,3 ha sur la carte.
  3. `b10@Alleinerbin` (37,86 s) : **4 petites étincelles jaunes** + `glint` autour du sceau de cire du testament du 11.03.2016.
  4. `35,98 → 39,05 s` : léger flottement de poussières dans la lumière de la fenêtre (`m.dust`).
- **Caméra :** `BASE` calme (`s: 1.0 → 1.04`).

---

### PARTIE 3 — `scenes-3.js` (`39,05 → 56,93 s` · 5 scènes)

#### Scène 12 — **SCÈNE MUETTE SOLENNELLE** : le décès (`15.01.2018` · `b11` + `EXTRA 3,5 s` · `39,05 → 44,44 s` = `5,39 s`)
- **Voix (`b11`) :** `قل من عامين، 15 يناير 2018…` (`39,05 → 40,52 s`), **puis SILENCE TOTAL `3,50 s` (+ `0,42 s` `sceneStart` avant `b12`) !**
- **RÈGLE ABSOLUE VÉRITÉ :** **ZÉRO hôpital, ZÉRO lit médicalisé, ZÉRO moniteur ECG, ZÉRO perfusion, ZÉRO bip !** Scène sobre, digne et silencieuse dans une chambre calme en bois de la ferme au crépuscule.
- **Transition d'entrée :** `fade` lent et solennel (`0,55 s`) + `folioFlip` lent `2016 → 2018`.
- **Repère écran unique (`c.hud`) :**
  - Haut `(540, 390)`, `39,05 → 44,24 s` (**5,19 s**) : **`15.01.2018`** (sobre, carte blanche bordure encre noire, zéro jaune vif après bascule en gris).
  - Bas `(540, 1445)` *(pendant le silence uniquement, aucun sous-titre affiché !)*, `fade` lent à `b11@end+0.50` (41,02) → `44,10 s` (**3,22 s**) : **`الفلاح مات`** (`ttl`, `Lalezar 62 px`, encre noire `#1C1A1C`).
- **Décor complet (`D.chambreFerme`, vue DE FACE) :**
  - Mur en bois sombre/hachuré doux, plinthe, table de chevet à gauche avec petite lampe éteinte après `40,97 s` et silhouette lointaine calme.
  - **Grande fenêtre au centre-gauche (`x = 310, y = 690, w = 240, h = 230 px`)** ouvrant sur un crépuscule rural apaisé — petite vignette `farmhouse.png` (`w = 135 px, opacity: 0.25`) intégrée uniquement en très léger médaillon d'entrée (`39,05 → 40,25 s`, disparaissant en fondu) ou ligne d'horizon boisée derrière la vitre, **avec UNE feuille isolée qui descend lentement puis SE FIGE net dans les airs à `40,97 s`**.
  - **Horloge murale ronde à balancier (`x = 710, y = 695, r = 82 px`)** : aiguille des secondes avance régulièrement sur `39,05 → 40,52 s`, ralentit fortement sur `40,52 → 40,97 s`, **puis SE FIGE NET à `b11@end+0.45` (40,97 s)** (exactement synchronisée sur le dernier « tac. » de `plan_son.md` !).
  - **Lit en bois vu DE FACE** (`x = 465, y = 1095`) : couche `bedBack` → **`D.lyingFarmer`** (dessin dédié du profil âgé paisible de `PAT1` tourné vers le plafond, front/nez/lèvres/menton/œil fermé + cils, couronne de cheveux sur l'oreiller, poitrine qui soulève doucement la couette avec amplitude `× live(t)` qui **tombe à `0` à `40,97 s`** — **JAMAIS une tête Persona pivotée !**) → couche `bedFront`.
- **Personnage GRAND & animé :**
  - `BEK` (**tenue civile `casual`**, plan moyen rapproché droite au chevet du lit `x = 715, y = 1235, s = 1.08, facing = -1`) : assise/penchée vers le lit (`torsoLean: -14`), `expr: "sad" → "cry"` dès `b11@end` (40,52 s), **larmes animées `tears: true`**, main gauche qui remonte doucement essuyer ses yeux, épaules secouées d'un léger sanglot muet qui ralentit tendrement.
- **Facteur de vie & passage en gris (`grayscale`) :**
  - `live(t) = 1 - E.inOut(prog(t, T("b11@end"), 0.45))` (`1` jusqu'à `40,38 s`, **`0` pile à `40,97 s`**) — multiplie la respiration de la poitrine, le rideau, le balancier, la feuille derrière la fenêtre et la lampe.
  - Filtre sur le calque scène : **`grayscale(0 → 1)`** en fondu fluide sur `40,52 → 41,52 s` (`1,0 s`) + très légère baisse de contraste (`brightness: 1 → 0.96`).
- **Micro-détails rythmiques (silence/horloge) :**
  1. `39,05 → 40,97 s` : **aiguille + balancier de l'horloge** qui ralentissent puis s'arrêtent pile à `40,97 s`.
  2. `39,05 → 40,97 s` : **feuille solitaire** qui tombe derrière la fenêtre et **se fige** pile à `40,97 s`.
  3. `40,52 → 41,52 s` : extinction lente de la couleur (jaune/chaud → niveaux de gris).
  4. `40,52 → 44,24 s` : **gouttes de larmes** qui perlent lentement sur les joues de `BEK` (seul mouvement humain vivant restant).
- **Caméra :** très lente poussée solennelle `s: 1.0 → 1.05` qui **s'arrête doucement** après `41,65 s` (respect absolu du recueillement).

#### Scène 13 — Twist financier : faillite du médecin (`27.12.2019` · `b12` · `44,44 → 46,70 s`)
- **Voix (`b12`) :** `فدجنبر 2019، المفاجأة: الطبيب دار faillite.`
- **Transition d'entrée :** `cut` sec net (sortie saisissante du silence + retour du jaune `#F8CE4E` !) + **`folioFlip(c, "b12", "2018", "2019")`**.
- **Repère écran unique (`c.hud`) :** **`Insolvenz`** (`faillite / إفلاس`, bordure épaisse encre noire `#1C1A1C`, **zéro rouge !**), visible de `b12@المفاجأة` (`45,09 s`) à `b13` (`46,70 s`, **1,61 s**), avec `slam`/`kick` appuyé sur `b12@faillite` (`46,14 s`).
- **Décor complet :** `D.couloirSombre` (perspective hachurée diagonale serrée, porte entrebâillée fond, lampe murale qui tremble violemment à `b12@المفاجأة`, grosses lignes d'impact radiales à l'encre noire).
- **Props NB3 :** `briefcase_debt.png` `(540, 825)`, `w = 410 px`, tombe/éclate au centre sur `b12@المفاجأة` (`45,09 s`, `scale 0.55 → 1.08 → 1.0`, `rot: -10° → +4° → -3°`).
- **Personnage GRAND & animé :**
  - `MED` (gros plan buste `x = 345, y = 1280, s = 1.18, facing = 1`) : sursaute (`lift: -18 → 0`) à `b12@المفاجأة` (45,09 s), **recule** (`x 375 → 315`), mains remontées près des tempes (variante `facepalm` ouverte sans cacher les yeux !), `expr: "shock"`, **3 gouttes de sueur animées `sweat: true`**, `look2` horrifié vers la mallette éclatée.
- **Micro-détails rythmiques (musique) :**
  1. `b12` (44,44 s) : `folioFlip` nerveux `2018 → 2019` (3 feuillets secs).
  2. `b12@المفاجأة` (45,09 s) : éclatement radial de **8 traits de choc à l'encre noire** + tremblement de la lampe (`c.shake(12, 0.35)`).
  3. `b12@faillite` (46,14 s) : **7 feuilles/factures froissées vierges** au trait (zéro texte, zéro rouge) jaillissent en éventail hors de `briefcase_debt.png` et tourbillonnent vers les bords.
  4. `45,09 → 46,70 s` : étiquette jaune de `briefcase_debt.png` qui oscille nerveusement (`m.pend` rapide).
- **Caméra :** `{ s: 1.02, cx: 540, cy: 900 }` → `zoom` sec `s: 1.15` à `b12@المفاجأة` (45,09 s) ; `c.kick("b12@faillite", 0.08)`.

#### Scène 14 — Ce n'est PAS le médecin qui attaque : l'`Insolvenzverwalter` (`2021` · `b13` · `46,70 → 50,21 s`)
- **Voix (`b13`) :** `ماشي هو: الـInsolvenzverwalter فـ2021 طلب الأرض للـcréanciers.`
- **Transition d'entrée :** `swipe` latéral (`0,28 s`) + **`folioFlip(c, "b13", "2019", "2021")`**.
- **Repère écran unique (`c.hud`) :** **`Insolvenzverwalter`** (`مكلف بالـfaillite`, jaune `#F8CE4E`, `46,70 → 50,21 s`, **3,51 s**).
- **Décor complet :** bureau d'archives austère en perspective + grande table au premier plan (`x 160–860, y = 1095`) + **3 silhouettes grises anonymes des créanciers** (`sil`, `opacity: 0.50`, costumes hachurés sans visage détaillé) derrière `INS` à droite (`x 720, 795, 855, y = 1135`) qui surgissent en cascade et hochent la tête à l'unisson sur `b13@للـcréanciers` (49,11 s).
- **Props NB3 :**
  - `cadastre_map.png` `(455, 1025)`, `w = 420 px` + `parcelle.png` `(455, 965)`, `w = 225 px` posés sur la table devant `INS`. *(Vert ≈ 2,4 % < 5 %.)*
  - `briefcase_debt.png` `(795, 1040)`, `w = 165 px`, posée refermée à côté de la table.
- **Personnages GRANDS & animés :**
  - `MED` (arrière-plan gauche **`faded`**, `x = 205, y = 1165, s = 0.86, facing = 1, opacity: 0.45`) : **recule d'un pas en se mettant de côté**, deux mains levées paumes ouvertes (« ce n'est pas moi »), `expr: "worried"`, sur `b13@ماشي` (46,70 s).
  - `INS` (premier plan, costume cravate, **`s = 1.12, facing = -1`**) : **entre en marche autoritaire `Pose.walk`** de `x = 835` à `x = 615` (`y = 1265`) sur `b13@الـInsolvenzverwalter` (`47,16 → 48,28 s`) + poussière de pas, **se penche en avant** (`torsoLean: -11`) et **pointe/frappe fermement l'index (`Pose.point`) sur `parcelle.png`** à `b13@طلب` (48,56 s), `expr: "focused"`, `look2` verrouillé sur le terrain.
- **Micro-détails rythmiques (musique) :**
  1. `b13` (46,70 s) : `folioFlip` `2019 → 2021` + petite croix noire discrète qui barre la flèche depuis `MED` (`ماشي هو`).
  2. `47,16 / 47,56 / 47,96 s` : **3 `stepDust` fermes** synchronisés à la marche d'`INS`.
  3. `b13@طلب` (48,56 s) : **anneau `m.ripple` jaune + noir** rayonnant sous le doigt d'`INS` posé sur `parcelle.png` + `c.kick(0.06)`.
  4. `b13@للـcréanciers` (49,11 s) : les 3 silhouettes montent en cascade `1-2-3` (`+0 / +0,09 / +0,18 s`) avec hochement de tête synchrone.
- **Caméra :** `{ s: 1.0, cx: 530, cy: 905 }` → léger zoom `s: 1.09` sur `b13@طلب`.

#### Scène 15 — Match Acte 1 : `LG Bielefeld` & `OLG Hamm` (2024) → REJET (`b14` · `50,21 → 53,76 s`)
- **Voix (`b14`) :** `فـ2024، LG Bielefeld و OLG Hamm رفضو: هيئة الأطباء كتمنع الكادوات.`
- **Transition d'entrée :** `swipeR` dossier (`0,30 s`) + **`folioFlip(c, "b14", "2021", "2024")`**.
- **Repère écran unique (`c.hud`) :**
  - `50,21 → 51,40 s` (**1,19 s**) : **`LG Bielefeld`** (`المحكمة الابتدائية` — **JAMAIS traduit en appel !**).
  - `b14@OLG` (51,40) → `53,53 s` (**2,40 s**) : **`OLG Hamm`** (`محكمة الاستئناف`).
- **Carte d'Allemagne (`X.aides.miniCarte`, haut-gauche `X = 215, Y = 555, w = 205 px`) :** Berlin en repère + contour NRW + épingle jaune **`Bielefeld`** (`b14@Bielefeld` `50,76 s`) puis épingle jaune **`Hamm`** (`b14@Hamm` `51,63 s`), toutes deux annotées en picto balance minuscule (= **tribunaux**, jamais la ferme !).
- **Décor complet :** `D.escalierInstances` (marches 1 et 2 en élévation latérale — *jamais la salle vue du fond de dos !*), hautes boiseries hachurées, double estrade de juge, faisceau de lumière oblique avec `m.dust`.
- **Props NB3 :**
  - `gavel_block.png` `(465, 920)`, `w = 185 px`, levé puis **abattu sec** sur `b14@رفضو` (51,91 s).
  - `stamp.png` `(695, 910)`, `w = 185 px`, **`slam` encre noire `#1C1A1C`** (zéro rouge !) sur `b14@رفضو+0.12` (52,03 s).
- **Personnages GRANDS & animés :**
  - `JLGB` (estrade gauche `x = 425, y = 1140, s = 1.00, facing = 1`, robe) : lève le bras droit puis l'abat net avec `gavel_block.png` sur `b14@رفضو` (51,91 s), `expr: "focused" → "angry"` sobre.
  - `JOLG` (estrade droite légèrement plus haute `x = 675, y = 1100, s = 1.00, facing = -1`, robe) : hoche fermement en accord, abat `stamp.png` en noir à `52,03 s`, secoue la tête en signe de refus sur `b14@كتمنع` (52,87 s), `expr: "focused"`.
  - `INS` (bas-gauche au pied des marches `x = 200, y = 1295, s = 0.90, facing = 1`) : recule brusquement de `−25 px` au coup de marteau (`expr: "shock" → "worried"`), serre sa mallette.
- **Micro-détails rythmiques (musique) :**
  1. `b14` (50,21 s) : `folioFlip` `2021 → 2024` + double `m.ripple` sur les épingles `Bielefeld` (`50,63 s`) et `Hamm` (`51,41 s`).
  2. `b14@رفضو` (51,91 s) : **double onde de choc `m.ripple`** sous le marteau et le tampon + `c.shake(13, 0.35)`.
  3. `b14@كتمنع` (52,87 s) : une **bande noire hachurée barrée `✗`** se déroule en diagonale devant le dossier (`stroke-dashoffset`, zéro rouge).
  4. `50,21 → 53,76 s` : poussières `m.dust` secouées légèrement vers le haut au moment de l'impact du marteau.
- **Caméra :** `{ s: 1.0, cx: 525, cy: 905 }` → léger trav. diagonal montant `cy: 920 → 885` ; `c.kick("b14@رفضو", 0.08)`.

#### Scène 16 — Match Acte 2 : `BGH Karlsruhe` (02.07.2025) → RETOURNEMENT (`b15` · `53,76 → 56,93 s`)
- **Voix (`b15`) :** `فـ2025، BGH Karlsruhe قلبات الحكم: المنع للطبيب، ماشي للمريض.`
- **Transition d'entrée :** `swipe` ascendant puissant (`0,32 s`) + **`folioFlip(c, "b15", "2024", "2025")`**.
- **Repère écran unique (`c.hud`) :** **`BGH`** (`Karlsruhe · 2025`, jaune `#F8CE4E`, `53,76 → 56,93 s`, **3,17 s**).
- **Carte d'Allemagne (`X.aides.miniCarte`, haut-gauche `X = 215, Y = 555, w = 205 px`) :** trait jaune animé de `Hamm` vers le sud → épingle jaune **`Karlsruhe`** + double `m.ripple` à `b15@Karlsruhe` (54,35 s).
- **Décor complet :** palier suprême lumineux — ciel clair traversé de **rayons solennels `m.rays`** en rotation très lente + marches de pierre claires en bas (`y = 1180–1360`).
- **Props NB3 :** `bgh_facade.png` centrée en arrière-plan majestueux `(540, 745)`, `w = 600 px`, `m.build("rise", "b15@BGH")` (`54,12 s`), légère ombre portée et luminosité propre.
- **Personnages GRANDS & animés :**
  - `JBGH` (gros plan buste central monumental **`x = 530, y = 1245, s = 1.24`**, robe) : s'impose au centre devant le palais ; sur `b15@قلبات` (54,85 s), **écarte vivement les deux bras / tranche net le bandeau noir de blocage** (qui se coupe en deux morceaux tombants !), `expr: "focused"` ; sur `b15@للطبيب` (55,81 s), pivote net vers la **gauche** (`facing = -1, look2: gauche`) en pointant `MED` ; sur `b15@للمريض` (56,45 s), pivote vers la **droite** (`facing = 1, look2: droite`) paume ouverte protectrice vers `PAT1` !
  - Vignettes rondes bustes expressives (`r = 105 px`, bordure encre `#1C1A1C`) : `MED` à **gauche** `(210, 995, s = 0.78)` cerclé d'un double anneau jaune/noir d'interdiction `✗` à `b15@للطبيب` (`55,81 s`, `expr: "worried"`) ; `PAT1` à **droite** `(815, 995, s = 0.78)` éclairé d'un halo doux apaisé `✓` à `b15@للمريض` (`56,45 s`, `expr: "calm"`).
- **Micro-détails rythmiques (musique) :**
  1. `b15@Karlsruhe` (54,35 s) : arc jaune tracé `Hamm → Karlsruhe` + `m.ripple` sur la mini-carte.
  2. `b15@قلبات` (54,85 s) : **ruban noir tranché en deux halves qui volent à gauche et droite** + flash doux jaune pâle (`strength: 0.35`) + 6 étincelles.
  3. `b15@للطبيب` (55,81 s) : sursaut + anneau noir serré autour de la vignette `MED`.
  4. `b15@للمريض` (56,45 s) : éclat lumineux jaune doux + halo autour de la vignette `PAT1`.
- **Caméra :** `{ s: 1.0, cx: 530, cy: 905 }` → `zoom` ample `s: 1.13` sur `b15@قلبات` ; `c.kick("b15@قلبات", 0.08)` ; `c.kick("b15@للطبيب", 0.04)` ; `c.kick("b15@للمريض", 0.04)`.

---

### PARTIE 4 — `scenes-4.js` (`56,93 → 78,13 s` · 6 scènes dont l'affiche `story.js`)

#### Scène 17 — Seul le Parlement peut limiter la `Testierfreiheit` (`b16` · `56,93 → 59,75 s`)
- **Voix (`b16`) :** `Seul le Parlement peut limiter la Testierfreiheit.`
- **Transition d'entrée :** `cut` clair (continuité directe de l'arrêt du BGH).
- **Repère écran unique (`c.hud`) :** **`Testierfreiheit`** (`حرية المريض يوصي بمالو`, jaune `#F8CE4E`, `56,93 → 59,75 s`, **2,82 s**).
- **Décor complet :** **`D.hemicycle`** — colonnade haute stylisée et **gradins parlementaires en arcs hachurés** du côté droit (`x 420–930, y 560–1180`) baignés d'un large **faisceau lumineux vertical** + pupitre en bois au trait à droite + plinthe en pierre.
- **Props NB3 :** `scales_justice.png` suspendue en **dispositif secondaire élégant** dans la zone haute-droite `(675, 755)`, `w = 295 px` (jamais un gros plan cloné d'AKTE 04 !), descend avec `m.build("drop", "b16@Seul")` (`56,93 s`) puis **bascule nettement de `−12° → +9°`** vers le côté du Parlement jaune sur `b16@Parlement` (57,39 s).
- **Personnage GRAND & animé :**
  - `JBGH` (plan moyen gauche `x = 305, y = 1255, s = 1.10, facing = 1`, robe) : posture droite et solennelle, lève un bras mesuré vers les gradins sur `b16@Parlement` (57,39 s), puis ouvre fermement l'autre main paume vers le haut sur `b16@Testierfreiheit` (58,77 s), `expr: "focused"`, `talk` calé sur la phrase française, regard `look2` vers le spectateur puis vers l'hémicycle.
- **Micro-détails rythmiques (musique) :**
  1. `b16@Parlement` (57,39 s) : **4 colonnes fines de l'hémicycle poussent en cascade `1-2-3-4`** (`+0 / +0,07 / +0,14 / +0,21 s`) + gros code de loi jaune qui s'illumine sur le pupitre.
  2. `b16@limiter` (58,17 s) : oscillation amortie réaliste du fléau de `scales_justice.png`.
  3. `b16@Testierfreiheit` (58,77 s) : faisceau lumineux vertical qui s'élargit doucement + `glint` traversant la pastille `Testierfreiheit`.
  4. `56,93 → 59,75 s` : **grains de poussière `m.dust`** montant lentement dans le rayon parlementaire.
- **Caméra :** `BASE` (`s: 1.0 → 1.07, cx: 540 → 555`) ; `c.kick("b16@Parlement", 0.05)`.

#### Scène 18 — Match Acte 3 : retour `OLG Hamm` (`03.02.2026`, `b17` · `59,75 → 63,73 s`)
- **Voix (`b17`) :** `رجع الملف لـHamm فـ2026: حكمات تسلمها للـInsolvenzverwalter ومصاريف 3 محاكم.`
- **Transition d'entrée :** `swipeR` dossier de renvoi (`0,30 s`) + **`folioFlip(c, "b17", "2025", "2026")`**.
- **Repère écran unique (`c.hud`) :**
  - `59,75 → 61,72 s` (**1,97 s**) : **`OLG Hamm`** (`03.02.2026`).
  - `b17@للـInsolvenzverwalter` (61,72) → `63,72 s` (**2,02 s**) : **`~250.000 €`** (`2,3 ha`, jaune `#F8CE4E`).
- **Carte d'Allemagne (`X.aides.miniCarte`, haut-gauche `X = 215, Y = 545, w = 185 px`, visible `59,75 → 61,57 s`) :** arc jaune **retour `Karlsruhe → Hamm`** + `m.ripple` sur `Hamm` à `b17@لـHamm` (60,30 s).
- **Décor complet :** grande salle d'appel en élévation frontale-oblique — boiseries sombres verticales, estrade haute de `JOLG` au centre (`y = 955`), longue table de transfert traversant le premier plan (`x 150–865, y = 1090`), rayons obliques + `m.dust`.
- **Props NB3 :**
  - `gavel_block.png` `(540, 885)`, `w = 195 px`, levé haut puis **abattu lourdement** sur `b17@حكمات` (61,03 s).
  - `parcelle.png` (`w = 225 px`) : posée côté `BEK` `(345, 1020)`, **glisse lentement le long de la table vers `INS`** `(690, 1020)` entre `b17@تسلمها` (61,35 s) et `b17@ومصاريف` (62,75 s) — **jamais vers `MED`, et sans remise de clés !** *(Vert ≈ 2,1 % < 5 %.)*
- **Personnages GRANDS & animés :**
  - `JOLG` (estrade centre `x = 535, y = 1030, s = 1.00, facing = -1`, robe) : abat le marteau `gavel_block.png` sur `b17@حكمات` (61,03 s), puis **désigne fermement la droite (`INS`)** en se tournant `facing = 1` à `b17@للـInsolvenzverwalter` (61,72 s), `expr: "focused"`.
  - `BEK` (**tenue civile `casual`**, plan moyen rapproché gauche **`x = 245, y = 1275, s = 1.12, facing = 1`**) : **recule sous le choc** (`x 275 → 225`) au coup de marteau (`expr: "shock" → "worried"`), deux mains levées crispées vers le buste, `look2` suit avec effroi `parcelle.png` qui s'éloigne puis baisse les yeux sur les 3 piles de frais.
  - `INS` (plan moyen droite `x = 775, y = 1265, s = 0.98, facing = -1`, suit) : buste redressé, se penche légèrement (`torsoLean: -7`) vers `parcelle.png` qui glisse vers son côté, `expr: "focused"`.
- **Micro-détails rythmiques (musique) :**
  1. `b17@لـHamm` (60,30 s) : arc jaune retour `Karlsruhe → Hamm` + `folioFlip` `2025 → 2026`.
  2. `b17@حكمات` (61,03 s) : **double onde de choc `m.ripple`** du marteau + `c.shake(15, 0.40)`.
  3. `b17@تسلمها` (61,35 s) : fins **traits de frottement/glisse** derrière `parcelle.png` sur la table en bois.
  4. `b17@ومصاريف` (62,75 s) : **3 piles épaisses de dossiers (`1`, `2`, `3` = frais des 3 instances) tombent l'une sur l'autre `1-2-3`** (`+0 / +0,20 / +0,40 s`) devant `BEK` `(355, 1085)` avec nuages de poussière à chaque choc !
- **Caméra :** `{ s: 1.0, cx: 520, cy: 905 }` ; `c.kick("b17@حكمات", 0.08)` ; `c.kick("b17@ومصاريف", 0.05)` ; `c.kick("b17@محاكم", 0.05)`.

#### Scène 19 — `Revision` non admise · Statut non définitif (`b18` · `63,73 → 66,44 s`)
- **Voix (`b18`) :** `الـRevision ما تقبلاتش، وما باينش واش نهائي.`
- **RÈGLE ABSOLUE VÉRITÉ :** *Rechtskraft* **NON ÉTABLIE** — **JAMAIS** de tampon définitif / *rechtskräftig*, **JAMAIS** de remise de clés, **JAMAIS** le motif interdit feuille + loupe + tampon vide + `?`.
- **Transition d'entrée :** `cut` calme et suspendu (ralentissement net après l'impact de Sc. 18).
- **Repère écran unique (`c.hud`) :** **`نهائي؟`** (`مازال ما باينش`, carte sobre gris clair bordure pointillée, `63,73 → 66,44 s`, **2,71 s**).
- **Décor complet :** table de bois épurée sur fond papier hachuré brumeux léger + ombre allongée suspendue + faisceau vertical neutre (`m.dust` quasi immobile).
- **Props NB3 :** `cadastre_map.png` centré `(520, 935)`, `w = 430 px` + `parcelle.png` `(520, 880)`, `w = 240 px` flottant **en légère lévitation figée** entre les deux parties, entouré par **`X.aides.bornes4(..., openDashed = true)`** : **4 bornes jaunes en pointillés OUVERTS qui respirent sans jamais se refermer !** *(Vert ≈ 2,4 % < 5 %.)*
- **Personnages GRANDS & animés :**
  - `BEK` (tenue civile `casual`, gauche `x = 245, y = 1265, s = 1.02, facing = 1`) : bras serrés près d'elle, `expr: "worried"`, clignement lent `blink`, regard `look2` suspendu sur la parcelle en pointillés.
  - `INS` (droite `x = 780, y = 1265, s = 1.02, facing = -1`, suit) : **bras avant tendu arrêté net à `~75 px` de la parcelle — SA MAIN NE LA TOUCHE PAS !** Léger flottement d'attente, `expr: "neutral"`.
- **Micro-détails rythmiques (musique) :**
  1. `b18@تقبلاتش` (64,51 s) : petite chemise grise au trait en coin bas-centre se referme proprement avec un trait simple noir `✗`.
  2. `63,73 → 66,44 s` : **pointillés ouverts (`stroke-dashoffset` lent)** tournant autour des 4 bornes foncières sans boucle complète fermée.
  3. `b18@باينش` (65,15 s) : les 4 coins jaunes s'écartent de `+10 px` puis reviennent (`respiration` d'incertitude).
  4. `b18@نهائي` (65,70 s) : léger `pulse` sobre de la pastille **`نهائي؟`**.
- **Caméra :** `BASE` quasi immobile avec micro-respiration suspendue (`s: 1.0 → 1.02`).

#### Scène 20 — Règle médecin 1 : le `BGH` n'a PAS donné de feu vert (`b19` · `66,44 → 69,22 s`)
- **Voix (`b19`) :** `الـBGH ما عطاتش الضو الأخضر: أي طبيب ممنوع يقبل.`
- **Scope :** **médecin uniquement**, tiré directement de `BGH IV ZR 93/24` (règle générale → **`MEDG` générique**, jamais `MED` !).
- **Transition d'entrée :** `swipe` diagonal jaune vif (`0,30 s`).
- **Repère écran unique (`c.hud`) :** **`§ 32 BO-Ä`** (`منع الكادوات على الطبيب`, jaune `#F8CE4E`, `66,44 → 69,22 s`, **2,78 s**).
- **Décor complet :** `D.murRegle` (boiserie de conseil médical + bande hachurée diagonale jaune-gris dans les marges + bureau de consultation au bas-plan `y = 1135`).
- **Props NB3 :**
  - `stethoscope_badge.png` `(710, 620)`, `w = 210 px`, `pop` solennel sur `b19@طبيب` (68,14 s).
  - `contract.png` `(695, 965)`, `w = 265 px`, présenté incliné à droite comme offre/avantage de patient.
  - `stamp.png` `(705, 845)`, `w = 210 px`, **`slam` encre noire `#1C1A1C`** (zéro rouge !) sur `contract.png` à `b19@ممنوع` (68,42 s), laissant une **grosse croix noire `✗` nette**.
- **Personnage GRAND & animé :**
  - `MEDG` (médecin générique féminine en blouse `coat`, gros plan buste/moyen gauche **`x = 345, y = 1275, s = 1.18, facing = 1`**) : ébauche d'abord un geste de la main vers `contract.png` (`b19@الـBGH` `66,43 s`), **se fige et lève franchement la paume droite en signe STOP** sur `b19@الأخضر` (67,59 s), **secoue fermement la tête** (`headTilt: -10 → +10 → 0`), `expr: "focused"`, sourcils décidés, regard `look2` franc vers le spectateur à `b19@يقبل` (68,74 s).
- **Micro-détails rythmiques (musique) :**
  1. `b19@الأخضر` (67,59 s) : 4 traits radiaux d'arrêt net jaillissent autour de la paume levée de `MEDG` + `c.kick(0.06)`.
  2. `b19@طبيب` (68,14 s) : reflet `glint` brillant sur le médaillon jaune de `stethoscope_badge.png`.
  3. `b19@ممنوع` (68,42 s) : **tampon `✗` noir `#1C1A1C` + onde de choc `m.ripple`** + `c.shake(12, 0.30)`.
  4. `66,44 → 69,22 s` : micro-formes `m.shapes` sobres flottant dans les bords supérieurs.
- **Caméra :** `{ s: 1.0, cx: 525, cy: 905 }` → léger zoom `s: 1.09` sur `b19@ممنوع`.

#### Scène 21 — Règle médecin 2 : `100.000 €` en NRW & risque `Approbation` (`b20` · `69,22 → 72,53 s`)
- **Voix (`b20`) :** `فـNRW، غرامة حتى لـ100 ألف أورو، ويقدر يخسر الـApprobation.`
- **Transition d'entrée :** `cut` sec (même décor `D.murRegle`, plan symétrique fort).
- **Repère écran unique (`c.hud`) :**
  - `69,22 → 71,24 s` (**2,02 s**) : **`≤ 100.000 €`** (`غرامة تأديبية · NRW`, jaune `#F8CE4E`).
  - `b20@يخسر` (71,24) → `72,53 s` (**1,30 s**) : **`Approbation`** (`خطر سحب رخصة الطب`, jaune `#F8CE4E` bordure noire épaisse).
- **Décor complet :** `D.murRegle` + deux grands socles/colonnes dessinés à gauche (`x = 270`) et à droite (`x = 760`) portant l'amende potentielle et la licence + rayons discrets `m.rays` au centre.
- **Props NB3 :**
  - **`cash.png`** `(280, 815)`, `w = 280 px` — **UNIQUEMENT l'amende ordinale potentielle `≤ 100.000 €` en NRW (jamais un paiement de patient !)** — tombe lourdement `slam` sur `b20@غرامة` (`69,53 s`, avec flèche courbe noire partant vers l'extérieur = amende à payer).
  - **`diploma.png`** `(755, 815)`, `w = 275 px` — `pop` puis **une fissure en zigzag à l'encre noire se trace en travers** et le diplôme **penche dangereusement (`rot: 0° → +16°`)** sur `b20@يخسر` (`71,23 s`, **sans** disparaître complètement : c'est un *risque* potentiel `ويقدر يخسر`, pas une sanction prononcée sur `MED` !).
- **Personnage GRAND & animé :**
  - `MEDG` (médecin générique féminine en `coat`, plan moyen-buste central **`x = 520, y = 1280, s = 1.16`**) : `expr: "worried" → "shock"`, **tourne la tête et le buste à gauche** (`facing = -1, look2: gauche`) quand `cash.png` tombe sur `b20@غرامة` (69,54 s), recule légèrement les épaules ; puis **tourne vivement la tête à droite** (`facing = 1, look2: droite`, `sweat: true`, main gauche portée au col) quand `diploma.png` se fissure et bascule sur `b20@يخسر` (71,24 s).
- **Micro-détails rythmiques (musique) :**
  1. `b20@غرامة` (69,54 s) : impact `m.ripple` + poussière sous `cash.png` + `c.shake(10, 0.25)`.
  2. `b20@أورو` (70,64 s) : reflet `glint` brillant sur **`≤ 100.000 €`**.
  3. `b20@يخسر` (71,24 s) : **fissure zigzag noire tracée en direct** (`stroke-dashoffset`) sur `diploma.png` + 4 micro-éclats d'encre.
  4. `b20@Approbation` (71,51 s) : oscillation pendulaire nerveuse de `diploma.png` penché (`+14° ↔ +18°`) + `c.kick(0.06)`.
- **Caméra :** `{ s: 1.0, cx: 525, cy: 905 }` → léger resserrement `s: 1.08` sur `b20@Approbation` (fournit un point de départ parfait pour le dézoom de l'affiche finale !).

#### Scène 22 — Affiche-résumé finale + appel à commenter ÉCRIT (`story.js` · `72,53 → 78,13 s` · `hold: 5,6 s`, `view: false`)
- **Voix :** aucune (musique apaisée qui se conclut à `77,85 s`).
- **Mécanisme `st.summary(...)` :**
  - `at: "b20@end+0.3"` (`72,53 s`), `in: "cut"`, `dezoomAt: 72,65`, `dezoomDur: 1.85` (part de Sc. 21 plein écran et recule jusqu'à la grille entière).
  - **Grille de 20 vignettes numérotées RTL** *(toutes les scènes sauf Sc. 3 intro `summary: false`)* : **`cols: 5`, 4 lignes**, `side: 92`, `gap: 8`, `top: 345`, `crop: [280, 1260]`.
  - *Calcul exact de sécurité Instagram :* largeur vignette `cw = (1080 − 184 − 80) / 5 = 163,2 px` · `k = 0,151` · hauteur `ch = 980 × 0,151 = 148 px` · bas de la 4e ligne = `345 + 4 × 148 + 3 × 8 =` **`961 px` < `980 px` !** → **0 pixel de grille dans la colonne boutons Instagram (`X > 915, Y 980–1650`) !**
- **En-tête (`X 92–988, Y 252–330`) :**
  - Ruban jaune-blanc `AKTE 10 · الأرض للطبيب` à gauche-centre `(395, 292)`.
  - Badge discret `AKTE 11 · قريبا` à droite `(835, 292)`.
- **Carte d'appel à commenter — ÉCRITE UNIQUEMENT (jamais dite à l'oral) :**
  - `fade` + `pop` à `74,55 s`, centrée dans la zone sûre **`X = 115..885, Y = 1045..1295`** (bien à gauche de `X = 915` et bien au-dessus de `Y = 1630` !), fond blanc, bordure `#1C1A1C`, ruban jaune de scotch en haut :
    - Ligne 1 (`Lalezar 52 px`, `#1C1A1C`, RTL) : **`واش متافق مع هاد الحكم؟`**
    - Ligne 2 (`Plex Arabic Bold 38 px`, `#1C1A1C`, surligneur jaune, RTL) : **`كتب ليا رأيك فالكومنتير`**
  - Flèche courbe dessinée au trait (`stroke-dashoffset` à `75,20 s`, petit rebond horizontal doux) partant de `X = 875, Y = 1185` vers le bouton commentaire Instagram (`X = 925, Y = 1235`, sans aucun texte dans la zone rouge).

---

## 6. Table de vérification de tous les repères `bN@mot` / `iN@mot`

Tous présents mot pour mot dans `beats.js`, **zéro repère purement numérique** :

- `b1` : `b1@أرض` (0,15) · `b1@ألف` (0,70) · `b1@هكتار` (1,76) · `b1@خلاها` (2,08) · `b1@لطبيبو` (2,68)
- `b2` : `b2@طبيب` (3,15) · `b2@أقل` (3,75) · `b2@عام` (4,17) · `b2@Vermächtnis` (4,40) · `b2@والـBGH` (5,08) · `b2@رفضات` (5,49) · `b2@تبطلو` (5,81)
- `i1` : `i1@ياسين` (6,78) · `i1@فألمانيا` (7,38)
- `i3` : `i3@دير` (12,49) · `i3@abonne` (13,19)
- `b3` : `b3@فلاح` (15,44) · `b3@متقاعد` (15,72) · `b3@مزيود` (16,08) · `b3@بلا` (16,77) · `b3@ولاد` (17,51) · `b3@مريض` (17,78)
- `b4` : `b4@خاب` (18,17) · `b4@فعائلتو` (18,68) · `b4@رفض` (19,09) · `b4@Heim` (19,32) · `b4@فالفيرما` (20,28)
- `b5` : `b5@ومعاه` (20,84) · `b5@السيدة` (21,17) · `b5@كتهلا` (21,81) · `b5@فالدار` (22,36) · `b5@من` (23,13)
- `b6` : `b6@فربيع` (23,71) · `b6@جاه` (24,30) · `b6@Hausarzt` (24,54) · `b6@جديد` (24,99) · `b6@صداقة` (25,50) · `b6@قديمة` (25,82)
- `b7` : `b7@cabinet` (27,43) · `b7@سناو` (28,25) · `b7@Erbvertrag` (28,52) · `b7@النوطير` (29,34)
- `b8` : `b8@وعد` (29,86) · `b8@خدمات` (30,37) · `b8@زيارات` (30,69) · `b8@تيليفون` (31,06) · `b8@الليل` (31,47) · `b8@أوراق` (32,29) · `b8@وPatientenverfügung` (32,61)
- `b9` : `b9@هكتار` (34,17) · `b9@واخا` (34,49) · `b9@يموت` (34,77) · `b9@دغيا` (35,04) · `b9@كبير` (35,59)
- `b10` : `b10@هكتار` (36,58) · `b10@وبنتها` (37,17) · `b10@Alleinerbin` (37,86)
- `b11` : `b11@end` (40,52) *(+ `EXTRA 3,50 s` → `44,02 s` ; `b12` démarre à `44,44 s`)*
- `b12` : `b12@المفاجأة` (45,09) · `b12@faillite` (46,14)
- `b13` : `b13@ماشي` (46,70) · `b13@الـInsolvenzverwalter` (47,16) · `b13@طلب` (48,56) · `b13@للـcréanciers` (49,11)
- `b14` : `b14@Bielefeld` (50,76) · `b14@OLG` (51,40) · `b14@Hamm` (51,63) · `b14@رفضو` (51,91) · `b14@كتمنع` (52,87)
- `b15` : `b15@BGH` (54,12) · `b15@Karlsruhe` (54,35) · `b15@قلبات` (54,85) · `b15@للطبيب` (55,81) · `b15@للمريض` (56,45)
- `b16` : `b16@Seul` (56,93) · `b16@Parlement` (57,39) · `b16@limiter` (58,17) · `b16@Testierfreiheit` (58,77)
- `b17` : `b17@لـHamm` (60,30) · `b17@حكمات` (61,03) · `b17@تسلمها` (61,35) · `b17@للـInsolvenzverwalter` (61,72) · `b17@ومصاريف` (62,75) · `b17@محاكم` (63,30)
- `b18` : `b18@تقبلاتش` (64,51) · `b18@باينش` (65,15) · `b18@نهائي` (65,70)
- `b19` : `b19@الـBGH` (66,44) · `b19@الأخضر` (67,59) · `b19@طبيب` (68,14) · `b19@ممنوع` (68,42) · `b19@يقبل` (68,74)
- `b20` : `b20@غرامة` (69,54) · `b20@أورو` (70,64) · `b20@يخسر` (71,24) · `b20@Approbation` (71,51) · `b20@end` (72,23)
