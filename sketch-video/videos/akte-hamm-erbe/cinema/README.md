# AKTE 10 · الأرض للطبيب؟

**Le fil jaune** suit le legs de la ferme au tribunal. Ce montage vertical de 2 147 images à 24 i/s dure 89,458 s. Il reprend la prise de voix du dossier de Hamm et la direction artistique de l’essai *Le trait*.

## Continuité

Les deux décors voisins restent en mouvement de chaque côté d’un passage. La caméra suit le sceau, contourne les épis, longe les montants de la cuisine, entre dans le reflet des lunettes et accompagne la plume. On retrouve le même intérieur au décès du fermier. La balance franchit l’horizontale à 60,00 s. Après la question aux soignants, le dernier mouvement rejoint le cadrage du début.

* `film.js` règle la trajectoire, les recouvrements, les masques, la lumière et le fil jaune.
* `espace.js` reprojette les quatorze illustrations originales de Magnific selon des cartes de profondeur. Le film est en 2,5D. Les personnages sont principalement peints, avec des paupières dessinées dans `regard.js`. Le médecin qui tourne la tête provient de la prise animée de l’essai précédent. Les visages et les décors sont des reconstitutions.
* `terrain.js`, `testament.js`, `telephone.js`, `acte.js`, `balance.js` et `licence.js` construisent et animent les objets. La parcelle est schématique, les actes et la signature sont fictifs.
* `motifs.js` dessine le blé, la pluie, la vapeur, les documents en mouvement et la typographie. `paroles.json` contient les 83 sous-titres en darija et leurs repères en secondes.
* `son.py` synthétise la musique et les bruitages. La voix conserve son débit, ses pauses et son placement. La musique et les effets s’interrompent de 42,12 à 44,882 s.

### Exactitude des sous-titres

Les sous-titres reformulent la narration en darija et traduisent les termes allemands et français. Ils précisent en particulier que l’ouverture de la procédure d’insolvabilité date du 27 décembre 2019 et que le caractère définitif du jugement de Hamm du 3 février 2026 n’est pas établi par les pièces consultées. La voix d’origine reste audible. Voir [le dossier de recherche](../recherche.md), notamment les décisions BGH IV ZR 93/24 et OLG Hamm 10 U 14/24. Le passage sur les sanctions présente les risques possibles en Rhénanie-du-Nord-Westphalie.

## Relancer le rendu

Le projet privé `AKTE10-Montage.zip` contient les fichiers de travail, les polices et leurs licences, le mix stéréo, les images, les cartes de profondeur et la prise vidéo du médecin. Pour l’utiliser seul, partir du répertoire décompressé. Pour l’utiliser avec le dépôt, copier seulement le dossier `out/cinema/` de l’archive à l’emplacement correspondant. Les médias et la voix personnelle restent hors de Git.

Avec Node 22, FFmpeg et FFprobe installés, lancer ces commandes depuis le dossier contenant `sketch-video`.

```sh
cd sketch-video
npm ci
cd videos/akte-hamm-erbe
node cinema/rendre.mjs proof 0.9 5.2 25.1 36.2 41.3 60 75 84
node cinema/rendre.mjs poster
node cinema/rendre.mjs
```

Le rendu produit `out/AKTE10-Cinema.mp4` en 1080 × 1920, H.264 BT.709, AAC stéréo 48 kHz, ainsi que `out/AKTE10-Affiche.jpg` et `out/AKTE10-Darija.srt`. Les aperçus sont dans `out/cinema/proof/`. Pour un extrait, `node cinema/rendre.mjs 0 120 Ouverture` rend les cinq premières secondes, borne de fin exclue.

### Reconstruire le son ou contrôler la voix

Ces opérations facultatives utilisent la voix seule masterisée de l’auteur dans `voice.wav`, en PCM 16 bits mono à 48 kHz. Son empreinte SHA-256 est `5a3fe137c13eae3062b67d36702493fb35251bf7f046ae122d176e85ca53fc50`. Le mix fourni suffit pour l’export vidéo.

```sh
python3 -m pip install numpy scipy
python3 cinema/son.py
node cinema/rendre.mjs
python3 cinema/verifier.py
```

Le contrôle décode toutes les images et compare chaque phrase du MP4 à la prise de voix. Il contrôle aussi les repères SRT, les dimensions, le nombre d’images et la pause.

### Remplacer une illustration

Fournir un JPEG de 768 × 1344 px au même emplacement et déplacer son fichier `.depth` pour permettre son recalcul. Les cartes fournies viennent de [Depth Anything V2 Small, export ONNX](https://huggingface.co/onnx-community/depth-anything-v2-small/tree/main/onnx), modèle `model.onnx`, empreinte SHA-256 `afb6a5c28f3b6bf1618c6e43f02073ef9dfdc70e937502d51603e57b0a1df10c`.

```sh
python3 -m pip install numpy onnxruntime
python3 cinema/profondeur.py /chemin/vers/model.onnx
```

Relever à nouveau les yeux dans `regard.js` si le visage change. Les chemins des paupières utilisent les coordonnées de l’illustration d’origine.
