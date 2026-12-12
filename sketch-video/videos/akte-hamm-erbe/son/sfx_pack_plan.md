# AKTE 10 v4 — « الأرض للطبيب » — Plan du Pack SFX Hybride (Instagram Reels + Foley naturel)

> **Statut :** Plan validé pour fabrication future — **aucun audio généré** à cette étape.
> **Cadre éditorial :** Ce plan **complète** (sans modifier) [`plan_son.md`](./plan_son.md) suite à la demande explicite de l'auteur d'ajouter des effets modernes Instagram Reels (*`fahhh`, zoom whoosh, risers, impacts, transitions…*) **par-dessus** le socle de foley acoustique naturel, pour un rendu documentaire dynamique, éditorial et punchy sur mobile.
> **Référentiel temporel v4 :** Calé sur les **20 beats réels** de `beats.js` / `timings.js` (`voice.wav`, prise auteur `Audio12`, durée **`90,986 s`**) — ordre réel : `b1, b3, b4, b5, b6, b7a, b8, b7, b9, b11, b12, b13, b14, b15, b16, b17, b18, b19, b20, b21` *(les anciens repères provisoires `b2`, `i1–i3`, `b10` de `plan_son.md` ne figurent plus dans `Audio12`)*.
> **Droits :** **100 % libre de droits et commercial-safe** (génération ElevenLabs sous licence commerciale du plan **Starter** actif + synthèse mathématique **NumPy** locale). Zéro rip TikTok/YouTube/Myinstants.

---

## 0. Deux règles sacrées (non négociables)

1. **SILENCE TOTAL (`−∞ dB`) sur la scène muette du décès (`b11` — `15.01.2018`) :**
   - Pendant la phrase `b11` (`38,57 → 40,96 s` : *« وفأقل من عامين، ف 15 janvier 2018… »*) : seule une très fine `page_flip` étouffée (`−24 dB`) entre à `38,57 s`, accompagnée de `clock_tick` (horloge murale bois) qui ralentit et se coupe net sur un dernier « tac. » au gel visuel (`~40,96 s`, `b11@end`). La musique termine son `fade-out` complet **au plus tard à `40,96 s`**.
   - **Fenêtre de silence absolu (`40,96 → 43,72 s`, soit `2,76 s` dans `voice.wav`, prolongée d'autant si `hold` visuel) :** **`−∞ dB` strict** — zéro musique, zéro ambiance auditive intrusive, zéro `whoosh`, zéro `riser` (ne **jamais** faire déborder un pré-riser de `b12` dans cette fenêtre !), zéro `fahhh_shock`, zéro `boom_twist`, zéro `sub_drop`, zéro `heartbeat_low`, zéro bip ECG / moniteur d'hôpital, zéro cloche d'église, zéro sanglot vocal.
2. **ZÉRO vibreur de téléphone** *(interdit depuis AKTE 05)* :
   - Sur `b8@des téléphones` (`31,21–31,90 s`), utiliser **uniquement** `phone_pickup` (bruit physique de boîtier/combiné saisi sur table en bois). Aucun buzz de vibreur, aucune sonnerie, aucun ding de notification.

---

## 1. Veille express (déc. 2026) : `fahhh` & codes SFX Instagram Reels

### 1.1 Le mème / SFX viral `fahhh` / `faaah` / `faaaahhh`
- **Origine & statut viral :** Explosé sur TikTok et Instagram Reels en **septembre 2025** (référencé sur *Know Your Meme* sous *Fahh / Fahhh* et analysé par *Times of India*, déc. 2025), issu d'un extrait vocal brut du créateur/streamer **Taileon** (*Taileons*), relayé par **Premiumtai**, puis décliné en remixes musicaux (dont *« Riley Faaahhh Remix »* de Juicy J) et en soundboards viraux (*Myinstants*). Toujours un réflexe de montage court-format en 2026.
- **Timbre & anatomie acoustique (`~1,0–1,4 s`) :** Ce n'est ni un vrai mot ni un cri aigu classique, mais une **exclamation vocale masculine gutturale, étranglée et abrasive** — attaque fricative explosive très courte sur **`F-`** (`40–70 ms`), voyelle ouverte tendue légèrement descendante sur **`-AAAHHH`** (`300–450 ms`, grains médiums `700 Hz–2,4 kHz` qui percent instantanément un haut-parleur de smartphone), noyée dans une **réverbe/écho ample façon grande salle ou canyon** (`600–800 ms` de traîne).
- **Usage éditorial Reels :** Véritable **point d'exclamation audio / *impact marker*** traduisant « coup de massue / catastrophe / *plot twist* / *oh non* ».
- **Risque copyright (important) :** **Ne pas télécharger** le MP3 original depuis *Myinstants*, TikTok ou un convertisseur YouTube-to-MP3 — l'enregistrement vocal appartient à son créateur et des remixes déposés circulent sur Content ID (risque de démonétisation ou piste mutée sur Reels).
- **Reproduction 100 % propre & libre de droits :**
  1. **Voie principale (API) :** ElevenLabs `POST /v1/sound-generation` (`fahhh_shock`, `1,2 s`, `48 cr`) pour générer une exclamation originale stylisée + option `fahhh_editorial` (`1,2 s`, `48 cr`, hybride vocal grave + impact sourd réverbéré) si la 1re prise sonne trop comique pour une affaire judiciaire.
  2. **Voie alternative à `0` crédit (la plus authentique) :** Une prise micro sèche de l'auteur lançant un « FAAAAH ! » bref et percutant, traitée en FFmpeg/NumPy : légère transposition `-1,5` demi-ton, saturation douce `tanh`, compression serrée `6:1`, passe-haut `140 Hz` + réverbe hall `1,0 s` (`aecho` multi-tap ou réponse impulsionnelle courte).
  3. **Dosage narratif anti-lassitude :** En 2026, le public Reels/YouTube note une fatigue dès que `fahhh` est spammé façon *brainrot*. Pour garder la crédibilité documentaire juridique d'AKTE 10, on le limite strictement à **2 occurrences maximum sur 91 s** : **`b12` (`faillite`)** et **`b15` (`BGH قلبات الموازين`)** — **jamais** ailleurs, et **jamais** sur `b11`.

### 1.2 Typologie des SFX qui performent en Reels / storytelling documentaire (2025–2026)
D'après les standards actuels des kits court-format et documentaires (architecture en 4 piliers *Whooshes · Risers · Impacts · Micro-clicks*, ex. Ghosthack, Mixkit, *InstaSounds* / A Sound Effect, Motion Array, Envato) :
- **Transitions & mouvement caméra :** *zoom whoosh* (balayage d'air Doppler grave-médium collé aux zooms avant/arrière), *whip pan / fast swipe* (`0,5 s` sec et directionnel `L↔R` sur les *jump cuts* et bascules de cartes), *paper swoosh* (transition organique cohérente avec des archives).
- **Tension & anticipation :** *tension riser / reverse swell* (`2,0–2,5 s`, coupé net **2–3 frames avant l'impact** pour créer un appel d'air), *short reverse micro-riser* (`1,0 s`) avant un chiffre ou une date charnière.
- **Impacts & retournements :** *editorial sub-bass drop* (`85 → 28 Hz` + 2e/3e harmonique saturée pour exister sur HP iPhone), *low Vine-style boom subtil* (thud rond réverbéré sans saturation mème excessive), *shock vocal `fahhh`*.
- **Ruptures de rythme / twists :** *tape stop* (ralentissement exponentiel de la bande musicale sur une objection), *record scratch / vinyl brake* bref (`0,6 s` pour casser net une fausse croyance juridique).
- **Rétention, UI & preuves :** *crisp soft pop / bubble* (badges, liste CTA), *subtle sparkle glint chime* (surlignages jaunes `250.000 €`, `BGH`, Constitution), *camera shutter / freeze click* (figer une date/décision clé), *counter clicks* (défilement rapide de chiffres `80`, `250.000 €`, `100.000 €`).
- **Textures documentaires signature AKTE 10 :** papier cadastral déplié, feuillet d'acte, plume/feutre surligneur, sceau de cire, tampon encreur bois, marteau de juge, ciseaux tranchant un ruban, liasse de billets (*cash snap*), factures froissées, parchemin qui craque, tasse en céramique, gravier de ferme, coups toqués bois, combiné décroché, double battement cardiaque feutré.
- **Sources CC0 / gratuites complémentaires** *(optionnelles, hors script automatique ; ne pas y prendre le clip original `fahhh`)* : **Mixkit** (licence Mixkit gratuite pour *whooshes*/transitions), **Freesound.org** (filtre strict **CC0 1.0 Public Domain**), **Pixabay SFX** (vérifier l'absence de dépôt Content ID tiers).

---

## 2. Quota ElevenLabs réel & budget calibré

Relevé en direct via `GET /v1/user/subscription` le **11/12/2026 à 19:00 UTC** *(clé lue localement via `$ELEVEN_KEY_FILE`, jamais affichée)* :

| Paramètre du compte | Valeur | Incidence production |
|---|---|---|
| **Plan (`tier`)** | `starter` (`active`, mensuel) | **Licence commerciale incluse** (Reels / YouTube / monétisation). |
| **Extension hors-forfait** | `can_extend_character_limit: false` | **Plafond dur** : aucun dépassement possible, garder une marge confortable. |
| **Consommé / Limite** | `41 156` / `48 779` crédits | — |
| **Quota restant** | **`7 623` crédits** | Reset prévu le **`21/12/2026 à 08:46:52 UTC`**. |
| **Format API Starter** | `mp3_44100_128` | Passer `?output_format=mp3_44100_128` (`192 kbps` = Creator+, `WAV/PCM 44.1 kHz` = Pro+). |

> [!CAUTION]
> **Règle de facturation critique (`/v1/sound-generation`) :** Toujours envoyer `duration_seconds` explicitement (`0.5` à `3.0`).
> - Avec `duration_seconds` manuel : **`40` crédits / seconde** (`20 cr` pour `0,5 s`, `48 cr` pour `1,2 s`).
> - Sans `duration_seconds` (`null` / durée auto) : **`200` crédits forfaitaires / génération** — 24 sons coûteraient `4 800 cr` au lieu de **`1 092 cr`** (`+3 708 cr` gaspillés, faisant déborder le quota avec la musique !).
> - Toujours logger l'en-tête HTTP `character-cost` de chaque réponse, garder le modèle stable par défaut `eleven_text_to_sound_v2` *(ne tester `eleven_text_to_sound_v3` que ponctuellement sur `fahhh_shock` avec fallback `v2` en cas d'erreur `Unknown model`)*, et limiter la concurrence à **4 requêtes en parallèle**.

### Tableau budgétaire estimatif (sur `7 623` crédits restants)

| Poste | Détail | Base tarifaire | Nominal | Enveloppe sécurisée |
|---|---|---|---:|---:|
| **SFX — Famille A (Reels)** | **9 sons** ElevenLabs (`9,0 s`) | `40 cr / s` | `360 cr` | `360 cr` |
| **SFX — Famille B (Foley)** | **15 sons** ElevenLabs (`18,3 s`) | `40 cr / s` | `732 cr` | `732 cr` |
| **Synthèse NumPy locale** | **8 sons** (`sub_drop_pure`, `tape_stop`, `pop_soft`, `glint_chime`, `clock_tick`, `counter_click`, `stone_pop`, `heartbeat_low`) | Local | `0 cr` | `0 cr` |
| **Optionnels / replis EL** | Jusqu'à 6 variantes facultatives (`5,0 s`, voir § 3.3) | `40 cr / s` | `0 cr` | `200 cr` |
| **Buffer régénérations SFX** | ~6–8 retries ciblés (dont 2e/3e prise `fahhh_shock`, `~9,5 s`) | `40 cr / s` | `160 cr` | `380 cr` |
| **QA Scribe v2 (optionnel)** | Bout-à-bout `27,3 s` (`~0,46 min`), `tag_audio_events=true` | `~330 cr / min` | `152 cr` | `180 cr` |
| **Musique `/v1/music`** | `music_v1`, `mp3_44100_128`, **`~91 s`** (`voice.wav`) ou `~96,6 s` (+affiche) | `~900 cr / min` *(réserve haute demandée)* | `1 450 cr` | **`3 000 cr`** |
| **TOTAL** | — | — | **`2 854 cr`** | **`4 852 cr`** |
| **Solde conservé après prod** | `7 623 − TOTAL` | — | **`4 769 cr` (63 %)** | **`2 771 cr` (36 %)** |

*(Même dans le scénario prudent maximal — 24 sons core + les 6 variantes optionnelles + ~35 % de retries + QA Scribe + **3 000 cr** réservés pour 2 essais musique — il reste **`~2 771` crédits** de marge sous le plafond Starter.)*

---

## 3. Catalogue complet (24 sons ElevenLabs core + 8 synthèses NumPy = 32 briques)

### Suffixes API recommandés dans `sons.py`
Ne **pas** appliquer l'ancien suffixe `no whoosh, no cinematic effect` sur la Famille A. Définir 4 suffixes distincts :
- `REELS_FX` = `" Clean modern short-form video editing sound effect, punchy studio mix, crisp transients, tight tail. No background music, no melody, no speech."`
- `REELS_VOCAL` = `" Isolated viral short-form editing sound effect, clean studio compression. No background music, no melody, no instruments, no crowd."` *(pour `fahhh_shock` uniquement)*
- `FOLEY_DRY` = `" Realistic foley recording, close microphone, dry small room, single clean acoustic sound. No music, no whoosh, no synth, no voices, no vibration buzz."`
- `AMB_LOOP` = `" Seamless steady ambient background recording, soft natural stereo width, constant level. No music, no voices, no speech, no sudden spikes."` *(avec `"loop": true`)*

---

### 3.1 Famille A — Effets viraux Instagram Reels (motion, tension & twists)

#### A1. Sons générés via ElevenLabs `/v1/sound-generation` (`9` sons · `9,0 s` · `360 cr`)

| # | Nom | Durée (`s`) | Cr. | Prompt anglais optimisé (`+ suffixe`) | `prompt_influence` | Pan / sweep défaut | Scènes cibles (`beats.js` v4) |
|---|---|---:|---:|---|---:|---|---|
| 1 | `fahhh_shock` | `1.2` | `48` | `Dramatic viral meme-style single guttural male vocal exclamation shouting "FAAAH!", explosive raspy breathy F-attack bursting into a tense descending open "aaah" tone of shock and disbelief, drenched in bold wide hall echo reverb tail fading out cleanly.` *(+ `REELS_VOCAL`)* | `0.45` | `C` *(réverbe `CL–CR`)* | **`b12@faillite`**, **`b15@الموازين`** *(MAX 2× — JAMAIS `b11` !)* |
| 2 | `zoom_whoosh` | `0.7` | `28` | `Smooth punchy modern cinematic zoom-in air whoosh transition, deep tight low-mid body sweeping rapidly upward in pitch then cutting clean with subtle Doppler air pressure.` *(+ `REELS_FX`)* | `0.60` | `L→R` ou `R→L` *(±0,45)* | `b1` (entrée), `b6`, `b7a`, `b15`, `b17`, `b20` *(variantes ×1,25 / reverse en mix)* |
| 3 | `whip_swipe` | `0.5` | `20` | `Ultra-fast snappy whip-pan swoosh swipe transition for dynamic social media reel cut, crisp focused air snap, very short dry decay, tight high-mid energy.` *(+ `REELS_FX`)* | `0.65` | `L→R` / `R→L` *(±0,55)* | `b3`, `b4`, `b8`, `b7`, `b12` *(à `43,77`, jamais avant !)*, `b13`, `b16`, `b19`, `b21` |
| 4 | `riser_tension` | `2.2` | `88` | `Modern documentary suspense tension riser swell, reverse filtered airy shimmer layered with muted dark bowing pulse building steadily in intensity and pitch to a tight abrupt cutoff at the end, no final hit.` *(+ `REELS_FX`)* | `0.55` | `CL+CR` → `L+R` | `b14→b15` *(avant `BGH`)*, `b16→b17` *(avant verdict `Hamm`)* |
| 5 | `riser_short` | `1.0` | `40` | `Fast crisp one-second reverse noise and tonal suction riser leading into a reveal cut, smooth exponential swell stopping dead silent right at the peak, no boom.` *(+ `REELS_FX`)* | `0.55` | `C` → `CL+CR` | `b1` *(avant `250 ألف`)*, `b12` *(`44,00→44,75`, STRICTEMENT après `43,77` !)*, `b20` *(avant `100 ألف`)* |
| 6 | `boom_twist` | `1.4` | `56` | `Subtle editorial low cinematic boom impact like a refined modern Vine boom for documentary plot twist, round tight sub-bass thump with warm dark midrange knock and controlled medium reverb tail, not distorted or overblown.` *(+ `REELS_FX`)* | `0.55` | `C` | `b1@250`, `b7a@250`, `b12@ومفاجأة`, `b14@رفضات`, `b17@حكمات`, `b20@الـApprobation` |
| 7 | `record_scratch` | `0.6` | `24` | `Short sharp single vinyl record scratch brake stop, turntable needle pulled cleanly backward halting momentum for a sudden narrative twist, crisp dry analog texture.` *(+ `REELS_FX`)* | `0.65` | `C` / `CL` | `b14@رفضات` *(ou `b19@كيعنيش` — 1 à 2× max)* |
| 8 | `shutter_snap` | `0.6` | `24` | `Crisp vintage mechanical DSLR camera shutter click and mirror snap freezing a documentary evidence photo, tight tactile metallic transient, dry clean close pickup.` *(+ `REELS_FX`)* | `0.70` | `C` / `CR` | `b5@1985`, `b7@بوثيقة`, `b15@الـBGH`, `b18@نهائي` |
| 9 | `cash_snap` | `0.8` | `32` | `Crisp satisfying riffle snap of fresh thick euro paper banknotes fanned and snapped smartly between fingers once, sharp snappy paper texture, bright close studio microphone.` *(+ `REELS_FX`)* | `0.65` | `CL` / `C` | `b1@أورو`, `b7a@أورو`, `b20@أورو` |

#### A2. Effets Reels synthétisés en NumPy haute précision (`4` sons · **`0 cr`**)
*(Rendu plus pur, zéro boue `mp3_44100_128`, calage exact à la frame ; replis ElevenLabs fournis en § 3.3 si besoin.)*

| # | Nom | Durée (`s`) | Recette NumPy / FFmpeg (`44,1 kHz`, float32 → stereo) | Pan | Scènes cibles |
|---|---|---:|---|---|---|
| N1 | `sub_drop_pure` *(couvre `sub_drop`)* | `1.10` | Sweep sinusoïdal exponentiel `85 Hz → 28 Hz`, attaque cosine `6 ms` (zéro clic), micro-transient passe-bas `180 Hz` (`18 ms`), déclin exp. `τ = 0,34 s` + **couche mobile** : `tanh(2,8 × x)` filtrée passe-bande `100–220 Hz` mixée à `−7 dB` sous la fondamentale pour rester percutante sur HP iPhone. | `C` | `b1@250`, `b12@faillite` *(sous `fahhh_shock`)*, `b15@قلبات`, `b17@حكمات`, `b20@لـ100` |
| N2 | `tape_stop` | `0.65` | **Deux modes :** (a) idéal dans `mixage.py` : capturer les `0,40 s` réelles de `music.mp3` au point de coupe et les ré-échantillonner (`np.interp`) avec vitesse instantanée `v(t) = 1.0 → 0.06` (courbe cubique) + passe-bas glissant `8 kHz → 350 Hz` + fade `25 ms` ; (b) standalone : même descente sur un accord chaud filtré. | `C` | `b18@ماشي نهائي` *(gel suspendu)*, `b19@كيعنيش` *(stop « pas de feu vert »)* |
| N3 | `pop_soft` | `0.09` | Bulle/pop UI mat et chaleureux : chirp sinusoïdal `290 → 760 → 480 Hz` sur `55 ms` + harmonique `2f` à `−16 dB`, enveloppe attaque `4 ms` / relâche exp. `18 ms`, passe-haut `180 Hz`. Zéro dureté plastique. | `CL` / `CR` | `b4@عائلتو`, `b8` (puces), `b13` (3 créanciers en cascade `+0/0,09/0,18 s`), `b21` (`طبيب` / `l'infirmier` / `l'aide-soignant` / CTA) |
| N4 | `glint_chime` | `0.65` | Éclat cristallin éditorial discret (non enfantin) : partiels purs légèrement désaccordés (`2093 Hz`, `2637 Hz`, `3136 Hz`, `4186 Hz` à `0 / −4 / −8 / −15 dB`), attaque douce `12 ms`, léger trémolo `11 Hz` (`15 %`), déclin exp. `τ = 0,20 s`, étalement stéréo micro-delay `6 ms`. | `C` / `CR` | `b1@2,3 هكتار`, `b6@الـHausarzt`, `b15@الموازين` *(écho léger)*, `b16@الدستور`, `b20@لـ100` |

---

### 3.2 Famille B — Foley acoustique naturel (immersion, preuves & gestes)

#### B1. Sons générés via ElevenLabs `/v1/sound-generation` (`15` sons · `18,3 s` · `732 cr`)

| # | Nom | Durée (`s`) | Cr. | Prompt anglais optimisé (`+ suffixe`) | `prompt_influence` | Pan / sweep défaut | Scènes cibles (`beats.js` v4) |
|---|---|---:|---:|---|---:|---|---|
| 10 | `map_unfold` | `1.0` | `40` | `Large thick folded paper cadastral land map unfolded briskly flat onto a solid wooden desk by hand, crisp heavy paper creases snapping open.` *(+ `FOLEY_DRY`)* | `0.65` | `L→R` *(±0,45)* | `b1@أرض`, `b7a@الأرض`, `b12` *(sortie nette silence à `43,77`)*, `b17@تسلم`, fin affiche |
| 11 | `page_flip` | `0.6` | `24` | `Single crisp thick legal document paper sheet turned cleanly by hand over a wooden table, brisk natural dry rustle.` *(+ `FOLEY_DRY`)* | `0.70` | `L→R` / `R→L` *(±0,35)* | `b6@وفـ2015`, `b7@وهادشي`, `b11` *(très doux `−24 dB`, LPF `3 kHz`)*, `b13`, `b14`, `b15`, `b17`, `b19` *(varier vitesse `0,85–1,2×`)* |
| 12 | `pen_sign` | `1.2` | `48` | `Fountain pen nib scratching briskly across thick notary parchment paper to sign a handwritten signature, realistic ink-on-grain friction.` *(+ `FOLEY_DRY`)* | `0.65` | `CL→C` | `b7@وبـVertrag`, `b9@موثقة` *(extrait court `0,5 s`)* |
| 13 | `wax_seal` | `0.8` | `32` | `Heavy brass notary seal pressed firmly down into warm sealing wax on stiff cardstock parchment over a wooden desk, tight dense muted press and slight paper lift.` *(+ `FOLEY_DRY`)* | `0.65` | `CR` / `C` | `b7@بوثيقة`, `b9@موثقة` |
| 14 | `stamp_thud` | `0.7` | `28` | `Heavy wooden official rubber stamp slammed firmly once onto a thick paper folder on a solid oak desk, decisive crisp thud and slight spring click.` *(+ `FOLEY_DRY`)* | `0.70` | `C` / `CR` | `b12@faillite` *(couche foley)*, `b14@رفضات`, `b17` *(variante `−4 st` ×3 piles de dossiers)*, `b19@ممنوع / ميراث` |
| 15 | `gavel_slam` | `1.0` | `40` | `Single authoritative wooden courtroom judge gavel struck decisively onto a hardwood sounding block, crisp natural wood crack with subtle short courtroom decay.` *(+ `FOLEY_DRY`)* | `0.70` | `C` / `CR` | `b14@محاكم` *(variante `T2a`, `+1 st` sec)*, `b17@حكمات` *(variante `T2b`, `−2,5 st` grave lourd)* |
| 16 | `paper_burst` | `1.2` | `48` | `Leather briefcase clasp popping suddenly open followed immediately by a chaotic burst of crumpled paper bills and invoices rustling and scattering across a desk.` *(+ `FOLEY_DRY`)* | `0.55` | `L+R` | `b12@faillite` *(couplé à `fahhh_shock` + `sub_drop_pure`)* |
| 17 | `paper_crack` | `0.9` | `36` | `Thick framed stiff certificate parchment paper sharply bending, cracking and starting to tear slightly, tense crisp dry fiber snap.` *(+ `FOLEY_DRY`)* | `0.65` | `CR` | `b20@يخسر` → `الـApprobation` |
| 18 | `teacup_clink` | `0.7` | `28` | `Warm ceramic teacup set down gently onto a matching porcelain saucer resting on a wooden farmhouse kitchen table, delicate comforting single clink.` *(+ `FOLEY_DRY`)* | `0.70` | `C` | `b5@كتعتاني` |
| 19 | `footsteps_gravel` | `1.8` | `72` | `Three slow steady footsteps of leather boots walking across dry countryside farm courtyard gravel, distinct natural stone crunch on each step.` *(+ `FOLEY_DRY`)* | `0.65` | `L→CL` | `b3@الفلاح` *(3 pas lents)*, `b4@عائلتو` *(filtré LPF `1,8 kHz`, pan `CL→L`)*, `b6@كيمشي` *(×1,18 vif, `R→CR`)* |
| 20 | `door_knock` | `0.9` | `36` | `Two polite firm knuckle knocks on a solid wooden front house door of a countryside home, natural hollow wood resonance, dry close mic.` *(+ `FOLEY_DRY`)* | `0.70` | `L` / `CL` | `b8@بزيارات` |
| 21 | `phone_pickup` | `0.8` | `32` | `Solid plastic telephone handset picked up cleanly off a wooden bedside table, soft dry tactile knock and click of lifting the casing. No vibration buzz, no ringtone, no dial tone, no beep, no notification sound.` *(+ `FOLEY_DRY`)* | `0.75` | `C` / `CR` | `b8@des téléphones` *(ZÉRO vibreur !)* |
| 22 | `ribbon_snip` | `0.7` | `28` | `Sharp steel tailor scissors closing with one clean crisp decisive metallic snip cutting straight through a taut woven fabric ribbon.` *(+ `FOLEY_DRY`)* | `0.70` | `C` | `b15@قلبات` *(ruban de blocage tranché par le BGH)* |
| 23 | `farm_breeze` | `3.0` | `120` | `Gentle calm rural German countryside afternoon breeze brushing softly through tall meadow grass and distant tree leaves, peaceful open air atmosphere.` *(+ `AMB_LOOP`, `"loop": true`)* | `0.50` | `L+R` *(large)* | Lit très discret en crossfade sous `b3 → b5` (`6,03 → 18,45 s`) |
| 24 | `court_room` | `3.0` | `120` | `Very quiet calm natural room tone of a large empty European courthouse hall, subtle neutral spacious air ambience only.` *(+ `AMB_LOOP`, `"loop": true`)* | `0.50` | `L+R` *(large)* | Lit très discret en crossfade sous `b14 → b18` (`53,83 → 73,58 s`) |

#### B2. Synthèses acoustiques / rythmiques NumPy calées à la frame (`4` sons · **`0 cr`**)

| # | Nom | Durée (`s`) | Recette NumPy (`44,1 kHz`) | Pan | Scènes cibles |
|---|---|---:|---|---|---|
| N5 | `clock_tick` | `0,08` / coup | Paire mécanique bois **`tic`** (bande passante `1,9 kHz` + `3,8 kHz`, `Q=10`, burst `18 ms`) et **`tac`** (`1,45 kHz` + `3,0 kHz`, `Q=9`, corps bois `420 Hz`, `22 ms`). Espacement exact dicté par l'animation visuelle : `0,50 s` régulier sur `b11` (`38,57 → 40,05`), ralentissement (`40,58`), **dernier « tac. » sec à `40,96 s`, puis `−∞ dB` absolu !** | `CR` | `b11` (`38,57 → 40,96 s`, **arrêt net à `40,96 s`**) |
| N6 | `counter_click` | `0,025` / tick | Micro-clic mécanique sec (impulsion filtrée `2,6–4,8 kHz`, déclin `6 ms`, légère variation pitch `±3 %` pour éviter l'effet robot) répété en rafale `6–8` coups décélérants (*ease-out*) pendant le roulement des chiffres. | `C` / `CL` | `b1@250` (`250.000 €`), `b3@80` (`80 ans`), `b7a@250`, `b20@لـ100` (`100.000 €`) |
| N7 | `stone_pop` | `0,12` / coup | Impact sec bois-pierre de borne cadastrale posée sur table (sinus décroissant `260 → 115 Hz` sur `35 ms` + bruit bande `900–2200 Hz` `15 ms`), déclenché en cascade `1-2-3-4` (`+0 / +0,09 / +0,18 / +0,27 s`, légère montée pitch `+0/+1/+2/+3 st`). | `CL→CR` | `b1@2,3 هكتار`, `b7a@الأرض` |
| N8 | `heartbeat_low` | `0,78` / cycle | Double battement grave feutré **`lub-dub`** (`58 → 38 Hz` à `0,00 s` ; `66 → 42 Hz` à `0,24 s`, `-2 dB`), filtre passe-bas `130 Hz`, enveloppe organique ronde. **Strictement interdit pendant `b11@end → b12` !** | `C` | `b9@وقتما مات` (`37,35 → 38,25 s`, 1 cycle seul, coupé net **avant** `b11` !) et optionnel `b17@حكمات` (`−0,8 s` avant) |

---

### 3.3 Variantes / replis ElevenLabs optionnels *(hors pack core · `6` sons max · `5,0 s` · `200 cr`)*
À n'activer que si l'écoute QA montre qu'une version NumPy manque de grain organique ou que `fahhh_shock` fait trop comique :

| Nom | Durée (`s`) | Cr. | Prompt anglais | `prompt_influence` | Quand l'activer |
|---|---:|---:|---|---:|---|
| `fahhh_editorial` | `1.2` | `48` | `Hybrid viral shock impact blending a deep strained raspy male vocal gasp "faaah!" tucked behind a punchy dark low brass-like drop with sleek moody hall reverb tail, intense documentary plot-twist energy, serious not goofy.` *(+ `REELS_VOCAL`)* | `0.45` | Si `fahhh_shock` sonne trop « mème cartoon » sur `b15` (BGH). |
| `sub_drop` | `1.1` | `44` | `Clean cinematic sub-bass drop impact swooping deep down from warm chest punch to low rumble with subtle airy transient hit on frame one, tight tail.` *(+ `REELS_FX`)* | `0.60` | En couche texture par-dessus `sub_drop_pure` NumPy. |
| `tape_stop_el` | `0.8` | `32` | `Smooth classic analog cassette tape machine power-down stop effect, pitch winding rapidly downward to dead silence, warm subtle hiss.` *(+ `REELS_FX`)* | `0.60` | Seulement si le pitch-drop NumPy sur `music.mp3` n'est pas utilisé. |
| `glint_chime_el` | `0.8` | `32` | `Subtle refined single high crystalline sparkle glint chime ping, delicate bright shimmer fading smoothly in under a second, editorial documentary highlight.` *(+ `REELS_FX`)* | `0.60` | Si `glint_chime` NumPy paraît trop synthétique. |
| `pop_soft_el` | `0.5` | `20` | `Single clean warm organic bubble pop UI accent sound, gentle muted pluck, ultra short tight finish, pleasant modern explainer reel click.` *(+ `REELS_FX`)* | `0.65` | Si `pop_soft` NumPy manque de rondeur. |
| `marker_swipe` | `0.6` | `24` | `Single brisk firm stroke of a broad chisel-tip yellow highlighter marker sliding horizontally across thick matte paper, clean soft fibrous squeak.` *(+ `FOLEY_DRY`)* | `0.70` | Pour souligner `250.000 €` (`b1`), `1985` (`b5`) et `100.000 €` (`b20`). |

---

## 4. Mapping rapide scène par scène (`b1` → `b21`, `voice.wav` = `90,986 s`)

*(Toutes les entrées seront ancrées par `bN@mot` dans `mixage.py` — horodatages indicatifs issus de `timings.js` actuel. Règle anti-surcharge : **max 2 SFX actifs simultanément** hors lit d'ambiance.)*

| Beat | Fenêtre (`s`) | Couche A — Reels (motion & twists) | Couche B — Foley / NumPy | Note de mix & pan |
|---|---|---|---|---|
| **`b1`** *(Hook `250k € / 2,3 ha`)* | `0,14 → 5,70` | `zoom_whoosh` (`0,05`), `riser_short` (`1,75→2,72`, cut 80 ms avant `250`), `boom_twist` + `sub_drop_pure` (`2,80`), `cash_snap` (`3,71`), `glint_chime` (`4,50`) | `map_unfold` (`0,14` `L→R`), `counter_click` (`2,75→3,40`), `stone_pop` ×4 (`5,05` `CL→CR`) | Accroche ultra-vivante 0–5 s ; duck `boom_twist` à `−12 dB` sous `250`. |
| **`b3`** *(Fermier 80 ans)* | `6,03 → 9,84` | `whip_swipe` (`5,98` `L→R`, doux `−17 dB`) | `farm_breeze` (`6,03→18,45`, `−34 dB`), `footsteps_gravel` (`6,20` `L→CL`), `counter_click` (`8,05`, 4 ticks doux) | Entrée humaine calme après le punch du hook. |
| **`b4`** *(Refus famille / Heim)* | `9,98 → 14,30` | `whip_swipe` (`9,95` `R→L`), `pop_soft` (`10,52` `CL`) | `footsteps_gravel` *(LPF, `10,55` `CL→L`)*, `stamp_thud` *(doux `−16 dB`, `11,13` `ورافض`)* | Reste organique et empathique. |
| **`b5`** *(Dame depuis 1985)* | `14,44 → 18,45` | `shutter_snap` (`16,61` `1985`, `CR`) | `teacup_clink` (`17,86` `C`) + `farm_breeze` en fade-out à `18,50` | Chaleur domestique ; zéro gros impact. |
| **`b6`** *(Hausarzt 2015)* | `18,59 → 22,81` | `zoom_whoosh` (`18,55` `L→R`), `glint_chime` *(très doux `−20 dB`, `20,03` `Hausarzt`)* | `page_flip` (`18,59`), `footsteps_gravel` *(×1,18 vif, `22,20` `R→CR`)* | Bascule temporelle `1985 → 2015` fluide. |
| **`b7a`** *(Décision legs `250k €`)* | `23,12 → 28,40` | `zoom_whoosh` (`23,08` `R→L`), `boom_twist` *(retenu `−14 dB`, `27,17` `250`)*, `cash_snap` (`28,14` `أورو`) | `map_unfold` (`26,06`), `counter_click` (`27,15→27,75`) | Montée d'enjeu sobre avant le contrat. |
| **`b8`** *(Promesses visites + tél.)* | `28,54 → 31,90` | `whip_swipe` (`28,50` `L→R`), `pop_soft` (`29,71` `واعدو`) | `door_knock` (`30,26` `L`), **`phone_pickup` (`31,21` `C`)** | **ZÉRO vibreur / sonnerie sur `des téléphones` !** |
| **`b7`** *(Notaire & `Vertrag`)* | `32,02 → 36,09` | `whip_swipe` (`31,98` `R→L`), `shutter_snap` (`35,49` `بوثيقة`) | `page_flip` (`32,02`), `pen_sign` (`34,24` `CL→C`), `wax_seal` (`35,30` `CR`) | Signature notariale tactile très crédible. |
| **`b9`** *(Clause au décès)* | `36,23 → 38,43` | *(aucun effet pop/viral — gravité naissante)* | `wax_seal` *(doux, `36,67`)*, `heartbeat_low` *(1 seul cycle `37,35→38,15`, fade net avant `38,40`)* | Prépare la sobriété de `b11`. |
| **`b11`** *(Décès `15.01.2018`)* | `38,57 → 40,96` | **AUCUN EFFET REELS** | `page_flip` *(étouffé `−24 dB`, `38,57`)* + `clock_tick` (`38,57 → 40,96` `CR`, ralentit puis **STOP net à `40,96`**) | Musique en `fade-out` complet terminé à **`40,96 s`**. |
| **PAUSE DÉCÈS** | **`40,96 → 43,72`** | **INTERDIT (`−∞ dB`)** | **INTERDIT (`−∞ dB`)** — zéro horloge, zéro ECG, zéro bruit, zéro pré-riser | **Respect absolu (`2,76 s` + éventuel `hold` vidéo).** |
| **`b12`** *(Twist `faillite`)* | `43,77 → 46,47` | `whip_swipe` (`43,77`, sortie **à sec**), `riser_short` (`43,95→44,72`), `boom_twist` (`44,79` `ومفاجأة`), **`fahhh_shock` #1 + `sub_drop_pure` (`46,11` `faillite`)** | `map_unfold` *(sec, `43,77`)*, `paper_burst` (`46,11` `L+R`), `stamp_thud` (`46,20` `C`) | **Gros contraste après silence !** Traîne de `fahhh_shock` duckée `−6 dB` dès `46,59` (`b13`). |
| **`b13`** *(Insolvenzverwalter)* | `46,59 → 53,51` | `whip_swipe` (`46,56` `R→L`), `pop_soft` ×3 (`50,06` créanciers/dettes) | `page_flip` (`46,60`), `footsteps_gravel` *(×1,15 sec, `47,05` `R→C`)*, `stamp_thud` *(doux `−15 dB`, `51,60`)* | Entrée autoritaire de l'administrateur. |
| **`b14`** *(2 tribunaux 2024 : rejet)* | `53,83 → 58,57` | `record_scratch` (`54,25` `رفضات`) + `boom_twist` (`54,32`), `riser_tension` (`56,50→58,62` vers BGH) | `court_room` (`53,83→73,58`, `−35 dB`), `page_flip` (`53,83`), `gavel_slam` *(`+1 st`, `55,25` `C`)*, `stamp_thud` (`57,13`) | `riser_tension` coupé **90 ms avant `b15` (`58,71`)**. |
| **`b15`** *(BGH 2025 : retournement)* | `58,71 → 62,42` | `zoom_whoosh` (`58,71` `L→R`), `shutter_snap` (`59,49` `BGH`), **`fahhh_shock` #2 + `sub_drop_pure` (`60,16` `الموازين:`)**, `glint_chime` (`60,35`) | `page_flip` (`58,71`), `ribbon_snip` (`59,91` `C`, `قلبات`) | **Twist n° 2 :** la respiration après `الموازين:` (`60,64→60,81`) laisse percer la réverbe `fahhh`. |
| **`b16`** *(Liberté / Constitution)* | `62,57 → 67,20` | `whip_swipe` (`62,54` `L→R`), `glint_chime` (`66,73` `الدستور`), `riser_tension` *(court `1,4 s`, `65,85→67,25`)* | `page_flip` (`62,57`) | Respiration solennelle puis montée vers 2026. |
| **`b17`** *(OLG Hamm 2026 : verdict)* | `67,35 → 72,17` | `zoom_whoosh` (`67,35` `R→L`), `boom_twist` + `sub_drop_pure` (`69,37` `حكمات`) | `page_flip` (`67,35`), `gavel_slam` *(`−2,5 st` lourd, `69,37` `CR`)*, `map_unfold` *(glissé `70,26` `L→R`)*, `stamp_thud` *(`−4 st` ×3, `71,10` `CL`)* | Climax judiciaire massif mais lisible. |
| **`b18`** *(Pas définitif !)* | `72,32 → 73,58` | **`tape_stop` (`73,03` `ماشي نهائي`)**, `shutter_snap` (`73,30`) | `court_room` solo `200 ms` après coupe musique | Effet de suspension ultra-moderne. |
| **`b19`** *(Pas de feu vert médecin)* | `73,70 → 77,19` | `whip_swipe` (`73,70` `L→R`), `pop_soft` (`74,84`) | `page_flip` (`73,70`), `stamp_thud` (`75,37` `CR`) | Ton pédagogique clair et incisif. |
| **`b20`** *(`100k €` & `Approbation`)* | `77,32 → 83,54` | `zoom_whoosh` (`77,32`), `riser_short` (`79,15→80,18`), `sub_drop_pure` (`80,26` `100`), `cash_snap` (`80,83`), `glint_chime` (`80,35`), `boom_twist` (`82,81` `Approbation`) | `counter_click` (`80,20→80,80`), **`paper_crack` (`82,26` `CR`, `يخسر`)** | Double pic sanction financière + diplôme fissuré. |
| **`b21`** *(Question débat / CTA)* | `83,86 → 90,55` | `whip_swipe` (`83,86` `L→R`), `pop_soft` ×3 (`84,61` `طبيب`, `85,04` `infirmier`, `86,01` `aide-soignant`), `pop_soft` + `glint_chime` doux (`90,24` `تعليق`) | `map_unfold` *(doux `−19 dB`, `90,55` si dézoom affiche finale)* | Ouverture légère, engageante, incite au commentaire. |

---

## 5. Mini-guide de bon dosage & mixage mobile (voix à −15 LUFS)

Objectif master final : **`loudnorm` 2 passes à −14 LUFS intégrés**, crête réelle **`−1,5 dBTP`**, AAC **`256 kb/s`** stéréo `44,1 / 48 kHz`.
La voix masterisée au **centre mono (`C`) à −15 LUFS** est la référence `0 dB`.

### 5.1 Niveaux cibles relatifs sous la voix (`dB`)

| Catégorie | Niveau relatif sous voix (`0 dB`) | EQ / dynamique clé | Rôle & garde-fou |
|---|---:|---|---|
| **Chocs viraux Reels (`fahhh_shock`, `boom_twist`)** | **−9 à −11 dB** *(dans un trou vocal)* · **−12 à −14 dB** *(sous syllabe)* | HPF `35 Hz`, creux dynamique `−3 dB` à `2,4 kHz` sous la voix, sidechain relâche `180 ms` | Doit faire sursauter sans avaler le mot suivant (`b13`, `b15`). **2 `fahhh` max.** |
| **Sub-drop (`sub_drop_pure`)** | **−10 à −13 dB** *(fond.)* | Harmoniques `tanh` `100–220 Hz` à `−7 dB` sous la fondamentale | Indispensable : le HP iPhone coupe sous `110–140 Hz`. |
| **Ruptures (`tape_stop`, `record_scratch`)** | **−12 à −15 dB** | HPF `100 Hz`, muter la musique `150–300 ms` juste derrière | L'arrêt de la musique crée 70 % de l'effet — inutile de pousser le volume. |
| **Transitions (`zoom_whoosh`, `whip_swipe`)** | **−14 à −18 dB** | HPF `90 Hz`, LPF `9 kHz`, pic calé sur la frame exacte du cut (`60 %` avant / `40 %` après) | Senti plus qu'écouté : fluidifie le montage sans souffler dans le micro. |
| **Risers (`riser_tension`, `riser_short`)** | **−24 → −13 dB** *(rampe exp.)* | HPF `140 Hz`, **coupure franche `65–100 ms` (2–3 frames) avant l'impact** | Le micro-silence *pre-drop* double le punch ressenti sans manger le headroom. |
| **Micro-UI & brillance (`pop_soft`, `glint_chime`, `shutter_snap`, `counter_click`, `cash_snap`)** | **−15 à −21 dB** | HPF `180 Hz`, léger de-harsh `−2 dB` vers `4–6 kHz` si agressif sur écouteurs | Claque proprement à bas volume dans le métro. |
| **Foley accents forts (`gavel_slam`, `stamp_thud`, `ribbon_snip`, `paper_burst`, `paper_crack`, `door_knock`, `phone_pickup`)** | **−11 à −15 dB** | HPF `80 Hz`, transient naturel préservé (ne pas écraser au limiteur) | Donne le poids physique et judiciaire des preuves. |
| **Foley gestes fins (`map_unfold`, `page_flip`, `pen_sign`, `wax_seal`, `teacup_clink`, `footsteps_gravel`, `stone_pop`, `clock_tick`, `heartbeat_low`)** | **−17 à −23 dB** | `heartbeat_low` LPF `130 Hz` ; `page_flip` `b11` LPF `3 kHz` à `−24 dB` | Texture tactile sous le récit. |
| **Ambiances (`farm_breeze`, `court_room`)** | **−32 à −37 dB** | HPF `120 Hz`, LPF `6 kHz`, crossfades `0,6 s` | Lie les coupes sans jamais créer de souffle perçu. |
| **Musique stéréo (`/v1/music`)** | **−11 à −14 dB** *(sous voix)* · **−8 dB** *(sans voix / affiche)* | Sidechain doux (`ratio 3:1`, att. `25 ms`, rel. `220 ms`) + EQ `−2 dB @ 300 Hz`, `−3 dB @ 2,8 kHz` | **`−∞ dB` strict de `40,96` à `43,72 s`.** |

### 5.2 Checklist QA automatique avant export final
- **Intelligibilité (`SNR ≥ 9 dB`) :** vérifier sur chaque beat parlé (`b1..b21`, fenêtres glissantes `300 ms`) que `RMS(voix) − RMS(musique + SFX + ambiances) ≥ 9,0 dB` *(seuls des transients percussifs `< 80 ms` comme un clic de marteau ou `shutter_snap` peuvent effleurer `7–8 dB` en crête instantanée)*.
- **Vérification du silence `b11` :** mesurer le niveau max crête entre `b11@end + 0,10 s` et `b12 − 0,05 s` → doit être **`< −70 dBFS`** (idéal `−∞ dBFS` numérique).
- **Vérification anti-vibreur :** écouter/taguer `phone_pickup.mp3` via Scribe (`tag_audio_events=true`) — rejeter tout tag `vibration`, `buzz`, `ringtone`, `beep`.
- **Stéréo safe mobile :** garder `voice`, `sub_drop_pure`, `boom_twist`, `fahhh_shock` (cœur) et `heartbeat_low` en **centre (`C`)** ; borner les pans/sweeps SFX à **`±0,55`** max pour qu'un mix sommé en **mono** (iPhone tenu verticalement) ne perde aucun transition ni impact.
- **Note musique (`musique.py`) :** conserver la direction acoustique sobre de `plan_son.md` (piano droit feutré, pizzicati graves, violoncelle solo, **sans** percussions EDM ni risers intégrés à la musique) pour éviter tout conflit spectral avec les risers/impacts Reels ajoutés séparément en piste SFX.
