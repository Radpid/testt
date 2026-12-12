# AKTE · Persona V2.1

Cette version de référence réunit **46 films verticaux de 5 secondes**, un par dossier médical. Chaque film contient 120 images à 24 images/s. Le montage complet dure **3 min 50 s**. Les sons et la musique sont synthétisés localement, sans voix off ni enregistrement de dialogue.

Pour regarder la série déjà produite, ouvrir `out/Persona-Studio.html` dans un navigateur récent. Ce fichier autonome contient les dessins, les textes, les polices et, dans sa version sonore, les pistes audio. Il fonctionne hors ligne. Les fichiers générés dans `out/` sont exclus de Git.

## Installer les outils

Conserver l’arborescence du dépôt. Les dossiers viennent de `../atelier/dossiers.json`, les distributions de `../atelier/episodes/NN.js` et les polices avec leurs licences de `../../engine/fonts/`.

Les commandes suivantes partent de la racine de `sketch-video`, là où se trouve `package-lock.json`. Elles utilisent un terminal Bash, Node.js 20 ou supérieur, Python 3 et un environnement virtuel. FFmpeg et FFprobe doivent être accessibles dans le terminal. FFmpeg doit inclure les encodeurs `libx264`, `aac` et `libmp3lame`.

```bash
npm ci
python3 -m venv "$HOME/.venvs/akte-prisme"
source "$HOME/.venvs/akte-prisme/bin/activate"
python3 -m pip install numpy==2.3.5 scipy==1.17.0
cd serie/prisme
```

Le rendu de référence utilise Node.js 24.22.3, Playwright 1.65.1, Python 3.12.14 et FFmpeg 7.1.5. Le script d’installation de npm télécharge Chromium. Si cette étape a été désactivée, lancer `npx playwright install chromium` à la racine de `sketch-video`. Pour utiliser une installation existante, définir `CHROMIUM_PATH` avec le chemin de son exécutable.

## Produire la série

Exécuter les commandes suivantes depuis `serie/prisme`. Un premier rendu dans un répertoire `out/` neuf évite de reprendre des pistes ou des clips d’une autre version.

```bash
node tools/export.mjs --all
node tools/mix.mjs
node tools/gallery.mjs
```

| Sortie dans `out/` | Contenu |
| --- | --- |
| `masters/NN.mp4` | Vidéo muette, H.264, 1 080 × 1 920, 24 images/s |
| `cues.json` et `sons/NN.wav` | Repères sonores et pistes stéréo à 48 kHz |
| `clips/NN-*.mp4` | Chaque film avec son AAC stéréo à 192 kbit/s |
| `AKTE-46-clips.zip` | Archive des films individuels |
| `AKTE-46-Persona.mp4` | Montage de 5 520 images avec 46 chapitres |
| `Persona-Studio.html` | Lecteur autonome avec les 46 films et l’étude à l’encre |

Pour produire uniquement la galerie avec son, lancer `node tools/mix.mjs --scores` puis `node tools/gallery.mjs`. La galerie redessine chaque scène dans le navigateur et n’utilise aucun MP4. Pour une galerie muette, `node tools/gallery.mjs --silent` suffit. Ces variantes écrivent le même fichier HTML.

## Utiliser le lecteur

- Choisir un dossier dans le menu ou utiliser les boutons précédent et suivant. Le fragment `#15` ouvre directement le film 15. L’étoile enregistre les favoris dans le navigateur si le stockage local est disponible.
- Cliquer sur le dessin ou utiliser la barre d’espace pour interrompre ou relancer la lecture. Les flèches gauche et droite avancent ou reculent d’une image. Avec Maj, elles changent de dossier.
- Déplacer le curseur pour arrêter la lecture à une image précise. Les vitesses disponibles sont 0,25×, 0,5× et 1×. Le son est coupé à l’ouverture. Cliquer sur « Son coupé » pour l’activer.
- Activer la loupe pour agrandir le dessin à 2,4×. Faire glisser l’image pour déplacer le cadre. Quand le bouton de la loupe a le focus, les flèches déplacent aussi le cadre.
- Le bouton « Étude à l’encre » ou le fragment `#encre` ouvre **Le regard**, une étude muette distincte de 6 secondes à 30 images/s. Elle est exclue des 46 chapitres. Pour l’exporter après avoir créé la galerie, lancer `node tools/etude.mjs`. La sortie est `out/Etude-du-regard.mp4`.

## Modifier un film

Chaque module `films/NN.js` définit le titre du film, la mise en scène, les repères sonores `cues` en secondes et le dessin `draw(c,t,A)` dans un repère de 540 × 960 unités. Les personnages et leurs mains sont dessinés par `lib/persona2.js` et `lib/mains.js`. Le lecteur et le rendu vidéo partagent le lissage des gestes de `lib/dynamics.js` et le dessin de `lib/render.js`.

Pour revoir les films 04 et 08, produire d’abord une bande de six images par film, puis rendre les deux vidéos.

```bash
node tools/proof.mjs 04 08
node tools/export.mjs 04 08
```

Les bandes se trouvent dans `out/proof/`. L’export saute les vidéos dont l’empreinte `out/masters/NN.sha` correspond encore au code du film, de sa distribution et du moteur. Si les polices ou les réglages d’encodage changent, retirer les empreintes des films concernés avant de relancer l’export.

Après modification des repères ou de `tools/score.py`, relancer le mixage complet. Si tous les WAV sont déjà à jour, `node tools/mix.mjs --reuse` reconstitue les clips et le montage sans synthétiser les pistes. Cette commande nécessite les 46 vidéos muettes et les 46 pistes. Reconstruire ensuite le HTML pour y intégrer les modifications.

## Vérifier le résultat

```bash
node tools/articulations.mjs
node tools/validation.mjs
ffprobe -v error -show_entries stream=codec_type,codec_name,duration,nb_frames,width,height,r_frame_rate,channels,sample_rate -of json out/AKTE-46-Persona.mp4
python3 -m zipfile -t out/AKTE-46-clips.zip
```

Le contrôle des articulations parcourt les 5 520 images, vérifie les longueurs des segments des bras et compare les poignets aux mains redessinées devant les objets. La validation du lecteur ouvre le HTML déjà généré dans Chromium, parcourt les 46 dossiers et teste la navigation, la lecture image par image, la loupe, les favoris et la largeur sur mobile.

Le mixage contrôle la durée, la résolution, le nombre d’images et la stéréo de chaque clip. Sur le montage final, FFprobe doit indiquer 230 secondes pour la vidéo et l’audio, 5 520 images H.264 à 24 images/s et deux canaux AAC à 48 kHz.

Pour comparer les personnages à pose identique, `node tools/compare.mjs` produit `out/Personnages-V1-V2.png`. Pour examiner les gestes des deux médecins, `node tools/poses.mjs` produit `out/Persona-gestes.png`.

## Dossier 25 · Trois récits en 2,5D

Le comparateur actuel est dans `choix/`. Il réunit trois ouvertures de 8 secondes avec sous-titres en darija et créations sonores. La garde commence par une lecture d’image, le patient fait vivre la chute en caméra subjective et le verdict remonte les pièces du dossier. Chaque film se prolonge par un scénario complet à enregistrer, dans `choix/recits.js`. Les horaires du texte sont indicatifs. Le vote est conservé sur l’appareil.

Les radios de cheville et le jugement dessinés sont des illustrations. Les dates, la distinction entre la fracture initiale et le déplacement ultérieur, l’interprétation du spécialiste et le montant proviennent de [l’arrêt du 13 novembre 2018, OLG Hamm, 26 U 56/18](https://nrwe.justiz.nrw.de/olgs/hamm/j2018/26_U_56_18_Urteil_20181113.html), notamment les paragraphes 4 à 8, 29 et 45. La mise en scène, les papiers et les lacets jaunes sont des choix de narration.

Depuis `sketch-video/serie/prisme`, avec les dépendances indiquées plus haut et SciPy installé, exécuter les commandes suivantes.

```sh
mkdir -p out
python3 choix/sons.py
node choix/film.mjs A B C --render
node choix/assembler.mjs
node choix/test.mjs
```

Le rendu produit les trois MP4 verticaux 1080 × 1920 à 24 images/s et `out/AKTE-3-ouvertures.zip`. Les versions 720 × 1280 du lecteur sont regroupées dans `out/choix/`. La version autonome `out/Choisir-Persona.html` embarque les trois vidéos. Les tests vérifient les durées, les images, le son stéréo, la navigation et la lecture des scénarios.

Les éléments de profondeur sont séparés dans chaque plan. A utilise des matrices de projection et des clichés reconstruits, B un escalier en perspective et des objets à différentes distances, C une pile de pièces et des pages mobiles. Les scripts de `relief/` fournissent les primitives de projection et les dessins de radiologie. Le premier essai du médecin, conservé séparément pour comparaison technique, combine une scène Blender de construction et une passe de dessin Canvas. Son anatomie reste à retravailler. Les trois nouvelles ouvertures utilisent leurs propres caméras et n’affichent pas ce modèle.

Pour reproduire uniquement cette étude antérieure de six secondes avec Blender 4.3, lancer les commandes suivantes.

```sh
blender -b -t 2 -noaudio -P relief/plateau.py
python3 relief/son.py
node relief/film.mjs --render
node relief/test.mjs
```
