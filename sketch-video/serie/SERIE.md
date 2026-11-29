# Série storytelling « cas réels » — bible de la série

Série Instagram de **@dr.aguilo** : chaque épisode raconte une histoire VRAIE, jugée en Allemagne, où un jeune
médecin (Assistenzarzt, PJler, médecin avec Berufserlaubnis) a été lourdement sanctionné pour une erreur qu'il
aurait pu éviter s'il avait connu UNE règle. But : protéger les médecins qui arrivent en Allemagne, pas les juger.

Nom de travail : **AKTE** (le dossier du tribunal). Proposition : « Akte Assistenzarzt » — à confirmer par l'auteur.

## Format fixe

- Reel 1080×1920, 60–90 s, préréglage `instagram` du moteur.
- **Public : grand public** (parents, patients, étudiants, médecins), pas seulement les médecins. On dit dès la
  1re phrase que ça se passe **en Allemagne** ; chaque terme allemand est traduit à l'écran et expliqué une fois à l'oral.
- **Texte parlé écrit par l'auteur** : Claude donne un guide (idée de chaque scène + mots exacts), l'auteur
  enregistre avec ses mots, puis transcription → `beats.js`. (La darija écrite par Claude sonne « IA ».)
- Narration en **darija** (voix clonée ElevenLabs « yassine », modèle eleven_v4), répliques des personnages et
  phrases du tribunal en **allemand** (les vraies citations quand elles existent).
- Style : univers sketch du moteur (papier pointillé, encre, un seul accent jaune), mais en **scènes animées
  avec personnages** (pas un poster unique).
- Éléments récurrents d'un épisode à l'autre :
  1. ouverture : le dossier « AKTE 0X » qui s'ouvre (tampon du tribunal, année) ;
  2. narrateur : uniquement la voix (pas d'avatar, choix de l'auteur) ; « @dr.aguilo » en petit à la fin ;
  3. **le gel** : au moment de l'erreur, l'image se fige (tampon « STOP », cadre jaune) et le narrateur demande
     « شنو كنتي غادي دير؟ » ;
  4. la sentence : citation allemande exacte du tribunal ;
  5. **la carte « القاعدة »** (la règle) : une seule règle, à capturer en écran ;
  6. fin : « Akte 0X+1 » annoncée + appel à commenter.

## Règles de vérité (non négociables)

- Uniquement des faits publiés : jugement (de préférence), sinon au moins deux médias sérieux concordants.
- Aucun nom (médecin, soignant, patient, famille), pas de nom d'hôpital ; on cite le tribunal, l'année, la ville.
- Tout dialogue inventé est signalé à l'écran par l'étiquette « Rekonstruktion » ; les citations réelles sont
  marquées « Zitat Urteil » / « Zitat Gericht ».
- Si un fait est incertain, on ne le montre pas (ou on dit « selon la presse »).
- Dire si le jugement est définitif ou non ; ne jamais présenter un jugement non définitif comme acquis.
- La mort d'un patient se montre de façon symbolique, jamais choquante. Respect des familles.
- Légende Instagram : sources (tribunal + date + médias), « Keine Rechtsberatung », « Namen anonymisiert ».

## Épisodes

| # | Titre de travail | Statut |
|---|---|---|
| 01 | La seringue blanche (PJler, Bielefeld 2011) | **publié (nov. 2026)** — 1 min 32 ; ~11,7 k vues, 224 j'aime, 116 partages au 1er relevé — `videos/ep01-spritze/` (modèle) |
| 02 | « Il est juste bourré » (Assistenzärztin, urgences, Friedrichshafen 2023) | à vérifier à fond |
| 03 | Le procès-verbal de la KP (Berufserlaubnis retirée, Bavière 2023) | prêt (source primaire) |
| **AKTE 03** | « ما قالت والو » (Remonstrationspflicht, OLG Köln 2025, Revision nicht zugelassen) | **v5 (motion design : décor qui bouge, bulles refaites, transitions swipe), à valider** — 1 min 30, sa voix (×1,3) + intro — `videos/akte-koeln-schweigen/` (l'ancienne version reste dans `videos/ep02-schweigen/`) |
| 05 | Le certificat à 14 € (AU sans contact, Approbation retirée, Hamburg 2022) | prêt (source primaire) — protagoniste âgée de 80 ans : à dire clairement |
| **AKTE 02** | « Die Hotelgeburt » (Unna 2008, LG Dortmund 2014, BGH 2016, définitif) | **v8 (voix ×1,3, scène « une décision » refaite), à valider** — 1 min 41, intro avec sa photo — `videos/akte-unna-geburt/` (nouveau modèle) |
| — | Detmold 2019 (médecin 2 ans ½, infirmière acquittée ; appel, verdict déc. 2026) | script donné ; publier après l'appel — `videos/akte-detmold/` |
| — | Transfusionsfehler (AG Köln 16.05.2012, 613 Ls 3/12) | maquette existante de l'auteur : `videos/transfusionsfehler/` (poster animé, sans voix) — à intégrer à la série ? |

### Saison 2 — « ça peut t'arriver » (préparée avant la voix, direction dans `SAISON-2.md`)

Numéros PROVISOIRES. Texte à enregistrer : `saison-2-scripts.html` (généré par `tools/scripts_page.py`).
Ordre de publication conseillé (éloigner les histoires voisines) : 04, 07, 06, 08, 05, 09.

| # | Titre | Source et statut de vérité | Dossier |
|---|---|---|---|
| 04 | « 63 ساعة » (transfusion, Köln 2011) | AG Köln 16.05.2012, 613 Ls 3/12, lu en entier ; coupable sans peine (§ 60 StGB) ; Rechtskraft non publiée | `videos/akte-koeln-transfusion/` — **rendu final 28.11.2026** (voix de l'auteur, son, `instagram.md`) ; à publier |
| 05 | « بوحدهم فالليل » (nuit de garde, Krefeld 2008) | UNE brève de presse (Ärzte Zeitung 01.10.2010) ; 7 500 €, collègue acquitté ; tribunal et statut inconnus → « حسب الصحافة » obligatoire | `videos/akte-krefeld-nacht/` |
| 06 | « كلمة وحدة » (Methotrexat, Lehrte 2013) | presse (Ärzte Zeitung, dpa) ; Strafbefehle 9 000–13 500 € refusés, classement le 24.01.2017 contre 2 000–6 000 € à une association : PERSONNE condamné | `videos/akte-lehrte-mtx/` |
| 07 | « الگروپ » (WhatsApp, Siegburg 2026) | ArbG Siegburg 22.05.2026, 1 Ca 1741/25, lu en entier ; 1 000 € + interdiction ; pas définitif en juillet 2026, rien trouvé depuis | `videos/akte-siegburg-whatsapp/` — **AKTE 05 à l'écran (ordre de publication) ; rendu fini 29.11.2026** (voix ×1,2, `out/AKTE05_Gruppe_v1.mp4`, couverture, description) |
| 08 | « جوج حروف » (titre « Dr. », Düsseldorf 2019) | AG Düsseldorf 02.08.2019 : 60 × 250 € en 1re instance, jamais définitif ; culpabilité pour le titre confirmée dans un autre procès du même médecin (LG 2021, BGH 02.11.2022, définitif) ; pseudo @dr.aguilo à vérifier par l'auteur avant publication | `videos/akte-duesseldorf-titel/` |
| 09 | « غير سكران » (trauma crânien, Friedrichshafen 2023) | presse seulement ; AG Tettnang 04.05.2026 : 15 mois avec sursis + 20 000 € ; pas définitif en mai 2026 → publier après vérification | `videos/akte-friedrichshafen-nacht/` |

État au 27.11.2026 : dossiers, scénarios relus et storyboards faits ; décors et scènes en construction sur minutage
provisoire ; voix à enregistrer par l'auteur.

### Leçons d'AKTE 02 (détail dans le skill)
- Accroche = la sanction + décor travaillé ; intro « Yassine » (photo, j'aime/abonne) juste après ; pas de question
  au milieu. Voix ×1,5, rythme rapide, pauses seulement aux changements de contexte ; mots inutiles coupés.
- Personnages Persona nouveaux et vivants, couple sans chevauchements, chambre vue de face, médical expliqué en
  image, décès MONTRÉ, peine en icônes, sons naturels seulement, traductions arabes détachées et jamais recouvertes.

### Leçons d'AKTE 01 (à appliquer dès AKTE 02)
- Instagram rogne ~50 px de chaque côté sur iPhone : logo et étiquettes coupés à droite → tout le contenu important
  entre x 90 et 990, rien dans la colonne de boutons (x > 915, y 980–1650). Voir le skill, § Zones Instagram.
- L'auteur enregistre lui-même ; reprises à égaliser sur l'original ; montage par phrase ; ×1,3 ; pas de coupe de
  contenu sans son accord ; une carte de l'Allemagne dès qu'une ville est nommée ; la mort en scène muette.

### 01 — La seringue blanche
- Faits (vérifiés dans les deux jugements) : 22.08.2011, oncologie pédiatrique d'un hôpital de Bielefeld (NRW).
  Un étudiant en PJ (29 ans, une semaine sur la station) devait seulement prélever du sang ; il a cru devoir aussi
  donner la Refobacin. L'infirmière a posé à côté de l'enfant une seringue Luer sans étiquette de Cotrim-K sirop
  (oral) en le disant à la mère ; il lui tournait le dos. Il l'a injectée dans le cathéter central d'un garçon de
  10 mois (AML). Choc anaphylactique, décès à 12 h 28 après 3 h 30 de réanimation.
- Sanction : fahrlässige Tötung. AG Bielefeld 22.10.2012 (10 Ds-16 Js 279/11-1009/12) : 120 × 15 €.
  LG Bielefeld 14.08.2013 (011 Ns-16 Js 279/11-11/13) : 90 × 20 € (= 1 800 € aussi), définitif le 22.08.2013.
  Approbation obtenue en janvier 2013 ; inscription au Bundeszentralregister.
- Citation : « Da hätte der Angeklagte zumindest nachfragen müssen. » L'Organisationsverschulden de la clinique
  « ändere an der strafrechtlichen Verantwortlichkeit des Angeklagten nichts ».
- Règle : ne jamais injecter ce que tu n'as pas préparé toi-même ou que tu ne peux pas identifier avec certitude.
- Sources : LTO (lg-bielefeld-urteil-18-Js-279-11…), Ärzteblatt « Das kleinste Rad im Getriebe », Ärzte Zeitung
  « Fatale falsche Spritze ». Dossier détaillé : `videos/ep01-spritze/recherche.md`.

### 02 — « Il est juste bourré » (À VÉRIFIER avant d'écrire)
- Selon la presse : Klinikum Friedrichshafen, sept. 2023, Assistenzärztin de 38 ans aux urgences de nuit, patient
  de 18 ans (> 1,9 ‰) après accident de vélo, observation sans CT ; dégradation vers 3 h, arrêt vers 6 h ; CT :
  fracture du crâne + hématome ; décès. AG Tettnang (verdict annoncé mai 2026) : 15 mois avec sursis + 20 000 €,
  Berufsverbot demandé par le parquet et refusé, licenciement. **Non définitif.**
- Problème : vol.at et Schwäbische se contredisent (heure du décès ; un article parle d'un médicament
  antihypertenseur). Demander l'Az. et le communiqué à l'AG Tettnang avant le script.
- Plan B, même thème « escalader » : AG Nürtingen 04.12.2025, 16 Ds 326 Js 130982/23 — hémorragie du post-partum
  sans transfusion pendant des heures ; Assistenzärztin 6 mois avec sursis, Oberarzt 10 mois (sources secondaires).
- Sources : schwaebische.de (18-jaehriger-stirbt-vor-gericht…), vol.at (tragoedie-in-klinik-am-bodensee…).

### 03 — Le procès-verbal de la KP
- Médecin formé en Serbie, Berufserlaubnis 07.09.2022, échec à la Kenntnisprüfung 02.05.2023 ; procès-verbal :
  allemand limite « vor allem Verständnis », « mögliche Patientengefährdung ». Berufserlaubnis retirée avec effet
  immédiat le 05.07.2023. VG Augsburg 01.08.2023, Au 8 S 23.1160 (référé rejeté) : « Im Hinblick auf die Schwere
  der eventuell dann eintretenden Schäden ist das Risiko nicht hinnehmbar. »
- Parallèle : VG München M 27 SE 23.166 (09.02.2023, trois échecs à la KP, retrait confirmé).
- Règle : le procès-verbal de la KP part chez l'autorité ; ne passe pas la KP « pour essayer ».
- Contexte d'actualité : la nouvelle loi fait de la KP directe la règle pour les diplômes hors UE (Bundesrat
  08.05.2026 ; date d'entrée en vigueur à vérifier : 01.10 ou 01.11.2026 selon les sources).
- Source : gesetze-bayern.de Y-300-Z-BECKRS-B-2023-N-28014 (et …-2023-N-50729).

### 04 — « Je n'ai rien dit »
- Hystéroscopie ambulatoire (2016), ~2,5 L d'eau distillée comme liquide de rinçage ; l'hystéroscope opératoire servait
  à « essayer l'appareil » pour un autre Oberarzt (Dr. K.). Opérée par une Oberärztin (depuis 1 mois) et une
  Assistenzärztin, qui n'a rien dit « wegen der Hierarchie » tout en sachant que l'Oberärztin ne l'avait jamais fait.
  Arrêt cardiaque 11:30, décès 24 h plus tard. Dossier : `videos/ep02-schweigen/recherche.md`.
- OLG Köln 27.01.2025, 5 U 69/24 (Revision nicht zugelassen ; rechtskraft NON confirmée) : responsabilité
  personnelle solidaire de l'Assistenzärztin (faute non grave pour elle, grave pour l'Oberärztin).
  « Auch die Beklagte zu 2) hat gegen die ihr obliegende Remonstrationspflicht verstoßen. »
- Règle : si un ordre contredit tes bases, tu dois le dire à voix haute (et le documenter).
- Sources : nrwe.justiz.nrw.de/olgs/koeln/j2025/5_U_69_24_Urteil_20250127.html ; Hessisches Ärzteblatt 05/2026.

### 05 — Le certificat à 14 €
- ~90 000 AU signées sur la base d'un questionnaire en ligne, sans aucun contact (14 €, PDF avec signature).
  Approbation retirée sans condamnation pénale : OVG Hamburg 15.12.2022, 3 Bs 78/22 (Leitsatz : l'indignité ne
  dépend pas de savoir « ob die gravierende Verfehlung auch strafbewehrt … ist »).
- Angle jeunes médecins : les « petits jobs » de télémédecine qui demandent de signer sans voir le patient.
- Sources : justiz.hamburg.de …/3bs78-22-data.pdf ; Rheinisches Ärzteblatt 08/2023 ; zm-online.

## Sélection « ça peut t'arriver » (recherche du 26.11.2026)

Le type d'AKTE 01 (piège du quotidien, jeune médecin, système défaillant) est celui qui a le mieux marché.

1. **Transfusion, 63 heures — AG Köln 16.05.2012, 613 Ls 3/12** (jugement complet : iww.de/quellenmaterial/id/91519).
   Assistenzärztin depuis 9 mois (Approbation 01.12.2009, en poste depuis le 15.10.2010). 30.07.2011, 21 h 50, Köln :
   semaine d'environ 63 h puis Notdienst de plus de 12 h, « Blutführerschein » pas encore reçu. Le laboratoire lui
   remet en même temps deux poches pour deux patients ; le groupe n'est écrit que sur la feuille d'accompagnement.
   Patient de 63 ans (0 Rh+, cirrhose, anémie) reçoit du A Rh+ ; vomit après 10 min ; un tiers de la poche passé ;
   décès le lendemain à 13 h 37. Le lendemain, l'administration lui fait signer qu'elle avait reçu la formation
   (faux). Verdict : « Die Angeklagte ist einer fahrlässigen Tötung schuldig. » mais « Von einer Bestrafung wird
   abgesehen » (§ 60 StGB) ; le parquet demandait 90 Tagessätze ; « gravierendes Organisationsverschulden der
   Krankenhausverwaltung » ; effondrement, mois de psychothérapie. Rechtskraft non indiquée (à vérifier).
   Pas d'infirmière dans le jugement. Maquette : `videos/transfusionsfehler/`.
   Complément possible : AG Duderstadt (Strafbefehl, article du 19.01.2017) — Oberarzt de 66 ans, même nom de
   famille, données non comparées, Bedside-Test non documenté : 90 × 130 € = 11 700 €, licencié.
2. **Seule la nuit — Krefeld, jugement fin sept. 2010** (une seule source : Ärzte Zeitung 01.10.2010, d'après la
   Westdeutsche Zeitung). Nuit du 1er nov. 2008 : deux Assistenzärzte pour plus de 100 patients + réa + urgences ;
   diabétique de 47 ans, glycémie très haute, insuline, test rapide sans laboratoire, vue « alle zwei Stunden » ;
   Oberarzt de garde injoignable ; expert : « schweres Organisationsverschulden ». Assistenzärztin (32 ans) :
   7 500 € pour fahrlässige Tötung ; le collègue acquitté. Manquent : tribunal, Az., Tagessätze, Rechtskraft.
3. **« Il est juste bourré » — AG Tettnang, mai 2026** : voir fiche 02 ; toujours **non définitif**, appel inconnu.
4. **« täglich » au lieu de « wöchentlich » — AG Lehrte** (Ärzte Zeitung 25.01.2017) : méthotrexate 15 mg écrit
   « par jour » dans la lettre de sortie, contresignée, puis repris tel quel en gériatrie ; patient de 79 ans mort en
   2013 ; Strafbefehle de 9 000 à 13 500 € contre quatre médecins (dont deux Stationsärzte) ; opposition, issue
   inconnue. Même erreur à Dachau (2000) : deux Assistenzärzte, classement contre 5 000 € (LG München II, 2007).
5. Formats légers, sans décès : **WhatsApp** — ArbG Siegburg 22.05.2026, 1 Ca 1741/25 : Stationsärztin écrit dans
   le groupe du service les diagnostics d'un collègue malade (« einen Pups quer sitzen ») → 1 000 € + interdiction,
   non définitif. **Titre « Dr. »** — AG Düsseldorf 02.08.2019, 119 Cs 426/19 : doctorat iranien, 60 × 250 € =
   15 000 € (§ 132a StGB), dénoncé par l'Ärztekammer Nordrhein, appel annoncé ; protagoniste peu sympathique
   (enquête pour décès de patientes) → plutôt un Reel d'information qu'une histoire.

## Réserve (autres cas trouvés, sources dans l'historique de recherche)

- Gütersloh 2018/2022 : Assistenzarzt d'anesthésie (47 ans), appareil d'anesthésie non vérifié, ado de 14 ans
  décédé ; 1 an 4 mois avec sursis (Ärzteblatt). Règle : check de l'appareil soi-même.
- OLG Hamm 20.12.2022, 26 U 46/21 : Assistenzarzt arrivé 3 semaines plus tôt fait l'Aufklärung d'une prothèse de
  hanche qu'il n'a jamais vue → condamnation de la clinique et de l'Oberarzt. Règle : ne pas faire une Aufklärung
  sur un geste qu'on ne connaît pas.
- VG Hannover 08.04.2019, 5 B 7642/18 : traduction « Assistenzarzt » alors que le diplôme géorgien ne permettait
  qu'un exercice supervisé → Berufserlaubnis retirée.
- OVG Hamburg 08.10.2021, 3 Bs 217/21 : Approbation retirée (Rücknahme) car l'année d'internat irakienne
  n'avait jamais été validée.
- VG Arnsberg 31.08.2023, 7 K 785/22 : troisième échec à la KP = définitif.
- Bielefeld 2021/2022 : Assistenzärztin, faux Impfpass déposé chez l'employeur → licenciement sans préavis
  confirmé (presse dpa ; suite pénale inconnue).
- VG Mainz 20.11.2020, 4 L 789/20.MZ et VG Ansbach 30.07.2021, AN 4 S 21.01357 : médicaments pris au travail /
  sufentanil → Ruhen der Approbation.
- LBG für Heilberufe NRW 25.11.2015, 6t A 2679/13.T : comptes rendus opératoires jamais dictés → Verweis + amende.
- OLG Köln, BGH : Anfängeroperation (VI ZR 230/81), Anfängernarkose (VI ZR 175/92), Übernahmeverschulden
  (BGH 5 StR 18/10 — affaire sensible, à éviter en storytelling).

## Repères juridiques (à citer correctement)

- **Widerruf** (§ 5 Abs. 2 BÄO) : retrait pour comportement après l'obtention (Unwürdigkeit, Unzuverlässigkeit).
- **Rücknahme** (§ 5 Abs. 1 BÄO) : annulation car une condition manquait dès le départ (diplôme, déclaration fausse).
- **Ruhen** (§ 6 BÄO) : suspension temporaire (enquête pénale, santé, langue…).
- **Berufsverbot** (§ 70 StGB) : prononcé par le juge pénal, 1 à 5 ans ou à vie.
- Une seule erreur de soin par négligence ne suffit quasiment jamais à un Widerruf (VG Augsburg 01.12.2016,
  Au 2 K 16.578, a annulé un tel retrait). Les vraies sanctions d'une erreur : condamnation pénale, licenciement,
  dommages-intérêts.
- Travailler avec une Berufserlaubnis expirée = exercice illégal de la médecine (§ 5 HeilprG).
