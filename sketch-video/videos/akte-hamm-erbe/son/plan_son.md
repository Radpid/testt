# AKTE 10 — « الأرض للطبيب » — PLAN SON (aucune génération avant la voix)

Histoire unique : *Hausarzt* (médecin de famille) & parcelle agricole de **2,3 ha** (**~250.000 €** estimés) — `BGH, 02.07.2025 – IV ZR 93/24` + `OLG Hamm, 03.02.2026 – 10 U 14/24`.

À exécuter **APRÈS** le montage de la voix réelle (`montage_voix.py` → `timings.js` final). Tous les bruitages et sections musicales sont calés sur les repères exacts `bN@mot` / `iN@mot` de `storyboard.md` (aucun repère purement numérique) : tout se recale automatiquement quand la vraie voix remplace le minutage **PROVISOIRE** (`72,53 s` à ×1,3 ; `78,13 s` avec affiche `5,6 s` ; projection `~83,9 s` à ×1,2).

**Aucune génération audio maintenant** (pas de `sons.py`, `musique.py` ni `mixage.py`).

---

## 1. Principes & signatures sonores (100 % foley naturel, zéro son IA)

- **Bruitages = vrais bruits physiques de la scène, rien d'autre.**
  - **STRICTEMENT INTERDITS :** pop, whoosh, swoosh, ding, chime, buzzer, « reveal », swell, boom, sub drop, riser, souffle de transition, clic d'interface synthétique, **vibreur de téléphone** (interdit depuis AKTE 05 — sur `phone_night.png` en Sc. 9, utiliser uniquement un combiné/boîtier posé et décroché sur du bois + tic-tac feutré de réveil mécanique !), **bip de moniteur ECG / ligne plate** (aucun hôpital dans cet épisode !).
- **Cinq familles de matières physiques propres à AKTE 10 :**
  1. **Papier cadastral, folios datés & dossier notarié (`P1–P4`) :** grand plan plié qu'on déplie sur bois (`P1`, panoramique traversant `L→R`), feuillet d'acte tourné sec lors des bascules d'années `1985→2015→2016→2018→2019→2021→2024→2025→2026` (`P2`), liasse de factures froissées qui jaillit d'une mallette (`P3`), parchemin épais qui craque (`P4`, `Approbation`).
  2. **Ferme & quotidien chaleureux (`F1–F4`) :** brise douce d'herbes/feuillage de campagne (`F1`), pas lents sur gravier de cour (`F2`), tasse en céramique posée délicatement sur soucoupe/plateau bois (`F3`), porte en bois de maison et parquet ancien (`F4`).
  3. **Cabinet, plume notariale & horloge (`C1–C5`) :** pas fermes sur linoléum + fermoir de mallette médicale en cuir (`C1`), porte vitrée de cabinet (`C2`), plume-encre grattant un papier épais (`C3`), sceau de cire pressé ferme sur ruban (`C4`), horloge mécanique à balancier en bois qui ralentit puis s'arrête sur un dernier « tic » net en Sc. 12 (`C5`, synthétisé au tick exact partagé avec l'animation visuelle).
  4. **Tribunaux & pierres (`T1–T5`) :** bornes/piquets bois-pierre tapés en série `1-2-3-4` sur la table cadastrale (`T1`), marteau de juge en bois frappé sur son socle (`T2a` sec 2024, `T2b` lourd grave 2026), tampon encreur bois sur carton (`T3`), ciseaux métalliques secs tranchant un ruban de tissu (`T4`, retournement BGH 2025), pas sur dalles de pierre résonantes (`T5`).
  5. **Faillite & sanction ordinale (`S1–S3`) :** gros fermoir de sacoche cuir qui lâche / éclate ouvert (`S1`), 3 piles de dossiers épaisses posées l'une après l'autre (`S2`, frais des 3 instances `1-2-3`), liasse épaisse de billets / poids métallique posé net sur bois (`S3`, amende potentielle `100.000 €` en Sc. 21 uniquement).
- **Stéréo & niveaux (`SKILL.md` § Son, voix masterisée à −15 LUFS) :**
  - Voix strictement au **centre (`C`)**, toujours **≥ 9 dB au-dessus du fond** sur chaque phrase.
  - Bruitages stéréo (`L` / `CL` / `C` / `CR` / `R` / traversées `L→R` et `R→L`) alignés sur la position des objets dans `storyboard.md` ; accents clés (marteau, tampon, ciseaux, mallette, bornes) à **−10 à −13 dB** sous la voix (+3 dB d'accent relatif) ; gestes (papier, pas, plume, tasse) à **−17 à −23 dB** ; ambiances larges à **−31 à −37 dB**.
  - **Zéro voix / murmure / rire / cloche d'église** dans les bruitages.
- **Note de production future (ElevenLabs `sound-generation`) :** requêtes ≥ `0,5 s`, max 4 en parallèle, suffixe obligatoire : *« Realistic foley recording, close microphone, dry room. No music, no whoosh, no synth, no voices. »*, suivies d'un passage bout à bout dans **Scribe (`tag_audio_events=true`)** pour régénérer tout son suspect. Mixage final : `loudnorm` 2 passes **−14 LUFS**, crête **−1,5 dB**, AAC 256 kb/s stéréo.

---

## 2. Frise musicale (ElevenLabs Music `/v1/music` — recomposer sur `timings.js` final)

**Instrumentation unique à AKTE 10 :** piano droit feutré + cordes **pizzicato** graves (contrebasse/violoncelle) + **violoncelle solo** chaleureux aux passages humains/ruraux ; aucune percussion électronique, aucun synthé, aucun *riser* IA. Niveau moyen **≈ −23 dBFS** (−7 à −9 dB sous la voix), **SILENCE TOTAL (`−∞ dB`) sur la scène muette du décès (`40,52 → 44,39 s`)**.

| Section | Repères (`timings.js` prov. ×1,3) | Durée prov. | Tempo / pulsation | Atmosphère & instruments | Micro-accents calés sur l'image |
|---|---|---|---|---|---|
| **M1 · Accroche tension** | `0,00` → `i1` (6,55 s) | 6,55 s | 108 BPM | Pizzicato grave sec + accord piano tendu retenu (intrigue immédiate, pas sombre-horreur). | Appui sec sur `b1@أرض` (0,15), `b1@تقريبا` (1,21), rupture courte suspendue avant `b2@رفضات` (5,49). |
| **M2 · Intro Yassine** | `i1` (6,55 s) → `b3` (15,44 s) | 8,89 s | 104 BPM | Piano droit léger et accueillant + pulsation douce régulière en pizzicato clair. | Note claire légère sur `i3@abonne` (13,19), décrescendo doux sur `15,02 → 15,44`. |
| **M3 · La ferme & ~1985** | `b3` (15,44 s) → `b6` (23,71 s) | 8,27 s | 82 BPM | **Violoncelle solo doux et humain** + nappes de piano lent (chaleur rurale, solitude digne, tendresse du thé). | Léger pincement triste en `b4@رفض` (19,09), accord majeur chaleureux à l'arrivée du thé `b5@كتهلا` (21,81). |
| **M4 · Printemps 2015 & Contrat** | `b6` (23,71 s) → `b11` (39,05 s) | 15,34 s | 100 BPM | Pizzicato mesuré qui reprend (comme un pas feutré / tic-tac régulier) + arpège piano précis et légèrement mystérieux. | Légère montée en `b7@cabinet` (27,43), pulsation 1-2-3-4 sur les 4 bornes en `b9` (`33,66 → 35,32`), apaisement bref en `b10@Alleinerbin` (37,86). |
| **M5 · Bascule décès** | `b11` (39,05 s) → `b11@end` (40,52 s) | 1,47 s | *ritardando* | Seule note grave tenue au violoncelle qui s'éteint en fondu naturel (`fade-out` complet à `40,52 s`). | *(Aucun instrument après `40,52 s`.)* |
| **SILENCE ABSOLU** | `b11@end` (40,52 s) → `b12-0.05` (44,39 s) | **3,87 s** | — | **SILENCE MUSICAL TOTAL (`−∞ dB`).** Seule l'horloge ralentit et se coupe net à `40,97 s`, suivie d'un vrai silence jusqu'à `44,39 s`. | Arrêt net de l'horloge + gel de la feuille à `b11@end+0.45` (40,97 s). |
| **M6 · Twist faillite** | `b12` (44,44 s) → `b14` (50,21 s) | 5,77 s | 112 BPM | Attaque sèche **staccato** : piano grave + contrebasse pizzicato nerveuse (surprise financière, entrée ferme de l'administrateur). | Forte attaque sur `b12@المفاجأة` (45,09) et `b12@faillite` (46,14), marche basse scandée sur `b13@Insolvenzverwalter` (47,16). |
| **M7 · Match des 3 instances** | `b14` (50,21 s) → `b19` (66,44 s) | 16,23 s | 114 BPM → suspendu | Montée rythmique architecturale (pizzicati croisés + violoncelle tendu) : bas puis brusque éclaircie solennelle sur le **BGH** (`b15–b16`), puis retour grave et lourd à **OLG Hamm 2026** (`b17`), accord **ouvert non résolu** (quinte/seconde suspendue) sur `b18`. | Chute grave `b14@رفضو` (51,91), renversement ample `b15@قلبات` (54,85), accord solennel `b16@Parlement` (57,39), coup lourd `b17@حكمات` (61,03), note suspendue `b18@نهائي` (65,70). |
| **M8 · Règle finale & Affiche** | `b19` (66,44 s) → fin (`78,13 s`) | 11,69 s | 96 BPM | Piano ferme, sobre et incisif + violoncelle grave (avertissement clair, zéro panique mélodramatique), puis motif pizzicato apaisé qui accompagne le dézoom de l'affiche finale (`72,53 → 78,13 s`) et se clôt sur une note nette à `77,85 s`. | Coup d'arrêt net `b19@الأخضر` (67,59), accent grave `b20@ألف` (70,41) et `b20@Approbation` (71,51), détente fluide à `72,53 s`. |

*(Rappel : au moment d'appeler `/v1/music`, fusionner M5 dans la queue de M4 et découper/muter proprement la piste dans `mixage.py` entre `b11@end` et `b12-0.05` afin que chaque section demandée à ElevenLabs Music respecte `≥ 3 s`.)*

---

## 3. Bruitages détaillés, scène par scène (alignés sur les micro-détails visuels)

Colonnes : `Pan` = stéréo (`L` gauche, `CL` centre-gauche, `C` centre, `CR` centre-droit, `R` droite, `L→R` / `R→L` traversée) · `Niv.` = dB relatifs sous la voix.

### PARTIE 1 (`scenes-1.js` · `0,00 → 20,84 s`)

#### Scène 1 — Accroche 1 : Parcelle `2,3 ha` / `~250.000 €` (`b1` · `0,00 → 3,15 s`)
| repère | inst. prov. | micro-détail visuel synchronisé | bruitage naturel | pan | niv. |
|---|---|---|---|---|---|
| `0` → `i1` | 0,00 | fond table d'archives | air calme très léger de pièce bois | `L+R` | −36 |
| `0` | 0,00 | dépliage initial de `cadastre_map.png` | grand plan cadastral cartonné déplié sur bois (`P1`) | `L→R` | −14 |
| `b1@أرض` | 0,15 | `parcelle.png` surgit + herbes ondulent | bruissement sec bref d'herbe/papier épais | `C` | −20 |
| `b1@ألف` | 0,70 | surlignage jaune `~250.000 €` + glint | trait appuyé de feutre surligneur sur papier | `C` | −17 |
| `b1@هكتار` | 1,76 | 4 bornes jaunes tombent `1-2-3-4` (`+0 / +0,09 / +0,18 / +0,27`) | 4 petits claquements bois sec en cascade (`T1`) | `CL→CR` | −15 |
| `b1@لطبيبو` | 2,68 | `MED` s'avance d'un pas léger et incline la tête | un pas net sur parquet + léger froissement de blouse | `CR` | −21 |

#### Scène 2 — Accroche 2 : Moins d'un an… et le `BGH` refuse d'annuler (`b2` · `3,15 → 6,55 s`)
| repère | inst. prov. | micro-détail visuel synchronisé | bruitage naturel | pan | niv. |
|---|---|---|---|---|---|
| `b2` | 3,15 | pliage de dossier vers Sc. 2 (`deed_scroll.png` glisse) | page d'acte épaisse glissée sur bois (`P2`) | `R→L` | −16 |
| `b2@أقل` | 3,75 | arc de cadran minimal `< 12` qui se remplit à 80 % puis claque | déclic sec discret de molette mécanique / ruban de tissu | `CL` | −22 |
| `b2@Vermächtnis` | 4,40 | sceau de cire pressé + petits éclats d'encre | sceau de cire appuyé sur papier cartonné (`C4`) | `C` | −15 |
| `b2@رفضات` | 5,49 | `JBGH` bloque `stamp.png` en plein vol + onde de choc | main gantée/bois stoppant net un tampon encreur (`T3` retenu) | `CR` | −11 |
| `b2@تبطلو` | 5,81 | `MED` recule surpris | pas arrière bref sur pierre (`T5`) | `CL` | −20 |

#### Scène 3 — Intro Yassine (`i1–i3` · `6,55 → 15,44 s`)
| repère | inst. prov. | micro-détail visuel synchronisé | bruitage naturel | pan | niv. |
|---|---|---|---|---|---|
| `i1` | 6,55 | photo cadrée posée sur `cadastre_map.png` | grand plan lissé à la paume sur une table (`P1` doux) | `C` | −18 |
| `i1@ياسين` | 6,78 | tracé manuscrit du ruban `Yassine` | coup de feutre rapide et souple sur papier | `C` | −23 |
| `i3@دير` | 12,49 | pop du cœur jaune `j'aime` + micro-éclats | petit tapotement du bout du doigt sur bristol | `CL` | −20 |
| `i3@abonne` | 13,19 | clic du bouton `abonne` | déclic mécanique léger de stylo rétractable | `CR` | −19 |

#### Scène 4 — La ferme en NRW · Agriculteur né en 1937 (`b3` · `15,44 → 18,17 s`)
| repère | inst. prov. | micro-détail visuel synchronisé | bruitage naturel | pan | niv. |
|---|---|---|---|---|---|
| `b3` | 15,44 | transition dossier vers la cour de ferme | dépliage de plan papier (`P1` doux) | `L→R` | −16 |
| `b3` → `b5` | 15,44 | oiseaux lointains + herbes qui ondulent + fumée cheminée | brise douce dans des feuillages ruraux, très loin (`F1`) | `L+R` | −32 |
| `b3@فلاح` → `b3@مزيود` | 15,44 | 3 pas lents de `PAT1` (`Pose.walk`) + poussière de pas | 3 pas posés sur gravier de cour de ferme (`F2`) | `L→CL` | −18 |
| `b3@ولاد` | 17,51 | branche/feuille qui se détache devant la ferme | très léger souffle de feuilles sèches | `CR` | −25 |
| `b3@مريض` | 17,78 | `PAT1` s'arrête, main posée sur la hanche, souffle | léger bruissement de pull en laine | `CL` | −24 |

#### Scène 5 — Déçu par sa famille, il refuse le `Heim` (`b4` · `18,17 → 20,84 s`)
| repère | inst. prov. | micro-détail visuel synchronisé | bruitage naturel | pan | niv. |
|---|---|---|---|---|---|
| `b4@فعائلتو` | 18,68 | silhouettes familiales grises qui s'éloignent à gauche | pas feutrés qui s'éloignent sur gravier (`F2` bas) | `CL→L` | −23 |
| `b4@رفض` | 19,09 | panneau `Heim` tombe à droite dans le sol | poteau en bois planté d'un coup sec | `CR` | −15 |
| `b4@Heim` | 19,32 | double trait noir qui barre `Heim` + `PAT1` secoue la tête | 2 coups de crayon graphite appuyés en croix | `CR` | −13 |
| `b4@فالفيرما` | 20,28 | `PAT1` se retourne et plante le pied devant `farmhouse.png` | un pas ferme sur bois de perron (`F4`) | `CL` | −19 |

---

### PARTIE 2 (`scenes-2.js` · `20,84 → 39,05 s`)

#### Scène 6 — La dame qui s'occupe de lui depuis ~1985 (`b5` · `20,84 → 23,71 s`)
| repère | inst. prov. | micro-détail visuel synchronisé | bruitage naturel | pan | niv. |
|---|---|---|---|---|---|
| `b5` | 20,84 | entrée dans la cuisine en bois de la ferme | porte intérieure bois ouverte doucement (`F4`) | `R→C` | −19 |
| `b5@السيدة` | 21,17 | `BEK` (tenue civile) marche `Pose.walk` vers la table | 3 pas doux sur plancher en bois (`F4`) | `R→CR` | −20 |
| `b5@كتهلا` | 21,81 | `teacup_tray.png` fumant posé devant `PAT1` | tasse en céramique posée sur soucoupe et plateau bois (`F3`) | `C` | −14 |
| `b5@من` | 23,13 | repère `~1985` souligné + volutes de vapeur | trait doux de crayon sur papier chaud | `C` | −23 |

#### Scène 7 — Printemps 2015 : le nouveau `Hausarzt` (`b6` · `23,71 → 26,56 s`)
| repère | inst. prov. | micro-détail visuel synchronisé | bruitage naturel | pan | niv. |
|---|---|---|---|---|---|
| `b6` | 23,71 | folio daté qui bascule `~1985 → 2015` | 2 feuillets cartonnés feuilletés vite (`P2`) | `L→R` | −15 |
| `b6@جاه` | 24,30 | `MED` marche vif `Pose.walk` depuis la droite | 3 pas dynamiques sur gravier/pierre (`C1`) | `R→CR` | −18 |
| `b6@Hausarzt` | 24,54 | `stethoscope_badge.png` surgit + glint jaune | petit cliquetis métallique discret de stéthoscope | `CR` | −16 |
| `b6@جديد` | 24,99 | `MED` pose sa mallette médicale à côté de lui | fermoir cuir de sacoche de médecin qui claque (`C1`) | `CR` | −19 |
| `b6@قديمة` | 25,82 | ligne pointillée neutre se trace entre `PAT1` et `MED` | petits pointillés secs de stylo feutre sur papier | `C` | −22 |

#### Scène 8 — 22.01.2016 : signature de l'`Erbvertrag` au cabinet (`b7` · `26,56 → 29,86 s`)
| repère | inst. prov. | micro-détail visuel synchronisé | bruitage naturel | pan | niv. |
|---|---|---|---|---|---|
| `b7` | 26,56 | folio daté `2015 → 2016` + transition vers cabinet | feuillet cartonné tourné (`P2`) + porte de cabinet qui se referme (`C2`) | `L→R` | −15 |
| `b7` → `b11` | 26,56 | lampe suspendue calme dans le cabinet | silence de bureau/cabinet feutré | `L+R` | −37 |
| `b7@cabinet` | 27,43 | `NOT` pose l'épais `deed_scroll.png` sur la table d'examen/bureau | gros dossier cartonné posé à plat sur table bois | `C` | −14 |
| `b7@سناو` | 28,25 | plume traçant la signature en direct (`stroke-dashoffset`) | grattement réaliste de plume-encre sur papier épais (`C3`) | `CL→C` | −13 |
| `b7@النوطير` | 29,34 | `NOT` presse le sceau de cire jaune + éclats | pression ferme de sceau de cire sur ruban (`C4`) | `CR` | −13 |

#### Scène 9 — Les 10 services promis par le médecin (`b8` · `29,86 → 33,66 s`)
*(Rappel strict : **ZÉRO vibreur de téléphone** ni sonnerie synthétique !)*
| repère | inst. prov. | micro-détail visuel synchronisé | bruitage naturel | pan | niv. |
|---|---|---|---|---|---|
| `b8@وعد` | 29,86 | compteur `1 → 10` feuillette sur `contract.png` | rapide effeuillage de pages fines (`P2` doux) | `CL` | −19 |
| `b8@زيارات` | 30,69 | icône visite à domicile + porte qui apparaît | 2 légers coups toqués sur une porte en bois | `L` | −15 |
| `b8@تيليفون` | 31,06 | `phone_night.png` s'illumine sous la lune + `MED` décroche | boîtier de téléphone pris en main sur table de nuit bois (aucun vibreur !) | `C` | −14 |
| `b8@الليل` | 31,47 | croissant de lune qui oscille + aiguille nuit | 2 « tic-tac » discrets de réveil mécanique de chevet (`C5` doux) | `CR` | −21 |
| `b8@أوراق` | 32,29 | liasse courrier + feuille `Patientenverfügung` | froissement net d'enveloppe + signature rapide plume (`C3`) | `CR` | −16 |

#### Scène 10 — Legs `2,3 ha` (`Vermächtnis`) & clause de décès rapide (`b9` · `33,66 → 35,98 s`)
| repère | inst. prov. | micro-détail visuel synchronisé | bruitage naturel | pan | niv. |
|---|---|---|---|---|---|
| `b9` | 33,66 | dépliage en oblique de `cadastre_map.png` | plan cadastral déplié sec (`P1`) | `L→R` | −15 |
| `b9@هكتار` | 34,17 | 4 bornes jaunes tombent `1-2-3-4` autour de `parcelle.png` | 4 impacts secs bois/pierre en rythme (`T1`) | `CL→CR` | −13 |
| `b9@دغيا` | 35,04 | sablier retourné dont le sable file vite (clause décès rapide) | léger chuintement réel de sable fin dans un sablier en verre | `CL` | −19 |
| `b9@كبير` | 35,59 | badge bascule sur `Vermächtnis` + glint jaune | trait ferme de surligneur feutre sur papier | `C` | −16 |

#### Scène 11 — Le reste `~3,3 ha` & testament `Alleinerbin` (`11.03.2016`, `b10` · `35,98 → 39,05 s`)
| repère | inst. prov. | micro-détail visuel synchronisé | bruitage naturel | pan | niv. |
|---|---|---|---|---|---|
| `b10` | 35,98 | folio `01.2016 → 03.2016` glisse | feuillet notarié tourné doucement (`P2`) | `L→R` | −18 |
| `b10@هكتار` | 36,58 | contour de la part `~3,3 ha` tracé sur `cadastre_map.png` | crayon graphite glissant le long d'une règle bois | `R` | −19 |
| `b10@وبنتها` | 37,17 | `FIL` pose le bras sur l'épaule de `BEK` | léger froissement doux de vêtement | `CL` | −25 |
| `b10@Alleinerbin` | 37,86 | `deed_scroll.png` scellé remis entre les mains de `BEK` | sceau posé proprement + feuille épaisse saisie (`C4` doux) | `CL` | −15 |

---

### PARTIE 3 (`scenes-3.js` · `39,05 → 56,93 s`)

#### Scène 12 — SCÈNE MUETTE SOLENNELLE : le décès (`15.01.2018` · `b11` + `EXTRA 3,5 s` · `39,05 → 44,44 s`)
*(Rappel strict : **AUCUN moniteur ECG, AUCUN bip, AUCUNE cloche d'église, SILENCE MUSICAL TOTAL dès `40,52 s`** !)*
| repère | inst. prov. | micro-détail visuel synchronisé | bruitage naturel | pan | niv. |
|---|---|---|---|---|---|
| `b11` | 39,05 | folio discret `2016 → 2018` + chambre calme au crépuscule | une page lente, très douce, presque muette (`P2` très doux) | `C` | −23 |
| `b11` → `b11@end` | 39,05 | horloge murale en bois au rythme régulier (1 battement / 0,55 s) | « tic… tac… tic… » horloge mécanique murale en bois (`C5`, **calé image par image**) | `CR` | −20 |
| `b11@end+0.12` | 40,64 | balancier ralentit nettement (intervalle étiré) | un « tic…… » plus lent, sec, pièce très calme (`C5`) | `CR` | −19 |
| `b11@end+0.45` | 40,97 | **l'aiguille et la feuille se FIGENT · passage en niveaux de gris en cours (achevé ~0,55 s plus tard)** | **dernier « tac. » sourd et sec, puis ARRÊT COMPLET** (`C5` final) | `CR` | −18 |
| `41,00` → `44,39` | 41,00 | `BEK` essuie silencieusement ses larmes · `الفلاح مات` s'affiche bas | **SILENCE QUASI ABSOLU** (seul minuscule souffle d'air de pièce `−46 dBFS`, zéro musique, zéro sanglot vocal) | `L+R` | −46 |

#### Scène 13 — Twist : faillite du médecin (`27.12.2019` · `b12` · `44,44 → 46,70 s`)
| repère | inst. prov. | micro-détail visuel synchronisé | bruitage naturel | pan | niv. |
|---|---|---|---|---|---|
| `b12` | 44,44 | folio sec `2018 → 2019` (sortie nette du silence !) | carton de dossier rabattu fermement sur bois (`P1` sec) | `L→R` | −13 |
| `b12@المفاجأة` | 45,09 | `briefcase_debt.png` se fissure / s'ouvre d'un coup | gros fermoir métallique de mallette cuir qui claque ouvert (`S1`) | `C` | −11 |
| `b12@faillite` | 46,14 | gerbe de factures/feuilles froissées + tampon `Insolvenz` | pluie sèche de feuilles froissées (`P3`) + tampon encreur noir (`T3`) | `L+R` / `C` | −10 |

#### Scène 14 — L'`Insolvenzverwalter` réclame le terrain (`2021` · `b13` · `46,70 → 50,21 s`)
| repère | inst. prov. | micro-détail visuel synchronisé | bruitage naturel | pan | niv. |
|---|---|---|---|---|---|
| `b13` | 46,70 | folio `2019 → 2021` + `MED` recule en grisé à gauche | feuillet sec (`P2`) + pas en arrière sourd | `R→L` | −17 |
| `b13@Insolvenzverwalter` | 47,16 | `INS` entre en marche ferme `Pose.walk` depuis la droite | 3 pas assurés de chaussures de ville sur pierre (`T5`) | `R→C` | −14 |
| `b13@طلب` | 48,56 | `INS` tape du doigt / dossier sur `parcelle.png` | paume + chemise cartonnée posées ferme sur table bois | `C` | −12 |
| `b13@créanciers` | 49,11 | 3 silhouettes de créanciers surgissent en cascade derrière lui | 3 légers froissements de papier synchrones (`+0 / +0,09 / +0,18`) | `CR→R` | −18 |

#### Scène 15 — Match Acte 1 : `LG Bielefeld` & `OLG Hamm` 2024 → REJET (`b14` · `50,21 → 53,76 s`)
| repère | inst. prov. | micro-détail visuel synchronisé | bruitage naturel | pan | niv. |
|---|---|---|---|---|---|
| `b14` | 50,21 | folio `2021 → 2024` + mini-carte épingles `Bielefeld` & `Hamm` | 2 punaises enfoncées net dans du carton-liège (`+0 / +0,18`) | `CL` | −17 |
| `b14` → `b19` | 50,21 | poussières dans le rayon oblique des tribunaux | acoustique calme très légère de grande salle vide | `L+R` | −35 |
| `b14@رفضو` | 51,91 | `JLGB` + `JOLG` abattent `gavel_block.png` et `stamp.png` | **coup de marteau de juge bois sec (`T2a`) + tampon (`T3`)** | `C` | −10 |
| `b14@كتمنع` | 52,87 | bandeau noir `§` se tend en travers de la parcelle | lanière de papier kraft tendue et claquée | `CL→CR` | −16 |

#### Scène 16 — Match Acte 2 : `BGH Karlsruhe` 2025 → RETOURNEMENT (`b15` · `53,76 → 56,93 s`)
| repère | inst. prov. | micro-détail visuel synchronisé | bruitage naturel | pan | niv. |
|---|---|---|---|---|---|
| `b15` | 53,76 | trait carte `Hamm → Karlsruhe` + folio `2024 → 2025` | crayon glissant vite sur papier + punaise `Karlsruhe` | `CL→L` | −16 |
| `b15@BGH` | 54,12 | `bgh_facade.png` s'élève majestueusement | gros volume relié de droit posé net sur marbre | `C` | −14 |
| `b15@قلبات` | 54,85 | `JBGH` tranche net le ruban de blocage + rayons `m.rays` | **coup net et sec de ciseaux métalliques dans un ruban (`T4`)** | `C` | −10 |
| `b15@للطبيب` | 55,81 | `JBGH` pointe à gauche (`MED`) | léger froissement ample de manche de robe de juge | `CL` | −20 |
| `b15@للمريض` | 56,45 | `JBGH` ouvre la paume vers la droite (`PAT1`) | page tournée calmement vers le haut | `CR` | −21 |

---

### PARTIE 4 (`scenes-4.js` · `56,93 → 78,13 s`)

#### Scène 17 — Seul le Parlement peut limiter la `Testierfreiheit` (`b16` · `56,93 → 59,75 s`)
| repère | inst. prov. | micro-détail visuel synchronisé | bruitage naturel | pan | niv. |
|---|---|---|---|---|---|
| `b16@Seul` | 56,93 | `scales_justice.png` descend en suspension + oscillation | léger tintement métallique naturel de chaînette de balance en laiton (très bref, non synthétique) | `C` | −18 |
| `b16@Parlement` | 57,39 | pupitre / colonnes parlementaires montent en cascade | livre de loi épais ouvert d'un coup ferme sur pupitre bois | `CR` | −13 |
| `b16@Testierfreiheit` | 58,77 | plateau jaune bascule et se stabilise + glint | léger cliquetis d'arrêt de balance en laiton | `CR` | −16 |

#### Scène 18 — Match Acte 3 : retour `OLG Hamm` (`03.02.2026`, `b17` · `59,75 → 63,73 s`)
| repère | inst. prov. | micro-détail visuel synchronisé | bruitage naturel | pan | niv. |
|---|---|---|---|---|---|
| `b17` | 59,75 | arc retour carte `Karlsruhe → Hamm` + folio `2025 → 2026` | plan replié/retourné d'un coup sec (`P1`) | `R→L` | −15 |
| `b17@حكمات` | 61,03 | `JOLG` abat lourdement `gavel_block.png` + `c.shake` + ondes | **lourd coup de marteau de juge grave sur bois (`T2b`)** | `CR` | −10 |
| `b17@تسلمها` | 61,35 | `parcelle.png` glisse vers la droite (`INS`, jamais `MED`) | grand carton glissé sur toute la largeur d'une table bois | `L→R` | −14 |
| `b17@ومصاريف` | 62,75 | 3 piles de dossiers (3 instances) tombent `1-2-3` devant `BEK` (`+0 / +0,20 / +0,40`) | **3 lourds impacts de piles de dossiers sur bureau (`S2`)** | `CL` | −11 |

#### Scène 19 — `Revision` non admise · Définitif ? Non établi (`b18` · `63,73 → 66,44 s`)
| repère | inst. prov. | micro-détail visuel synchronisé | bruitage naturel | pan | niv. |
|---|---|---|---|---|---|
| `b18@تقبلاتش` | 64,51 | dossier `Revision` refermé sans tampon définitif | chemise cartonnée refermée sobrement à plat | `C` | −15 |
| `b18@باينش` | 65,15 | 4 bornes en pointillés ouverts qui restent suspendues | crayon soulevé brièvement du papier (trait inachevé) | `CL→CR` | −22 |
| `b18@نهائي` | 65,70 | main d'`INS` stoppe en suspension sans toucher le terrain | léger froissement d'arrêt de veste, puis souffle neutre de salle | `CR` | −24 |

#### Scène 20 — Règle médecin 1 : pas de feu vert (`§ 32 BO-Ä` · `b19` · `66,44 → 69,22 s`)
| repère | inst. prov. | micro-détail visuel synchronisé | bruitage naturel | pan | niv. |
|---|---|---|---|---|---|
| `b19` | 66,44 | pliage de dossier vers la règle finale | plan cartonné déplié sec (`P1`) | `L→R` | −14 |
| `b19@الأخضر` | 67,59 | `MEDG` lève la paume en STOP net | main posée fermement à plat sur table bois | `CL` | −13 |
| `b19@طبيب` | 68,14 | `stethoscope_badge.png` surgit + glint jaune | cliquetis discret de métal de stéthoscope | `C` | −18 |
| `b19@ممنوع` | 68,42 | `stamp.png` frappe `✗` noir sur `contract.png` + onde `m.ripple` | **tampon encreur bois sec appuyé (`T3`)** | `CR` | −10 |

#### Scène 21 — Règle médecin 2 : `100.000 €` & risque `Approbation` (`b20` · `69,22 → 72,53 s`)
| repère | inst. prov. | micro-détail visuel synchronisé | bruitage naturel | pan | niv. |
|---|---|---|---|---|---|
| `b20@غرامة` | 69,54 | `cash.png` tombe lourdement à gauche (`≤ 100.000 €` amende potentielle) | épaisse liasse de billets / dossier lourd claqué sur bois (`S3`) | `CL` | −11 |
| `b20@أورو` | 70,64 | surlignage jaune `≤ 100.000 €` + glint | coup de feutre surligneur appuyé | `CL` | −17 |
| `b20@يخسر` | 71,24 | `diploma.png` se fissure au trait et penche dangereusement | craquement sec de parchemin épais / cadre bois (`P4`) | `CR` | −12 |
| `b20@Approbation` | 71,51 | `MEDG` se fige, goutte de sueur + oscill. du cadre | léger froissement rapide de blouse blanche | `C` | −20 |

#### Scène 22 — Affiche-résumé finale (`72,53 → 78,13 s`, `hold: 5,6 s`)
| repère | inst. prov. | micro-détail visuel synchronisé | bruitage naturel | pan | niv. |
|---|---|---|---|---|---|
| `72,53` | 72,53 | dézoom vers la grille des 20 vignettes RTL `5×4` | large feuille d'affiche lissée calmement sur table (`P1` doux) | `L→R` | −18 |
| `74,55` | 74,55 | carte commentaire écrite qui se pose en bas | petite fiche bristol posée délicatement sur papier | `C` | −19 |
| `75,20` | 75,20 | flèche crayon tracée vers le bouton commentaire | court trait rapide de feutre vers la droite | `C→R` | −21 |
