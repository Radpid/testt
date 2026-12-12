# AKTE 10 · Le médecin et l’héritage

Animation verticale Persona de 89,46 secondes. Le lecteur hors ligne et le rendu MP4 exécutent les mêmes fonctions de dessin. Les 2 147 images sont calculées à 24 images par seconde. La piste audio vient du mix de la voix originale avec les sons et la musique composés dans `cinema/son.py`.

## Regarder ou modifier

- Pour regarder le film sur téléphone, ouvrir `out/AKTE10-Motion.mp4`.
- Pour examiner la prise d’un objet, télécharger `out/AKTE10-Code.html` et ouvrir le fichier dans Chromium. Les flèches permettent de parcourir les images en pause. Le son reste prioritaire en lecture, donc une machine lente peut sauter des dessins.
- Pour régler une intention, consulter [la direction des personnages](direction-artistique.md) puis modifier les poses et les horaires de `recit.js`. Le repère de dessin est de 540 × 960 unités. Les temps sont exprimés en secondes, sauf les arguments du moteur de rendu.
- Les sept personnages reprennent les profils d’AKTE 10. Les mouvements de regard, de tête et de sourcils passent par `Persona.head` et le paramètre facultatif `jeu` dans `serie/lib/persona.js`. Les autres épisodes conservent leurs réglages. Les contours sont convertis en tracés Canvas au fil du jeu.
- `acteur.js` calcule le bras depuis les points de prise des accessoires. `encre-mains.js` sépare les doigts et le pouce pour passer de chaque côté du papier. La marche et l’auscultation ont leur propre chorégraphie.
- `flux.js` règle les transitions, le compteur et la composition des sous-titres arabes. `camera.js` applique les mouvements de cadre. Le manifeste complet des scripts est dans `voir.mjs`. Les trois modules de dessin repris de `cinema/` tracent la signature, le testament et les motifs. Le film n’utilise aucun décor photographique, plan vidéo ou fichier d’image en entrée.

## Reproduire le rendu

Depuis le dossier `sketch-video`, utiliser Node.js 20 ou plus récent, Chromium, FFmpeg et FFprobe. Les contrôles et la création du mix nécessitent Python 3, NumPy et SciPy.

```bash
npm ci
cd videos/akte-hamm-erbe
python3 -m pip install numpy scipy
```

Dans l’archive privée, le mix est déjà présent. Depuis Git seul, placer l’enregistrement original sous `voice.wav` dans ce dossier puis exécuter `python3 cinema/son.py`. Les pistes privées et les fichiers rendus restent hors du dépôt.

```bash
node vivant/controle.mjs
node vivant/preuve.mjs 1.21 6.5 22.8 31.7 47.15 75.5 86.4
node vivant/affiche.mjs
node vivant/lecteur.mjs
node vivant/rendre.mjs
python3 vivant/archive.py
```

Pour isoler l’ouverture avec son, exécuter `node vivant/rendre.mjs 0 224 AKTE10-Persona-Extrait`. Le début est inclus et la fin est exclue. Régler `WIDTH=540` pour une épreuve rapide. La largeur par défaut est 1080. Pour éviter le serveur de transfert local, régler `SANS_HTTP=1`.

## Contrôler le fichier

`node vivant/controle.mjs` examine les poses principales et signale les bras trop tendus et les angles projetés du poignet. Les raccourcis et les doigts restent à inspecter visuellement. `python3 vivant/verifier.py --sources` examine les entrées de dessin et compare les 83 sous-titres au SRT. La commande sans option contrôle également les horodatages du MP4, décode la vidéo entière et compare vingt phrases à la voix isolée. Cette dernière mesure nécessite le WAV original, exclu de l’archive. Après un rendu en tranches, les raccords se contrôlent par exemple avec `python3 vivant/verifier.py --raccords 224 1069 1678`.

Les sous-titres contiennent deux précisions éditoriales sur la procédure d’insolvabilité de décembre 2019 et le caractère définitif du jugement, non confirmé dans le dossier. La voix reste celle de l’enregistrement fourni. Le cadre juridique est allemand.
