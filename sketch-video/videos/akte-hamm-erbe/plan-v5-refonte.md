# AKTE 10 (« الأرض للطبيب ») — Plan de refonte visuelle & Storyboard v5

> **Document de cadrage avant codage** — établi le 11.12.2026 à partir des directives de Yassine, de la voix verrouillée (`beats.js` / `timings.js`, `85,524 s`, 20 beats réels), du mixage audio déjà produit (`son/plan_bruitages.py` / `out/son/mix_final.wav`, `89,436 s`) et du dossier de vérité (`recherche.md` § 1 & § 3).  
> **Périmètre :** refonte 100 % visuelle (`decor-v5*.js`, `scenes-1..4.js`, `story.js`, `index.html`, `cover.html` + mini-extension rétro-compatible de `serie/lib/stage.js`). **Zéro modification** de la voix (`voice.wav`), des sous-titres karaoké (`beats.js` / `timings.js`) ni de la facture ElevenLabs (**0 crédit**).

---

## 1. Principes directeurs v5

### 1.1 Fin des 15 PNG 3D IA — retour au 100 % dessin au trait en CODE
- **Retrait intégral des 15 objets 3D IA (`assets/nb3/*.png`)** de la vidéo (`index.html`, `story.js`, `scenes-1..4.js`) **et** de la couverture (`cover.html`, qui utilisait `parcelle.png` et `gavel_block.png`).
- **100 % vectoriel animable (`rough.js` + SVG pur)** : chaque parcelle, ferme, tasse, vapeur, stéthoscope, combiné, contrat, plume, sablier, horloge, mallette, marteau, balance, livre, cadenas, billet et diplôme se trace (`stroke-dashoffset`), bascule, s'ouvre ou se fissure en vrai dessin au trait cohérent avec les personnages `Persona`.
- **Zéro retouche IA sur le portrait de Yassine (décision verrouillée) :** retrait complet des 3 variantes retouchées Nano Banana (`portrait.png`, `portrait_half.png`, `portrait_wink.png`) au profit de la **photo originale intacte** (`image.jpeg` → `assets/portrait.png` non modifiée), cadrée dans le **médaillon rond à anneau jaune dessiné au trait** exactement comme dans les anciens AKTE (`akte-koeln-transfusion` / `akte-siegburg-whatsapp` : `clip-path` circulaire, anneau `MAT.yellow`, contour encre `ring1`, reflet blanc, pop + pulsation anneau/point en ligne + étoile jaune) sur `b21`, l'affiche `5×4` et `cover.html`. **Résultat : 0 % d'image générée ou modifiée par IA dans tout l'épisode.**

### 1.2 Direction artistique cinématographique — 4 types de plans en alternance stricte
Fini les plans moyens répétitifs « 2–3 personnages entiers derrière un bureau surchargé ». On alterne **4 cadrages très lisibles sur smartphone**, avec **JAMAIS 2 scènes consécutives du même type** (`0/19` répétition) :

| Type de plan | Rôle visuel | Répartition (20 scènes) |
| :--- | :--- | :---: |
| **`[OBJET HERO]`** | **1 seul gros objet/symbole animé plein écran**, ultra-lisible en 0,3 s | **7 scènes** (`b1, b5, b7a, b7, b11, b16, b19`) |
| **`[GROS PLAN VISAGE]`** | Très grand zoom `Persona.head` (`scale 2.15–2.50`) ou portrait face caméra : regard (`look2`), sourcils, refus de tête, sueur, choc, soulagement | **6 scènes** (`b4, b9, b12, b14, b18, b21`) |
| **`[DUO / ACTION]`** | Interaction physique claire sur **fond quasi nu** (simple ligne de sol ou pignon minimal, 0 pièce encombrée de 10 meubles) | **4 scènes** (`b3, b6, b13, b17`) |
| **`[SPLIT / CONTRASTE]`** | Écran tranché graphiquement en **2 volets** par un axe animé (visites/téléphone, `MED ✗` vs `PAT1 ✓`, amende/diplôme) | **3 scènes** (`b8, b15, b20`) |

### 1.3 Continuité motion design — 19 match-cuts géométriques + 1 rupture sèche volontaire
- **Zéro swipe/fondu générique entre des slides déconnectées.** Chaque coupe `Sc. N → Sc. N+1` repose sur un **élément-relais concret aux mêmes coordonnées `(x, y)`** (morph de polygone, rotation `✗ → +`, prolongement d'un trait d'encre, iris-zoom depuis un objet rond, ouverture en 2 volets depuis un trait central, zoom-in continu sur un visage).
- **Seule rupture sèche volontaire :** `b11 → b12` (`41,20 s`), juste après les `2,27 s` de silence numérique total en gris (`38,88 → 41,15 s`), où le cercle gris figé de l'horloge éclate à sec sur le choc jaune de la faillite.

### 1.4 Simplicité mobile, palette, audio & garde-fous factuels
- **Simplicité stricte :** **max 2–3 éléments visuels** par scène ; **1 seul repère texte court** (`H.tag` centré `(540, 390)`) — règle écran épuré maintenue (`0` `laut Urteil`, `Rekonstruktion`, `Keine Rechtsberatung`, `800 €`, `LAG Hamm`, `1→10`).
- **Zones Instagram Reels strictes :** tout visuel clé dans **`X ∈ [110, 900]`**, **`Y ∈ [285, 1310]`** ; colonne boutons droite (`X > 915`) et sous-titres karaoké 1 ligne (`Y ≥ 1340`) intacts.
- **Palette stricte :** papier à points `#F7F7F1`, encre `#1C1A1C`, hachures gris chaud (`#6B686B`, `#CFCBC4`, `#EFEFE8`), jaune surligneur `#F8CE4E`, vert sauge `#4A7C59` (+ `#EBF2EC`) **uniquement** pour la parcelle `2,3 ha` / touche végétale ferme (`≤ 5 %`). **0 rouge / 0 rose** (`blush: false` forcé sur chaque appel `Persona`).
- **Audio verrouillé (`89,436 s`) :** voix Audio12 (`85,524 s`), musique, 24 bruitages MP3 déjà générés dans `out/son/` et 8 synthèses NumPy conservés à 100 % (**0 crédit ElevenLabs**). Tous les pics visuels collent aux cues déjà mixés (`fahhh_shock` en `b12@faillite` et `b15@الموازين`, silence numérique strict `38,88 → 41,15 s` en `b11`, `glint_chime` clin d'œil `b21`).
- **Vérité absolue (`recherche.md` § 1 & § 3) :**
  - `BEK` (gouvernante depuis `~1985`, *Haushälterin*) : **toujours `casual`**, jamais `scrubs` ni blouse.
  - `MED` (`Hausarzt` depuis 2015, 0 badge « Dr ») : ne porte pas le procès 2022–2026 ; c'est l'`Insolvenzverwalter` (`INS`) qui agit.
  - `b11` (`15.01.2018`) : **0 hôpital, 0 lit médicalisé, 0 ECG, 0 battement cardiaque** (`heartbeat_low` s'éteint net en `b9` à `35,71 s`).
  - `b12` : date exacte **`27.12.2019`** (`إفلاس`).
  - `b17` : remise de la parcelle `2,3 ha` — **0 clé** (terrain agricole) et **0 frais de justice** non dits dans la voix.
  - `b18` : décision non définitive (*Rechtskraft* non établie) → **`نهائي؟ · غير مؤكد`** en cadre pointillé.
  - `b20` : amende ordinale NRW **`≤ 100.000 €`** + perte **`Approbation`**.
  - `PF1` & `AZU` en `scrubs` **uniquement en `b21`**. Anonymisation totale (0 nom, 0 initiale, 0 commune de la ferme).

---

## 2. Architecture technique & bibliothèque vectorielle 100 % code

### 2.1 Mini-extension rétro-compatible de `serie/lib/stage.js` (~40 lignes, 0 impact AKTE 02–09)
`stage.js` gère déjà l'overlap entre scènes (`sc.end = nx.start + nx.inDur`) et le calque `st.fx` au-dessus des scènes (non capturé dans les vignettes `st.summary`). Cinq ajouts légers et 100 % déterministes sur `seek(t)` verrouillent les 19 match-cuts :
1. **`inOrigin: [x, y]` + `in: "zoomIn"`** : `"iris"` utilise `circle(${(p * 135).toFixed(2)}% at ${ox}px ${oy}px)` ; `"zoom"` (`1.18 → 1.0`) reste intact pour AKTE 02–09, et le nouveau **`"zoomIn"`** applique `scale(0.86 + 0.14 * p)` + `op = p` autour de `inOrigin` (défaut `[540, 940]`), dans le **même sens** que le zoom-in caméra de la scène sortante.
2. **`in: "splitOpen"`** (`splitAxis: "x"|"y"`, `splitAt: 540`) : révèle la scène entrante de part et d'autre de l'axe avec calcul exact `left = (splitAt / W) * (1 - p) * 100` et `right = (1 - splitAt / W) * (1 - p) * 100` → `inset(0 ${right.toFixed(2)}% 0 ${left.toFixed(2)}%)` *(soit `50 % → 0 %` de chaque côté pour `splitAt = 540`, jamais `100 %`)*.
3. **`sc.worldToScreen(x, y, t)` sur `Scene`** : factorise le calcul exact de `StageImpl.update(t)` (L445–452 : `camAt(t)`, `this.view` `{ s: 1.06, oy: -20, breathe: 0.04 }` et `sc.kickAt(t)`) et retourne `{ x, y, s }` en coordonnées SVG écran — **0 décalage `6–10 %`** entre `sc.cam` et `st.fx`.
4. **`st.flash(at, dur, strength, col)`** : paramètre optionnel `col` (défaut `"#fff"`, rétro-compatible) appliqué à `flashR`, permettant le micro-flash jaune `#F8CE4E` (`0.12 s`) de la rupture sèche `b11 → b12`.
5. **`st.bridge({ at, dur, draw(g, p, t) })` — contrat strict de handoff & HUD :**
   - **Fenêtre exacte :** `brStart = T(nextBeat) - lead` (`lead ∈ [0.10, 0.14 s]`) et **`brEnd = T(nextBeat) + inDur`** (jamais avant la fin de l'overlap `inDur` !).
   - **Relais visibilité :** l'objet-relais de `Sc. N` passe à `o = 0` à `brStart`, `st.bridge` dessine le morph en continu dans `st.fx` sur `[brStart, brEnd]` via `sc.worldToScreen(...)`, et l'objet cible de `Sc. N+1` est révélé à `brEnd` (ou aligné sous `iris`/`splitOpen`).
   - **Compatibilité `st.summary` :** chaque repère **`FREEZE[i] < brStart`** de la transition suivante, garantissant qu'aucune vignette `5×4` ne capture d'objet-relais masqué.
   - **Zéro double HUD pendant `inDur` :** chaque scène `N` masque son unique `H.tag` en `hide(T(nextBeat) - 0.08, 0.08)` (`o = 0` dès `T(nextBeat)`) et `Sc. N+1` fait apparaître le sien à `T(nextBeat) + inDur * 0.65` (`0` collision `overlapscan.mjs`).

### 2.2 Découpage des décors vectoriels (`decor-v5a.js` + `decor-v5b.js`)
On débranche les anciens fichiers lourds `decor-2.js` (141 Ko, pièces encombrées) et `decor-3.js` (88 Ko, anciennes affaires LAG/BAG) de `index.html`, on conserve uniquement les utilitaires socles de `decor.js` (`CADASTRE`, `eclats`, `portraitFallback`), et on introduit **14 objets vectoriels héros animables** répartis en deux fichiers propres sans conflit d'édition :

| # | Fonction (`window.EpDecor`) | Fichier | Remplace (`nb3` / ancien) | Scènes | Paramètres animables en temps réel (`c.sk`) |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | **`parcelleHero`** | `decor-v5a.js` | `parcelle.png`, `cadastre_map.png` | `b1, b7a, b13, b17, cover` | `trace` (`0..1`), `fill` (`0..1` hachures vertes), `stones` (`[0..1]×4`), `loupe` (`bool`), `fold` (`0..1` morph → toit), `lift` (`0..1`) |
| 2 | **`fermeEpuree`** | `decor-v5a.js` | `farmhouse.png`, `courFerme` | `b3` | `p` (`0..1` déploiement murs sous pignon), `smoke` (`0..1`), `wind` (`deg` arbre) |
| 3 | **`panneauRefus`** | `decor-v5a.js` | `panneauHeim` | `b4` | `strike` (`0..1` tracé croix noire `✗`), `rot` (`0..45°` bascule `✗ → +`) |
| 4 | **`tasseVapeur`** | `decor-v5a.js` | `teacup_tray.png`, `cuisineFerme` | `b5` | `steam` (`0..1` cycle 3 volutes), `clink` (`0..1` cuillère), `morph` (`0..1` vapeur → tube) |
| 5 | **`stethoscopeHero`** | `decor-v5a.js` | `stethoscope_badge.png` | `b6, b7a` | `draw` (`0..1` tracé tubulure), `glint` (`0..1` éclat pavillon), `expand` (`0..1` → loupe) |
| 6 | **`porteCombine`** | `decor-v5a.js` | `phone_night.png`, `cabinetMedical` | `b8` | `mode` (`"door"\|"phone"`), `knock` (`0..1` 3 arcs), `lift` (`0..1` combiné sec, 0 vibreur), `cord` (`0..1` fil → cadre) |
| 7 | **`contratPlume`** | `decor-v5a.js` | `contract.png`, `deed_scroll.png` | `b7` | `unroll` (`0..1`), `sign` (`0..1` plume + paraphe en direct), `seal` (`0..1` sceau cire jaune) |
| 8 | **`sablierTemps`** | `decor-v5b.js` | *(nouveau héros)* | `b9` | `sand` (`0..1` écoulement), `pulse` (`0..1`), `lastDrop` (`0..1` dernier grain → pivot) |
| 9 | **`horlogeFigee`** | `decor-v5b.js` | `chambreFerme`, `lyingFarmer` | `b11` | `tick` (`0..6` pas discrets), `angle` (`deg` rebond aiguille), `gray` (`0..1` vidange couleur), `shatter` (`0..1`) |
| 10 | **`malletteFaillite`** | `decor-v5b.js` | `briefcase_debt.png` | `b12, b13` | `open` (`0..1` rabat), `burst` (`0..1` projection 6 factures `€`), `clasp` (`0..1` fermoir rond) |
| 11 | **`marteauTampon`** | `decor-v5b.js` | `gavel_block.png`, `stamp.png` | `b14, b17, b19, cover` | `mode` (`"gavel"\|"stamp"`), `angle` (`-48°→0°`), `impact` (`0..1` éclats), `stampP` (`0..1` empreinte) |
| 12 | **`balanceBGH`** | `decor-v5b.js` | `scales_justice.png`, `bgh_facade.png` | `b15` | `tilt` (`-24°→+24°` bascule), `snip` (`0..1` ruban tranché), `litRight` (`0..1` halo jaune `PAT1 ✓`) |
| 13 | **`livreGrundgesetz`** | `decor-v5b.js` | `hemicycle` | `b16` | `open` (`0..1` éventail), `glow` (`0..1` rayons Art. 14), `foldBlock` (`0..1` → socle marteau) |
| 14 | **`cadenasSanctions`** | `decor-v5b.js` | `cash.png`, `diploma.png`, `murRegle` | `b19, b20` | `mode` (`"padlock"\|"cash"\|"diploma"`), `locked` (`0..1`), `stack` (`0..1`), `crack` (`0..1` fissure zigzag), `split` (`0..1`) |

*(Chaque fonction expose `.essais = [...]` pour vérification visuelle isolée via `node tools/essai_decor.mjs`, en 0 rouge/rose et 100 % déterministe.)*

---

## 3. Chaîne complète des 20 scènes (`b1..b21`) + Affiche `5×4`

### 3.1 Vue synoptique (vérification de l'alternance des plans & continuité)

| # | Beat | Timing (`timings.js`) | Type de plan | Visuel central (100 % code) | Repère texte unique (`540, 390`) | Match-cut vers scène suivante |
| :-: | :--- | :---: | :--- | :--- | :--- | :--- |
| 1 | **`b1`** | `0.17–5.39 s` | **`[OBJET HERO]`** | Quadrillage cadastral + parcelle `2,3 ha` tracée + 4 bornes | `~250.000 €` / `2,3 هكتار` | Trapèze parcelle se replie → **pignon ferme** |
| 2 | **`b3`** | `5.66–9.20 s` | **`[DUO / ACTION]`** | `PAT1` marche devant pignon + 2 silhouettes effacées | `~80 عام` / `فلاح متقاعد` | Zoom-in continu → **visage `PAT1`** |
| 3 | **`b4`** | `9.30–13.50 s` | **`[GROS PLAN VISAGE]`** | Visage `PAT1` (`2.35×`) refus + panneau `دار العجزة ✗` | `دار العجزة ✗` / `بغى الفيرما` | Croix `✗` pivote `45°` → **croisillons fenêtre `+`** |
| 4 | **`b5`** | `13.60–17.29 s` | **`[OBJET HERO]`** | Grande tasse fumante + fenêtre + médaillon `BEK` `1985` | `من 1985` / `كتعتاني بيه` | Volute vapeur → **tube du stéthoscope** |
| 5 | **`b6`** | `17.39–21.33 s` | **`[DUO / ACTION]`** | `PAT1` ↔ `MED` (stéthoscope), poignée de main | `2015 · Hausarzt` / `طبيب عام` | Pavillon rond s'élargit → **loupe `2,3 ha`** |
| 6 | **`b7a`** | `21.58–26.58 s` | **`[OBJET HERO]`** | Loupe cadastrale `2,3 ha` + flèche jaune `PAT1 → MED` | `الأرض للطبيب` / `~250.000 €` | Flèche se redresse → **axe vertical split** |
| 7 | **`b8`** | `26.68–29.88 s` | **`[SPLIT / CONTRASTE]`** | Gauche porte/visites \| Droite combiné filaire | `المقابل` / `زيارات وتيليفون` | Fil du combiné trace → **cadre du `Vertrag`** |
| 8 | **`b7`** | `29.98–33.77 s` | **`[OBJET HERO]`** | Grand `Vertrag · 22.01.2016` + plume + sceau cire | `Vertrag · Notar` / `22.01.2016` | Sceau rond se pince → **sablier** |
| 9 | **`b9`** | `33.87–36.01 s` | **`[GROS PLAN VISAGE]`** | Visage `PAT1` (`2.15×`, grave) + sablier animé | `بعد الوفاة` / `وثيقة موثقة` | Dernier grain au centre → **pivot d'horloge** |
| 10 | **`b11`** | `36.11–41.20 s` | **`[OBJET HERO]`** | Grande horloge qui se fige en **gris** (`38.85 s`, silence) | `15.01.2018` / `وفاة الفلاح` | **RUPTURE SÈCHE** : cercle gris éclate en choc jaune |
| 11 | **`b12`** | `41.20–43.80 s` | **`[GROS PLAN VISAGE]`** | Visage `MED` (`2.50×`, choc+sueur) + mallette crache factures | `27.12.2019` / `إفلاس الطبيب` | Mallette se referme → **main de `INS`** |
| 12 | **`b13`** | `43.90–50.27 s` | **`[DUO / ACTION]`** | `INS` face à `BEK` (`casual`), mise en demeure + 3 créanciers | `Insolvenzverwalter` / `كيطالب بالأرض` | Zoom-in continu → **visage `BEK`** |
| 13 | **`b14`** | `50.52–55.03 s` | **`[GROS PLAN VISAGE]`** | Visage `BEK` (`2.30×`) refus → soulagement + 2 tampons `2024` | `2024 · محكمتين` / `ربحات السيدة` | 2 cadres tribunaux → **2 plateaux balance** |
| 14 | **`b15`** | `55.13–58.70 s` | **`[SPLIT / CONTRASTE]`** | Balance `BGH` bascule : `طبيب ✗` \| `مريض ✓` | `2025 · BGH` / `قلبات الموازين` | Axe balance → **reliure livre `Grundgesetz`** |
| 15 | **`b16`** | `58.79–63.11 s` | **`[OBJET HERO]`** | Grand livre `Grundgesetz · Art. 14` ouvert + faisceau | `الدستور · Art. 14` / `حرية المريض` | Livre se referme → **socle du marteau** |
| 16 | **`b17`** | `63.21–67.68 s` | **`[DUO / ACTION]`** | `JOLG` buste marteau + parcelle `2,3 ha` glisse `BEK → INS` | `OLG Hamm · 2026` / `تسليم الأرض` | Zoom-in sec → **visage interrogateur `BEK`** |
| 17 | **`b18`** | `67.77–68.93 s` | **`[GROS PLAN VISAGE]`** | Flash `1,15 s` : visage `BEK` (`2.45×`) + grand `?` pointillé | `نهائي؟` / `غير مؤكد` *(pointillé)* | Courbe du `?` → **anse du cadenas jaune** |
| 18 | **`b19`** | `69.03–72.47 s` | **`[OBJET HERO]`** | Cadenas jaune géant `§ 32 BO-Ä` verrouille cadeau `✗` | `§ 32 BO-Ä` / `ممنوع على الطبيب` | Fente serrure s'étire → **split vertical NRW** |
| 19 | **`b20`** | `72.57–78.68 s` | **`[SPLIT / CONTRASTE]`** | Gauche billet `≤ 100.000 €` \| Droite `Approbation` fissuré | `NRW · العقوبات` / `≤ 100.000 € · Approbation` | Fissure du diplôme → **iris médaillon `b21`** |
| 20 | **`b21`** | `78.93–85.34 s` | **`[GROS PLAN VISAGE]`** | Photo originale intacte `@dr.aguilo` (anneau jaune) + 3 bustes métiers | `شنو الرأي ديالك؟` | Dézoom `st.summary` → **Affiche `5×4`** |
| 21 | **Affiche** | `85.56–89.44 s` | **Grille `5×4`** | 20 vignettes vectorielles + carte question + photo originale | `الأرض للطبيب · AKTE 10` / `AKTE 11 · قريبا` | Hold final (`89,436 s`) |

---

### 3.2 Détail scène par scène & spécification des transitions (`stage.js`)

*(Convention de toutes les transitions ci-dessous : `brEnd = T(nextBeat) + inDur` exact ; conversions monde → écran par `sc.worldToScreen(x, y, t)` ; `H.tag` sortant masqué à `T(nextBeat) - 0.08 s` et `H.tag` entrant affiché à `T(nextBeat) + inDur × 0.65` ; `blush: false` sur 100 % des personnages `Persona`.)*

#### ACTE I — L'accroche, la ferme & l'entourage (`b1 → b6`)

- **Sc. 1 · `b1` (`0.17 – 5.39 s` · 5,22 s) — `[OBJET HERO]`**  
  *Voix : « مريض خلى للطبيب ديالو أرض دايرة 250 ألف أورو تقريبا، 2,3 هكتار. »*  
  - **Visuel (2 éléments) :** mouvement immédiat dès **`0.00–1.77 s`** (synchro `zoom_whoosh 0 s` : quadrillage cadastral déployé en perspective + trait d'esquisse du cadre + dérive caméra `s: 0.94 → 1.03`, zéro fenêtre statique) ; à `1.77 s` (`map_unfold`), l'immense **`D.parcelleHero`** centrée `(540, 860)` trace son contour en direct puis se remplit de hachures vertes `#4A7C59` (`3.42 s`, `cash_snap`), avant les 4 bornes cadastrales jaunes en cascade à `4.78 s` (`stone_pop ×4`, `هكتار`). Le `H.tag` unique claque en compteur `0 → ~250.000 €` à `2.53 s` (`boom_twist + sub_drop_pure + counter_click`, `glint_chime` à `4.19 s`).
  - **Repère texte :** `~250.000 €` / `2,3 هكتار`.
  - **Transition `b1 → b3` (`brStart 5.52 → brEnd 5.90 s`, `in: "fade"`, `inDur 0.24 s`) :** `st.bridge` morph polygone — les 4 sommets de la parcelle `(310,740)–(770,740)–(820,990)–(260,990)` se replient vers le haut en **pignon triangulaire** `(540,560)–(780,760)–(300,760)` (`b3` révèle la ferme à `5.90 s`).

- **Sc. 2 · `b3` (`5.66 – 9.20 s` · 3,55 s) — `[DUO / ACTION]`**  
  *Voix : « واحد الفلاح متقاعد تقريبا فالعمر ديالو 80 عام، ما مزوجش، ما عندوش ولاد. »*  
  - **Visuel (3 éléments) :** **`D.fermeEpuree`** se déploie sous le pignon exact en `(540, 760)` ; **`PAT1`** (`oldman`, `sweater`, `scale 1.05`) entre à gauche et marche jusqu'en `(500, 1140)` (`5.83–7.40 s`, `footsteps_gravel` — centre tête en **`world (500, 759)`**) ; à droite, **2 silhouettes familiales pointillées** s'esquissent puis s'évaporent sur `8.20 / 8.96 s` (*« ما مزوجش، ما عندوش ولاد »*).
  - **Repère texte :** `~80 عام` *(compteur `60→80` à `7.56 s`, `counter_click`)* / `فلاح متقاعد`.
  - **Transition `b3 → b4` (`9.10 → 9.56 s`, `in: "zoomIn"`, `inOrigin: [540, 940]`, `inDur 0.26 s`) :** sur `9.10–9.30 s`, la caméra `b3` zoome sur la tête exacte de `PAT1` **`(cx: 500, cy: 759, s: 1.0 → 2.25)`**, l'amenant au **centre écran `(540, 940)`** ; `b4` entre en `zoomIn` (`0.86 → 1.0`, même sens, synchro `zoom_whoosh` `9.24 s`) avec `Persona.head(PAT1)` aligné au centre `(540, 910)` monde (= `(540, 940)` écran).

- **Sc. 3 · `b4` (`9.30 – 13.50 s` · 4,20 s) — `[GROS PLAN VISAGE]`**  
  *Voix : « ما عندوش مع عائلتو، ورافض الفكرة ديال أنه يمشي دار العجزة، بغى يبقى فالفيرما ديالو. »*  
  - **Visuel (2 éléments) :** très gros plan **`Persona.head(PAT1)` (`scale 2.35`, `blush: false`)** initialisé en `(540, 910)` (raccord exact `b3`) puis glissant doucement vers `(460, 840)` sur `9.56–10.10 s` : regard (`look2`) qui se détourne sur `عائلتو` (`9.84 s`, `pop_soft`), **secousse nette de tête « non »** (`headTilt: -11° ↔ +11°`) à `10.39 s` sur `ورافض`, puis apaisement (`calm → smile`) à `12.32 s`. À droite `(745, 670)`, **`D.panneauRefus`** (`دار العجزة`) barré d'une grosse croix noire `✗` en direct (`10.39 s`, `stamp_thud`).
  - **Repère texte :** `دار العجزة ✗` / `بغى الفيرما`.
  - **Transition `b4 → b5` (`brStart 13.46 → brEnd 13.84 s`, `in: "fade"`, `inDur 0.24 s`) :** `st.bridge` — les 2 traits de la croix noire `✗` glissent en `(540, 780)`, pivotent de **`45°`** en **croisillons droits `+`**, et un cadre rectangulaire de fenêtre se trace autour (`b5` révèle la fenêtre à `13.84 s`).

- **Sc. 4 · `b5` (`13.60 – 17.29 s` · 3,69 s) — `[OBJET HERO]`**  
  *Voix : « ومعاه واحد السيدة فالفيرما من سنة 1985 كتعتاني بيه. »*  
  - **Visuel (2 éléments) :** **`D.tasseVapeur`** géante en `(540, 960)` devant les croisillons de fenêtre `(540, 780)`, 3 volutes de vapeur animées et cuillère qui tinte à `16.70 s` (`teacup_clink`) ; médaillon rond discret **`BEK`** (`casual`, jamais `scrubs`, `smile`, `blush: false`) qui pop en `(735, 620)` à `14.21 s`, puis flash discret `1985` à `15.55 s` (`shutter_snap`).
  - **Repère texte :** `من 1985` / `كتعتاني بيه`.
  - **Transition `b5 → b6` (`brStart 17.25 → brEnd 17.65 s`, `in: "fade"`, `inDur 0.26 s`) :** `st.bridge` trait continu d'encre — la volute de vapeur centrale `(540, 820) → (560, 580)` s'épaissit en `#1C1A1C` et s'enroule autour du cou de `MED` jusqu'à sa **poitrine `world (620, 915)`** (`1180 - 265`) pour tracer la tubulure et le pavillon du stéthoscope (`b6` révèle le stéthoscope à `17.65 s`).

- **Sc. 5 · `b6` (`17.39 – 21.33 s` · 3,94 s) — `[DUO / ACTION]`**  
  *Voix : « وفـ2015 تعرف على واحد الـHausarzt، يعني طبيب عام، وولى كيمشي لعندو. »*  
  - **Visuel (2 éléments) :** simple ligne de sol (0 cabinet encombré) : **`MED`** (`coat`, lunettes, **0 badge Dr**) debout à droite `(620, 1180)` portant **`D.stethoscopeHero`** (pavillon en **`world (620, 915)`**, éclat jaune à `18.72 s`, `glint_chime` sur `Hausarzt`) ; **`PAT1`** avance de la gauche vers le centre (`20.47–21.25 s`, `footsteps_gravel` sur `كيمشي`) pour une poignée de main cordiale.
  - **Repère texte :** `2015 · Hausarzt` / `طبيب عام`.
  - **Transition `b6 → b7a` (`brStart 21.46 → brEnd 21.92 s`, `in: "iris"`, `inOrigin` = `sc.worldToScreen(540, 840)`, `inDur 0.34 s`) :** `st.bridge` — le pavillon rond du stéthoscope glisse de `(620, 915)` vers `(540, 840)` et s'élargit (`r: 18 → 270 px`) pendant que l'iris s'ouvre exactement sur la loupe de `b7a` (synchro `zoom_whoosh` `21.51 s`).

---

#### ACTE II — Le pacte notarié & le décès (`b7a → b11`)

- **Sc. 6 · `b7a` (`21.58 – 26.58 s` · 5,00 s) — `[OBJET HERO]`**  
  *Voix : « تطورات العلاقة، وقرر هاد المريض أنه يوهب هاد الطبيب واحد الأرض تقريبا ساوية 250 ألف أورو. »*  
  - **Visuel (2 éléments) :** **`D.parcelleHero({ loupe: true })`** dans le grand cercle-loupe `(540, 840)` (`24.40 s`, `map_unfold`, repère graphique `2,3 ha` uniquement — **pas de 2e étiquette `~250.000 €`**, le prix étant porté par l'unique `H.tag`) traversé par une **flèche-arc jaune épaisse** qui se trace en direct (`PAT1 → MED`) et s'illumine d'un éclat jaune à `25.41 s` (`boom_twist + counter_click`, `cash_snap` à `26.30 s`).
  - **Repère texte unique :** `الأرض للطبيب` / `~250.000 €` *(compteur `0→250.000 €` à `25.41 s`)*.
  - **Transition `b7a → b8` (`brStart 26.56 → brEnd 26.98 s`, `in: "splitOpen"`, `splitAxis: "x"`, `splitAt: 540`, `inDur 0.30 s`) :** `st.bridge` — la flèche jaune se redresse à la verticale en `X = 540` (`Y 480..1260`) et sert de rail à l'ouverture `splitOpen` (`50 % → 0 %`, synchro `zoom_whoosh` `26.62 s`).

- **Sc. 7 · `b8` (`26.68 – 29.88 s` · 3,21 s) — `[SPLIT / CONTRASTE]`**  
  *Voix : « وبالمقابل، الطبيب واعدو بزيارات وب des téléphones، »*  
  - **Visuel (2 volets épurés) :** trait vertical jaune/encre en `X = 540` (`27.79 s`, `pop_soft`) ; volet gauche `(315, 860)` = **`D.porteCombine({ mode: "door" })`** avec 3 arcs de toc-toc à `28.23 s` (`door_knock`) ; volet droit `(755, 860)` = **`D.porteCombine({ mode: "phone" })`** qui décroche d'un geste sec à `29.13 s` (`phone_pickup`, combiné bois sec, **0 vibreur**).
  - **Repère texte :** `المقابل` / `زيارات وتيليفون`.
  - **Transition `b8 → b7` (`brStart 29.84 → brEnd 30.22 s`, `in: "fade"`, `inDur 0.24 s`) :** `st.bridge` — le **cordon noir du combiné** se tend en ligne droite et trace le rectangle vertical du contrat (`X 260..820, Y 520..1240`) en `stroke-dashoffset` (`b7` révèle la feuille à `30.22 s`, synchro `page_flip`).

- **Sc. 8 · `b7` (`29.98 – 33.77 s` · 3,79 s) — `[OBJET HERO]`**  
  *Voix : « وهادشي كامل كان قدام الـnotaire وبـVertrag، يعني بوثيقة. »*  
  - **Visuel (2 éléments) :** **`D.contratPlume`** plein cadre `(540, 880)` (en-tête sobre `Notar · Vertrag · 22.01.2016` + discrète croix de cabinet médical en **encre `#1C1A1C` / accent jaune `#F8CE4E`**, **0 rouge / 0 vert**, rappelant le lieu de signature) : la **plume trace la signature cursive en direct** (`31.96 s`, `pen_sign`), puis le **sceau de cire jaune** frappe en `(700, 900)` (`33.12 s`, `wax_seal` + `shutter_snap` à `33.39 s`).
  - **Repère texte :** `Vertrag · Notar` / `22.01.2016`.
  - **Transition `b7 → b9` (`brStart 33.75 → brEnd 34.13 s`, `in: "fade"`, `inDur 0.26 s`) :** `st.bridge` — le sceau rond jaune en `(700, 900)` reste fixe et se pince au milieu en deux cônes opposés pour devenir le **sablier** en `(715, 860)` (`b9` révèle le sablier à `34.13 s`, synchro `zoom_whoosh` doux `33.81 s`).

- **Sc. 9 · `b9` (`33.87 – 36.01 s` · 2,14 s) — `[GROS PLAN VISAGE]`**  
  *Voix : « وكانت موثقة، يعني وقتما مات الفلاح. »*  
  - **Visuel (2 éléments) :** très gros plan **`Persona.head(PAT1)` (`scale 2.15`, `(375, 850)`, `blush: false`)** calme et grave dont les paupières s'abaissent doucement ; à droite `(715, 860)`, **`D.sablierTemps`** qui s'écoule au rythme de l'unique battement feutré `heartbeat_low` (`34.93–35.71 s`, éteint net avant `b11`).
  - **Repère texte :** `بعد الوفاة` / `وثيقة موثقة`.
  - **Transition `b9 → b11` (`brStart 35.99 → brEnd 36.45 s`, `in: "fade"`, `inDur 0.34 s`) :** `st.bridge` — le sablier glisse au centre `(540, 820)`, son **dernier grain** touche le point exact `(540, 820)` qui devient le pivot d'où s'ouvre le cercle d'horloge `r = 250 px` (`b11` révèle l'horloge à `36.45 s`, transition lente et silencieuse, 0 whoosh).

- **Sc. 10 · `b11` (`36.11 – 38.43 s` + silence `38.88 → 41.15 s` · 5,09 s total) — `[OBJET HERO]`**  
  *Voix : « وفأقل من عامين، ف 15 janvier 2018… »*  
  - **Visuel (1 seul objet pur) :** énorme **`D.horlogeFigee`** centrée `(540, 820)`, `r = 250 px`, **0 hôpital / 0 ECG / 0 texte sous le cadran** (la date `15.01.2018` figure **uniquement** dans l'unique `H.tag` en haut). L'aiguille saute sur les 5 coups mécaniques (`36.18 … 38.22 s`), ralentit, puis **se fige net sur `tac_final` (`38.85 s`)**. La touche jaune s'évapore complètement en **gris pur (`gray: 0 → 1`)** dès `38.43 → 38.85 s`, et l'image reste immobile pendant les `2,27 s` de **silence numérique total (`−∞ dB`)**.
  - **Repère texte unique :** `15.01.2018` / `وفاة الفلاح`.
  - **Transition `b11 → b12` (`41.20 → 41.36 s`, SEULE RUPTURE SÈCHE VOLONTAIRE) :** `in: "cut"` (`inDur: 0`) + **`st.flash(41.20, 0.12, 0.72, "#F8CE4E")`** + `st.bridge` (`41.20–41.36 s`) éclats radiaux depuis le cercle `(540, 820)` — retour électrique de la couleur et du rythme.

---

#### ACTE III — Le coup de théâtre financier & la bataille judiciaire (`b12 → b18`)

- **Sc. 11 · `b12` (`41.20 – 43.80 s` · 2,61 s) — `[GROS PLAN VISAGE]`**  
  *Voix : « داز تقريبا عام، ومفاجأة: الطبيب دار faillite. »*  
  - **Visuel (2 éléments) :** sur fond papier réveillé d'un halo jaune, **très gros plan `Persona.head(MED)` (`scale 2.50`, `(540, 775)`, `blush: false`)** ; dès **`42.20 s`** (*« ومفاجأة »*, `tape_stop + record_scratch + boom_twist`), `MED` bascule en `shock` + `sweat: true` tandis que **`D.malletteFaillite({ open: 0 })`** apparaît fermée au premier plan bas `(540, 1135)` ; à **`43.45 s`** (*« faillite »* — **`fahhh_shock #1 + sub_drop_pure + paper_burst`**), son fermoir rond claque et la mallette s'ouvre brusquement en crachant 6 factures `€` devant son visage sidéré.
  - **Repère texte :** `27.12.2019` / `إفلاس الطبيب`.
  - **Transition `b12 → b13` (`brStart 43.80 → brEnd 44.14 s`, `in: "fade"`, `inDur 0.24 s`) :** `st.bridge` objet-relais — la mallette referme son rabat, rétrécit (`scale 1.0 → 0.42`) et glisse vers `(265, 1065)` directement dans la main d'`INS` déjà présent au bord gauche de `b13` à `43.90 s` (relais exact à `44.14 s`, avant sa marche à `44.27 s`).

- **Sc. 12 · `b13` (`43.90 – 50.27 s` · 6,36 s) — `[DUO / ACTION]`**  
  *Voix : « وهنا دخل الـInsolvenzverwalter، يعني اللي مسؤول على الديون ديال الطبيب، وطالب السيدة بالأرض باش يخلص منها ديون الطبيب. »*  
  - **Visuel (3 éléments) :** fond nu + ligne de sol : **`INS`** (`suit`) est campé au bord gauche `(220, 1180)` dès `43.90 s` pour recevoir la mallette à `44.14 s`, puis avance d'un pas sec jusqu'en `(410, 1180)` (`44.27 s`, `footsteps_gravel` sur `دخل`) face à **`BEK`** (`casual`, jamais `scrubs`) à droite `(715, 1180)` (tête en **`world (715, 817)`**) ; derrière `INS`, **3 silhouettes grises de créanciers** poppent en cascade (`47.01–47.21 s`, `pop_soft ×3` sur `الديون`) ; entre eux, une **mini-parcelle `D.parcelleHero`** surgit et reçoit une marque de réclamation (`48.51 s`, `stamp_thud` sur `بالأرض`).
  - **Repère texte :** `Insolvenzverwalter` / `كيطالب بالأرض`.
  - **Transition `b13 → b14` (`50.30 → 50.77 s`, `in: "zoomIn"`, `inOrigin: [540, 940]`, `inDur 0.26 s`) :** sur `50.30–50.52 s`, la caméra `b13` plonge sur la tête exacte de `BEK` **`(cx: 715, cy: 817, s: 1.0 → 2.15)`**, l'amenant au **centre écran `(540, 940)`** ; `b14` entre en `zoomIn` (`0.86 → 1.0`) avec `Persona.head(BEK)` initialisé au même centre `(540, 910)` monde.

- **Sc. 13 · `b14` (`50.52 – 55.03 s` · 4,52 s) — `[GROS PLAN VISAGE]`**  
  *Voix : « ولكن السيدة رفضات، وربحات فجوج محاكم فـ2024، حيت الطبيب ممنوع عليه يقبل الهدايا من المرضى. »*  
  - **Visuel (2 éléments) :** très gros plan **`Persona.head(BEK)` (`casual`, `scale 2.30`, `blush: false`)** aligné en `(540, 910)` à l'entrée puis recalé doucement en `(540, 865)` (`50.77–51.20 s`) : secousse de refus ferme sur `رفضات` (`50.98 s`, `stamp_thud`), puis visage qui s'éclaire en grand soulagement (`smile`) sur `ربحات فجوج محاكم` (`51.88 s`, `gavel_slam`) lorsque deux **tampons vectoriels `D.marteauTampon`** — **`LG Bielefeld ✓`** **`(295, 620)`** et **`OLG Hamm ✓`** **`(765, 620)`** *(projection écran `≤ 871 < 900` sous `st.view 1.10×`)* — frappent symétriquement ; sur `ممنوع` (`53.59 s`, `stamp_thud`), **icône visuelle pure** d'un petit paquet cadeau barré d'une croix noire `✗` (**0 texte supplémentaire, 0 rouge**).
  - **Repère texte unique :** `2024 · محكمتين` / `ربحات السيدة`.
  - **Transition `b14 → b15` (`brStart 55.01 → brEnd 55.45 s`, `in: "splitOpen"`, `splitAxis: "x"`, `splitAt: 540`, `inDur 0.32 s`) :** `st.bridge` — une barre horizontale relie les 2 tampons `(295, 620)–(765, 620)` autour d'un pivot en `(540, 620)` et tire l'axe vertical `X = 540` vers le bas pour ouvrir `b15` en `splitOpen` (synchro `zoom_whoosh` `55.08 s`).

- **Sc. 14 · `b15` (`55.13 – 58.70 s` · 3,57 s) — `[SPLIT / CONTRASTE]`**  
  *Voix : « فـ2025، الـBGH قلبات الموازين: هاد المنع كيلزم الطبيب وماشي المريض. »*  
  - **Visuel (2 volets + balance animée) :** **`D.balanceBGH`** centrée sur l'axe `X = 540` sépare l'écran en 2 : gauche grisée **`طبيب · MED ✗`** (stéthoscope barré) | droite illuminée jaune **`مريض · PAT1 ✓`**. À `55.95 s` (`shutter_snap`), le fléau se fige ; à `56.33 s` (`ribbon_snip`), le ruban d'interdiction est tranché ; à `56.58 s` (`الموازين` — **`fahhh_shock #2 + sub_drop_pure + glint_chime`**), **la balance bascule brutalement (`tilt: -24° → +24°`)** faisant plonger `MED ✗` et monter `PAT1 ✓`.
  - **Repère texte :** `2025 · BGH` / `قلبات الموازين`.
  - **Transition `b15 → b16` (`brStart 58.65 → brEnd 59.05 s`, `in: "fade"`, `inDur 0.26 s`) :** `st.bridge` — la colonne centrale `X = 540` devient la **reliure verticale** dont deux couvertures s'ouvrent en éventail (`open: 0 → 1`) sur `(540, 880)` (`b16` révèle le livre à `59.05 s`, synchro `zoom_whoosh` `58.74 s`).

- **Sc. 15 · `b16` (`58.79 – 63.11 s` · 4,32 s) — `[OBJET HERO]`**  
  *Voix : « والمريض عندو الحق يختار لمن يخلي الأملاك من بعد الموت، وهذا حق كيحميه الدستور. »*  
  - **Visuel (2 éléments) :** énorme **`D.livreGrundgesetz`** ouvert en `(540, 880)` (gravé `Grundgesetz · Art. 14`) projetant vers le haut un **faisceau de rayons jaunes** (`m.rays` + poussières lumineuses, éclat à `62.64 s`, `glint_chime` sur `الدستور`) qui entoure une petite icône testament/volonté libre.
  - **Repère texte :** `الدستور · Art. 14` / `حرية المريض`.
  - **Transition `b16 → b17` (`brStart 63.07 → brEnd 63.45 s`, `in: "fade"`, `inDur 0.24 s`) :** `st.bridge` — le livre referme ses plats (`foldBlock: 0 → 1`) en un **bloc rectangulaire épais** qui glisse en `(540, 890)` et devient directement le **socle en bois du marteau** (`b17` révèle le socle à `63.45 s`).

- **Sc. 16 · `b17` (`63.21 – 67.68 s` · 4,47 s) — `[DUO / ACTION]`**  
  *Voix : « وهكذا فـ2026، محكمة Hamm حكمات على السيدة تسلم الأرض لـInsolvenzverwalter. »*  
  - **Visuel (3 éléments) :** en haut-centre, **`JOLG`** (`robe`) en **buste coupé (`c.clipped`) au-dessus du pupitre `Y = 890`** (tête centrée en **`world (540, 665)`**, largement dégagée sous `H.tag`) abat **`D.marteauTampon({ mode: "gavel" })`** sur le socle exact `(540, 890)` à `65.02 s` (`حكمات`, `gavel_slam + boom_twist + sub_drop_pure`) ; en bas, la **parcelle verte `D.parcelleHero`** glisse de **`BEK`** (`casual`, gauche `(275, 1160) s=0.95`, tête en **`world (275, 815)`**, tête baissée) vers **`INS`** (`suit`, droite `(775, 1160)`) sur `65.83–67.00 s` (`map_unfold + cash_snap + stamp_thud ×3`). **Zéro clé, zéro mention de frais.**
  - **Repère texte :** `OLG Hamm · 2026` / `تسليم الأرض`.
  - **Transition `b17 → b18` (`67.59 → 67.99 s`, `in: "zoomIn"`, `inOrigin: [540, 940]`, `inDur 0.22 s`) :** sur `67.59–67.77 s`, la caméra `b17` zoome sec sur la tête exacte de `BEK` **`(cx: 275, cy: 815, s: 1.0 → 2.25)`**, l'amenant au **centre écran `(540, 940)`** ; `b18` entre en `zoomIn` (`0.86 → 1.0`, synchro `zoom_whoosh` doux `67.72 s`) avec `Persona.head(BEK)` aligné au centre `(540, 910)` monde.

- **Sc. 17 · `b18` (`67.77 – 68.93 s` · 1,15 s) — `[GROS PLAN VISAGE]`**  
  *Voix : « هاد الحكم ماشي نهائي، »*  
  - **Visuel (2 éléments) :** flash thriller ultra-lisible en `1,15 s` : très gros plan **`Persona.head(BEK)` (`casual`, `scale 2.45`, `blush: false`)** aligné en `(540, 910)` à l'entrée puis décalé en `(455, 865)` (`67.99–68.32 s`) en relevant vivement les yeux (`worried → suspense`), face à un **énorme `?` jaune en pointillés animés** en `(745, 765)` qui claque sur `tape_stop` (`68.38–68.79 s`) + `shutter_snap` (`68.65 s`).
  - **Repère texte unique (`dashed: true`, `size: 44`, `glint: 64` — `0` frôlement `overlapscan`) :** `نهائي؟` / `غير مؤكد`.
  - **Transition `b18 → b19` (`brStart 68.94 → brEnd 69.25 s`, `in: "fade"`, `inDur 0.22 s`) :** `st.bridge` — le `?` pointillé glisse de `(745, 765)` vers `(540, 760)`, ses pointillés se soudent en trait plein, sa **courbe supérieure devient l'anse métallique** et son point s'élargit en **corps rectangulaire jaune du cadenas** en `(540, 910)` (`b19` révèle le cadenas à `69.25 s`).

---

#### ACTE IV — Les sanctions NRW & la question finale (`b19 → Affiche 5×4`)

- **Sc. 18 · `b19` (`69.03 – 72.47 s` · 3,44 s) — `[OBJET HERO]`**  
  *Voix : « وما كيعنيش أن الطبيب عندو الحق يقبل هدايا ولا ميراث من عند المرضى ديالو. »*  
  - **Visuel (2 éléments) :** énorme **`D.cadenasSanctions({ mode: "padlock" })`** jaune centré `(540, 880)` (gravé `§ 32 BO-Ä`) dont l'anse claque et se **verrouille net** à `70.71 s` (`هدايا`, `stamp_thud` + micro-secousse) par-dessus un petit ruban-cadeau barré `✗` (`70.18 s`, `pop_soft`).
  - **Repère texte :** `§ 32 BO-Ä` / `ممنوع على الطبيب`.
  - **Transition `b19 → b20` (`brStart 72.45 → brEnd 72.89 s`, `in: "splitOpen"`, `splitAxis: "x"`, `splitAt: 540`, `inDur 0.32 s`) :** `st.bridge` — la **fente verticale du trou de serrure** en `(540, 910)` s'allonge de haut en bas (`Y 460..1260`) et ouvre `b20` en 2 colonnes (`splitOpen`, synchro `zoom_whoosh` `72.51 s`).

- **Sc. 19 · `b20` (`72.57 – 78.68 s` · 6,11 s) — `[SPLIT / CONTRASTE]`**  
  *Voix : « حيت فـNRW، الطبيب اللي كيخالف هاد القواعد يقدر يتعرض لغرامة حتى لـ100 ألف أورو، فالحالات الخطيرة، يقدر يخسر حتى الـApprobation ديالو. »*  
  - **Visuel (2 volets NRW — mouvement continu dès `72.89–75.46 s` pour `mouvement.mjs ≥ 15 %` sur la fenêtre `74.4–74.8 s`) :** dès `72.89 s`, déploiement progressif des 2 panneaux, rayons jaunes tournants `m.rays`, poussières `m.dust`, dérive caméra continue `s: 0.96 → 1.04` et léger flottement des deux objets ;
    - **Volet gauche `(315, 860)` :** **`D.cadenasSanctions({ mode: "cash" })`** — pile de billets jaunes/encre `≤ 100.000 €` qui tombe en cascade dès `75.46 s` (`riser_short` → `counter_click + sub_drop_pure`, `cash_snap + glint_chime` à `76.04 s`).
    - **Volet droit `(740, 860)` :** **`D.cadenasSanctions({ mode: "diploma" })`** — grand diplôme officiel **`Approbation`** qui se **fissure en zigzag de haut en bas** à `77.75–77.95 s` (`paper_crack + boom_twist` + secousse caméra), puis **glisse et grandit vers `(540, 665)` sur `78.30–78.79 s`** pour préparer le raccord exact sur le portrait de `b21`.
  - **Repère texte :** `NRW · العقوبات` / `≤ 100.000 € · Approbation`.
  - **Transition `b20 → b21` (`brStart 78.79 → brEnd 79.29 s`, `in: "iris"`, `inOrigin` = `sc.worldToScreen(540, 665)`, `inDur 0.36 s`) :** `st.bridge` — les 2 moitiés fissurées du diplôme déjà centré en `(540, 665)` s'écartent vers gauche/droite tandis que l'**iris rond cerclé jaune** s'ouvre exactement au centre du médaillon photo original `(540, 665)` (synchro `zoom_whoosh` doux `78.87 s`).

- **Sc. 20 · `b21` (`78.93 – 85.34 s` · 6,40 s) — `[GROS PLAN VISAGE]`**  
  *Voix : « شنو الرأي ديالك؟ طبيب، l'infirmier، ولا l'aide-soignant… واش عندو الحق أنه يورث من المريض ديالو؟ خلي ليا الرأي ديالك فشي تعليق. »*  
  - **Visuel (2 zones épurées, `#brand` fondu à `0` dès `78.93 s` pour 0 doublon) :**
    1. En haut-centre **`(540, 665, r = 148)`** : **photo originale intacte de Yassine** (`assets/portrait.png` = copie non modifiée de `image.jpeg`, **0 retouche Nano Banana**) cadrée dans le **médaillon rond à anneau jaune dessiné au trait** exactement comme dans les anciens AKTE (`clip-path` circulaire, anneau `MAT.yellow` qui se trace en direct, contour encre `ring1`, reflet blanc, point jaune pulsant, étincelle jaune à `79.34 s` et `84.92 s` sur `glint_chime`, pastille `@dr.aguilo`).
    2. Dessous **`(Y = 1045, world X = 230 / 500 / 760)`** *(projection écran `119..862`, strictement dans `[110, 900]` même sous `st.view 1.10×`)* : **3 médaillons-bustes vectoriels** qui poppent au mot exact (`79.71 / 80.10 / 81.02 s`, `pop_soft ×3`) : **`طبيب`** (`MEDG` coat), **`l'infirmier`** (`PF1` scrubs), **`l'aide-soignant`** (`AZU` scrubs), puis **flèche courbe jaune** vers le bouton commentaire (`84.92 s`, `pop_soft`).
  - **Repère texte :** `شنو الرأي ديالك؟`.
  - **Transition `b21 → Sc. 21` (`85.56–87.06 s`) :** `st.flash(85.56 s)` + `st.summary` (`in: "cut"`, dézoom caméra `1,50 s` depuis la vignette #20 jusqu'à la **grille complète `5×4`**, synchro `map_unfold + zoom_whoosh`).

- **Sc. 21 · Affiche finale `5×4` (`85.56 – 89.44 s` · hold `3,8 s`)**  
  - **Grille `5×4` des 20 vignettes 100 % vectorielles** (`Y 344..960`, extrêmement lisibles grâce aux gros objets hero et aux gros plans visages, tous les `FREEZE[i] < brStart`), en-tête `الأرض للطبيب · AKTE 10` + badge `AKTE 11 · قريبا`, carte question `X 115..885, Y 1045..1295` (`86.94 s`, `pop_soft`) avec **médaillon photo originale intacte** (anneau jaune + étincelle `87.49 s`, `glint_chime`) et flèche commentaire courbe.

---

## 4. Plan du futur workflow swarm & validation

### 4.1 Découpage en 5 vagues (0 conflit de fichiers, 0 crédit ElevenLabs)

| Vague | Agents & fichiers exclusifs | Livrables & vérifications |
| :--- | :--- | :--- |
| **Vague 0 — Socle moteur** | **`core-v5`** : `serie/lib/stage.js` *(rétro-compatible)*, `story.js`, `anim-extra.js`, `index.html`, `assets/portrait.png` | Ajout `inOrigin`, `zoomIn`, `splitOpen`, `sc.worldToScreen`, `st.flash(..., col)`, `st.bridge` ; retrait complet `nb3()` / `NB3_RATIO` / préload `nb3` / `preloadNb3` & `nb3Img` (`anim-extra.js` L1728–1772) / `decor-2.js` / `decor-3.js` ; remplacement de `assets/portrait.png` par la **photo originale intacte** (`image.jpeg`) et suppression de `portrait_half.png` / `portrait_wink.png` ; `FREEZE` v5 (`< brStart`) + `portraitMedallion` style anciens AKTE. |
| **Vague 1 — 14 héros vectoriels** *(parallèle)* | **`decor-v5a`** : `decor-v5a.js` (objets #1–#7)<br>**`decor-v5b`** : `decor-v5b.js` (objets #8–#14) | 14 fonctions `rough.js`/SVG animables + `.essais` validées visuellement via `tools/essai_decor.mjs` (0 rouge/rose, 0 PNG). |
| **Vague 2 — 20 scènes + match-cuts + cover** *(parallèle)* | **`scenes-v5-1`** (`scenes-1.js` : `b1–b4`)<br>**`scenes-v5-2`** (`scenes-2.js` : `b5–b7`)<br>**`scenes-v5-3`** (`scenes-3.js` : `b9–b15`)<br>**`scenes-v5-4`** (`scenes-4.js` : `b16–b21`)<br>**`cover-v5`** (`cover.html` 100 % vectoriel + photo originale intacte + `cover.mjs`) | Implémentation stricte de l'alternance 4 plans, max 2–3 éléments, 1 `H.tag` par scène, 19 `st.bridge`/match-cuts (`brEnd = T + inDur`) + couverture v5 style AKTE 05 avec photo originale dans anneau jaune (0 PNG `nb3`, 0 Nano Banana). |
| **Vague 3 — QA visuelle & continuité** | **`qa-v5`** *(lecteur indépendant, 0 édition code)* | `errcheck.mjs` (`0` err, `0` ref `nb3`), `overlapscan.mjs` (`0` collision), `soustitres.mjs` (`238/238`), `mouvement.mjs --min 5` (`20/20`), scan palette PIL (`0` rouge/rose, vert `≤ 5 %`), 4 planches propres + 4 planches `--ig` + **bandes match-cuts** (`tCut ± 0.12 s`). |
| **Vague 4 — Rendu & remux son v4** | **`rendu-v5`** (`render.mjs` + `son/mixage.py`) | Rendu `out/AKTE10_v5_muet.mp4`, puis remux **0 crédit ElevenLabs** depuis `out/son/mix_final.wav` *(ou micro-recalage gratuit de 3 `whip_swipe` → `zoom_whoosh` sur `b3/b6/b14` via `son/mixage.py` en réutilisant les MP3 locaux)* → **`out/AKTE10_FINAL_v5_avec_son.mp4`** (`89,4 s`, `−14 LUFS`, silence `38,88 → 41,15 s` vérifié). |

### 4.2 Décisions & validation avant lancement

- **Portrait de Yassine (verrouillé) :** **photo originale intacte** (`image.jpeg` non retouchée, **0 Nano Banana**) dans le médaillon rond à anneau jaune des anciens épisodes AKTE.
- **Validation attendue :** **GO** de Yassine sur le plan de 20 scènes + 19 match-cuts (ou ajustement d'une scène précise avant lancement du codage).
