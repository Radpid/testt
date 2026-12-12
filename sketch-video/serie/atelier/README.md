# AKTE · Atelier des 46 dossiers

Chaque numéro désigne une fiche du catalogue. L’ordre de publication et le numéro d’antenne restent libres. Les 46 épisodes se lisent intégralement dans un seul fichier HTML, sans connexion après téléchargement. Le guide de voix suit le montage. Le texte en darija reste une proposition de narration, à adapter à la prise de l’auteur.

## Parcourir le studio

Depuis `sketch-video/`, installer les dépendances du projet avec `npm ci` et disposer de Chromium. Si nécessaire, indiquer son chemin dans `CHROMIUM_PATH`. Pour le son et les MP4, prévoir FFmpeg, Python 3 et NumPy. Le paramètre `PYTHON` permet de choisir l’interpréteur.

```sh
cd serie/atelier
node tools/bundle.mjs
node tools/guides.mjs
```

Ouvrir **out/AKTE-Studio.html** dans un navigateur. Les flèches changent de dossier. Les lignes du scénario amènent à un plan précis. Les onglets donnent accès à la distribution, aux décisions, à leur portée et aux sources. Une adresse terminée par `#26` ouvre directement le 26. Le fichier **out/AKTE-Voix.pdf** réunit les 46 fiches de lecture.

**Essayer ma voix** garde le fichier sur l’appareil, analyse la durée et les pauses, et rejoue les dessins sur cette durée. L’essai est effacé au changement de dossier. Les mots à l’image restent ceux du guide. Un navigateur ne reconnaît pas ici les reformulations.

## Passer de la voix au montage

Les commandes suivantes s’exécutent depuis ce dossier. Le nom du fichier est libre avec la première commande. Pour plusieurs prises, les ranger dans `local/` sous leur numéro, par exemple `01.wav`, `AKTE-25.m4a` ou `irm-table.wav`. Le lot signale les doublons avant de démarrer.

```sh
node tools/reel.mjs 01 /chemin/voix.wav
node tools/lot.mjs local/
```

Chaque export écrit dans `out/NN-reel/` la voix traitée, la piste de bruitages, le mix stéréo, le minutage JSON, le SRT, une image d’ouverture et le MP4 H.264 vertical en 1080 × 1920 à 30 images/s avec son AAC à 48 kHz. Une nouvelle exécution remplace les exports du même numéro. Les entrées restent locales. Les voix, les médias et les sorties sont exclus de Git.

- `--preparer` s’arrête au mix, aux sous-titres et à l’image de contrôle.
- `--rapide` rend une copie de travail en 540 × 960 à 15 images/s dans `out/NN-essai/`.
- `--model=medium` active la transcription via `faster-whisper` et l’alignement phonétique de `../../tools/align.py`. Installer `faster-whisper` dans le même environnement Python. Le premier lancement peut télécharger les poids. Un chemin de modèle local convient aussi. La voix est traitée sur la machine. Lire les alertes de confiance et comparer `transcription.json` au guide.
- Sans modèle, les coupes suivent la durée, la longueur relative des répliques et les creux du signal. Le karaoké reste approximatif. Une prise improvisée nécessite de reporter les mots réellement prononcés dans les plans et de contrôler le sens, les montants et les dates avant publication. Marquer une courte pause aux plans sans texte des dossiers 36 et 44. La question finale s’affiche seule pendant 3,2 secondes après la prise.

## Vérifier et relancer sans voix

```sh
node tests/check.mjs --stills
node tests/lecteur.mjs
node tools/reel.mjs 01 --maquette --rapide
node tools/montage.mjs
```

Le contrôle parcourt sept positions de chaque plan, vérifie le dessin, les changements de pose et les combinaisons de casting. Les images médianes de `out/qa/` servent à la revue visuelle. Ajouter des numéros à la commande pour limiter les captures, par exemple `--stills 01 26 44`. Le test du lecteur utilise un WAV de contrôle généré en mémoire. La maquette joue les bruitages et le texte témoin, sans voix. Le montage de 69 secondes montre un extrait accéléré de chaque dossier sans son.

## Travailler sur une histoire

- `dossiers.json` conserve les 46 fiches issues du catalogue et leurs 52 liens distincts. Les textes de restitution distinguent les faits, la décision et ses limites. Contrôler l’actualité des recours à la date de publication.
- `episodes/NN.js` contient la distribution, les intentions de mise en scène, les répliques, les transitions et la fonction de dessin de chaque plan. Les personnages sont des interprétations anonymes. Les mouvements ne prétendent pas reproduire une vidéo des faits.
- `lib/personnages.js` anime les modèles Persona de la série et réutilise les mains de la V8. Les objets suivent les ancres de paume. Les éléments d’architecture, accessoires et motifs propres aux dossiers se composent dans `lib/lieux.js`, `lib/papier.js` et chaque épisode.
- `lib/temps.js` partage le minutage entre le navigateur et FFmpeg. `lib/regie.js` construit les sous-titres, les transitions et le carton de référence. `tools/foley.py` produit les gestes sonores de chaque dossier. Le numéro de plan de la partition commence à zéro.
- `index.html` est le gabarit du lecteur. Après modification, régénérer le fichier autonome avec `node tools/bundle.mjs`.
