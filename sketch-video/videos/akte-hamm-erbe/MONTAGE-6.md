# AKTE 10 · La parcelle

## Choix de montage

Le film principal suit la voix masterisée de l’auteur du début à la fin. Le montant, les deux visages et la terre se lisent dès la première image. Une question concrète conduit à la faillite du médecin puis au procès. L’image du terrain revient à la boucle. Le montage court reste une variante instrumentale à part.

| Moment | Version précédente, commit cb58aa0 | Nouvelle mise en scène |
| --- | --- | --- |
| 0 à 5 s | Le spectateur voit un trapèze puis le prix vers 2,5 s. | Montant estimé, portraits Persona en vis-à-vis, parcelle en perspective et bornes animées. |
| 13 à 21 s | La tasse et la fenêtre prenaient le dessus sur le petit portrait. | La femme tend la tasse au patient. Gros plan sur elle et le testament. |
| 39 à 45 s | Horloge et long silence. L’ancien rapport situait le silence trop tôt. | Ferme, yeux qui se ferment, passage au gris, aiguille arrêtée. La musique reprend avec la faillite. |
| 54 à 72 s | Les deux symboles de la balance sont difficiles à distinguer sur téléphone. | Les portraits marquent chaque plateau. Le mouvement s’inverse sur la décision du BGH. |
| Fin | La mosaïque de vingt vignettes porte le total à 93,12 s. | Question, trois soignants puis retour à la première image en 89,43 s. |

Les 187 captures espacées de 0,5 s couvrent la version reconstituée depuis les sources. La comparaison avec le MP4 v5.1 fourni ensuite confirme les 93,13 s. Le master voix de 89,211 s coïncide avec les 20 séquences. La musique originale baisse sous les phrases et se tait après le décès. Les fichiers personnels restent hors Git. Les 248 positions de mots de la branche et les 86 pages de sous-titres sont contrôlables avec `--check`.

## Repères

- `version6.html` lit le montage long. Ajouter `?short=1` pour le court et `?cover=1` pour la couverture. `version5.html` conserve le point d’entrée précédent avec ses dépendances privées éventuelles.
- `film6.js` réalise le montage long. `print6.js` anime les personnages Persona et les accessoires. `land6.js` dessine la ferme et projette la parcelle. `short6.js` gère les douze plans à 100 BPM et les couvertures.
- `son/score6.py` et `son/short6.py` composent et mixent les deux bandes originales avec des échantillons VSCO 2 CE (CC0, révision et crédits dans le code). La police Anton est livrée avec sa licence OFL dans `type6/`.
- La légende de diffusion et les décisions citées sont dans `instagram.md`. Les données de consultation de l’audience ne figurent pas dans le dépôt. Pour comparer à ses autres Reels, relever au même délai le temps moyen regardé divisé par la durée, la rétention à 3 s si disponible et les partages pour 1 000 comptes touchés.

## Rendu reproductible

Depuis `sketch-video`, installer Node, Chromium Playwright et FFmpeg puis lancer les commandes ci-dessous. Copier le master AKTE10_v5_1_voix_seule.wav dans le dossier de cet épisode sous le nom voice.wav. Python 3, NumPy et SciPy sont nécessaires au son. Les scripts récupèrent les notes instrumentales via HTTPS. Avec Chromium système, définir `CHROMIUM_PATH` sur son exécutable.

```sh
npm ci
cd videos/akte-hamm-erbe
python3 -m pip install numpy scipy
python3 son/score6.py --voice
python3 son/short6.py
node render6.mjs --check
node render6.mjs --cover
node render6.mjs --short
node render6.mjs
```

Le rendu dépose les deux MP4 H.264/AAC et les couvertures 9:16 et 3:4 dans `out/`. Pour tester un extrait de 2 s à partir de la seconde 17, utiliser `node render6.mjs 17 19 extrait`.

### Voix et exactitude

Le fichier `timings.js` décrit une voix montée de 89,211 s. Le montage long garde le découpage d’Audio12. Deux titres et deux groupes de sous-titres précisent les faits d’après `recherche.md` et les décisions qui y sont référencées. Les textes sources de la voix restent dans `beats.js`.

- **b5**. La rencontre date d’environ 1985. Le testament la désigne héritière unique pour le reste des biens.
- **b7a**. La parcelle fait l’objet d’un legs au décès.
- **b12**. L’insolvabilité date du 27 décembre 2019, près de deux ans après le décès.
- **b18**. Les documents du dossier ne confirment pas le caractère définitif du jugement du 3 février 2026. Vérifier ce statut avant toute mise à jour.

Les sous-titres de b12 et b18 s’allument par groupe pour signaler la précision éditoriale. La voix originale reste intacte, y compris « environ un an » et « pas définitif ». Le mix du film utilise la voix seule et la nouvelle composition. Pour une version de travail sans narration, exécuter `python3 son/score6.py` sans option puis relancer le rendu. Le script `son/voix6.py` sert uniquement à remixer un MP4 instrumental préexistant.
