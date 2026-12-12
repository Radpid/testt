# AKTE 10 · Révision des gestes et des cadrages

La V8 conserve la voix, le mixage, la palette et les 2 683 images de la chronologie de la V7. Le découpage est décrit dans [MONTAGE-7.md](MONTAGE-7.md). Pour rendre la V7 elle-même, utiliser le commit `999dce6`. L’entrée courante est `index.html`.

## Déroulé des gestes

| Repère | Action à contrôler |
| --- | --- |
| 0 s | Le fermier tient le plan au bord de la clôture. La main du médecin s'approche, puis les portraits prennent la place du plan large. |
| 5,55 s | Les appuis se déplacent jusqu'au portail. La main arrive sur le bois au moment de l'arrêt. |
| 9,34 s | Le dépliant se soulève par son pli. Le regard du fermier revient vers sa maison. |
| 15,65 s | L'amie soutient la tasse. Le fermier prend l'anse, puis elle retire sa main. Le bord suit le mouvement du visage. |
| 17,43 s | Les doigts suivent les deux bords du testament pendant qu'il s'ouvre. |
| 21,03 s | Le médecin approche le stéthoscope. Les personnages passent du cabinet au téléphone, puis chez le notaire. La pointe de la plume suit la signature. |
| 39,1 s | Le plan retrouve la même cuisine et la même chaise. L'amie pose la tasse et laisse la main retomber sur la table. |
| 44,88 s | Les factures, la mallette et le plan passent devant les manches, sous les doigts. |
| 58,8 s | Les bras suivent le mouvement de la balance. Le fermier referme l'enveloppe. La juge présente le jugement. |
| 72,7 s | La paume se lève puis le médecin repousse le cadeau. La scène suivante montre la prise sur un livre et le mouvement d'un cadre suspendu. |
| 82,52 s | Les trois soignants réagissent chacun dans leur case puis se réunissent autour du plan. Le volet final ramène à la clôture. |

## Rendu

Installer les dépendances comme indiqué dans [MONTAGE-6.md](MONTAGE-6.md). Placer la voix privée dans `voice.wav`. Si le mixage `out/score6.wav` est déjà présent, sauter la première étape. Lancer les commandes depuis le répertoire de l’épisode.

```sh
python3 son/score6.py --voice
node render8.mjs --check
node controle-bras.cjs --strict
node render8.mjs
```

Le fichier complet est `out/AKTE10-v8.mp4` en 1080 × 1920 à 30 i/s. Pour une tranche, indiquer les temps de début et de fin en secondes et le nom du fichier sans extension, par exemple `node render8.mjs 13.46 17.40 tasse`. La couverture conservée est celle de la V7.

## Contrôles

- `v8-mains.js` dessine les mains dans le repère du poignet. Les paramètres optionnels `jointL`, `jointR` et `paintHand` ne changent aucun autre épisode par défaut.
- `node controle-bras.cjs 72.7 89.44 30 --detail` mesure les croisements de segments de chaque personnage, les angles de coude et les sauts entre images. L'option `--render` produit aussi les éléments SVG en mémoire. Le test ignore les coupures de montage lors du calcul de vitesse. Vérifier visuellement les superpositions entre personnages, le dessin des doigts et les contacts avec les objets.
- Le contrôle des sous-titres vérifie les 248 positions de mots des 86 groupes. Les précisions écrites de la V7 sur décembre 2019 et sur le caractère définitif du jugement restent à l'écran. La voix originale est intacte.
- En cas d’assemblage par tranches, conserver les pistes vidéo seules et encoder le mixage complet une seule fois. Contrôler les horodatages vidéo, puis comparer chaque phrase au WAV original par corrélation sur la piste mono à 48 kHz.
