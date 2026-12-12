# AKTE 25 · Le trait

Essai de direction artistique, 15 secondes verticales à 24 images/s. Le récit reprend la chute du 7 octobre 2012, la première radio le 8 octobre et le constat de fracture sur celle du 25 novembre. Les 48 jours séparent les deux clichés. Un passage intermédiaire a eu lieu le 8 novembre sans nouvelle radiographie. Le médecin de la séquence est un personnage de fiction.

Les images de la cheville sont des illustrations narratives. L’arrêt [OLG Hamm, 26 U 56/18](https://nrwe.justiz.nrw.de/olgs/hamm/j2018/26_U_56_18_Urteil_20181113.html) documente la chronologie aux paragraphes 4 à 8 et l’expertise au paragraphe 29.

## Architecture du film

* De 0 à 4,25 s, le patient essaie de poser son pied. La prise a été inversée horizontalement pour que les lacets jaunes correspondent à sa cheville gauche.
* De 4,25 à 8,5 s, le médecin se concentre sur le cliché. Un reflet de la plaque suit sa monture pendant le rapprochement. Les deux plans sont des prises vidéo illustrées générées avec Magnific, Grok Imagine 1.5, à partir de deux illustrations originales. Pour ces personnages, la source livrée est la prise vidéo, sans armature 3D.
* De 8,5 à 15 s, le négatoscope, les rails, les pinces, les films incurvés et le crayon sont des objets Blender 4.3. Les textures dessinées sont intégrées à la scène. Les clés de la caméra règlent le cadrage et la mise au point. Le geste du crayon et le tracé partagent la même courbe.
* Le piano, les cordes et les bruitages sont synthétisés par `score.py`. Aucune voix n’est intégrée.

## Reproduire le montage

Se placer dans `sketch-video/serie/prisme` et reprendre les dépendances du README parent. Blender 4.3, FFmpeg et FFprobe doivent être accessibles dans le PATH. Les fichiers vidéo ne sont pas dans Git. Dans l’archive de travail décompressée, copier `AKTE25/Plans/Brut-patient.mp4` et `AKTE25/Plans/Brut-expert.mp4` vers `out/cinema/patient.mp4` et `out/cinema/expert.mp4` respectivement.

```sh
node cinema/plaques.mjs
python3 cinema/score.py
blender -b -t 2 -noaudio -P cinema/negatoscope.py
blender -b out/cinema/Negatoscope.blend -t 2 -o "$PWD/out/cinema/frames/f" -a
node cinema/compo.mjs
python3 cinema/montage.py
blender -b -t 2 -noaudio -P cinema/table.py
```

`out/AKTE-25-Le-trait.mp4` contient les incrustations en darija et `out/AKTE-25-Sans-sous-titres.mp4` le même montage sans celles-ci. La mention de reconstitution reste visible sur le plan médical. `out/AKTE-25-Blender.zip` contient la table de montage, les plans et la scène séparée de la radio. Le canal 3 du montage contient les sous-titres avec transparence. Leur texte est modifiable dans `cinema/compo.mjs`, puis il faut refaire les trois dernières commandes.
