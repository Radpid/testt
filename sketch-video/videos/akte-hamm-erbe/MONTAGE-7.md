# AKTE 10 · الأرض للطبيب؟

Le master dure 2 683 images à 30 i/s. La voix et la musique restent celles du montage 6. Les trois études ont le même texte et la même prise. Le montage retenu combine les gestes du cabinet, la perspective du champ et le découpage des visages en deux cases.

## Direction des personnages

| Temps | Décision de mise en scène |
| --- | --- |
| 0 à 5,55 s | Le patient cherche le regard du médecin en lui tendant le plan. L'inclinaison du papier lance le passage au champ. Les bornes se plantent sur « أرض ». Deux gros plans donnent le temps de voir le médecin réagir au prix. |
| 5,55 à 13,6 s | Le retraité s'avance vers la clôture. À table, il évite la chaise vide du regard, repousse la brochure de la maison de retraite et désigne sa ferme par la fenêtre. |
| 13,6 à 21,03 s | Son amie arrive avec une tasse. L'anse reste tournée vers lui. Les deux personnages maintiennent leur prise un instant. Elle découvre ensuite le testament. |
| 21,03 à 30,34 s | Le médecin approche le stéthoscope. L'homme attend le regard du praticien avant de lui proposer un legs. Le plan du champ réapparaît. |
| 30,34 à 37,53 s | On visualise les visites et les appels promis. Le notaire attire l'attention sur le contrat. La plume suit le trait de la signature. |
| 37,53 à 44,88 s | Dans la même cuisine, la tasse est à nouveau tendue. À la mention du décès, il reste la chaise. L'héritière pose le bol. La pendule s'immobilise et le son se coupe. |
| 44,88 à 51,51 s | Le médecin ouvre ses factures. Le mandataire entre, pose sa mallette puis en extrait les dettes. |
| 51,51 à 58,8 s | Le mandataire avance le plan. L'héritière le repousse. Deux décisions en sa faveur suivent. |
| 58,8 à 66,86 s | La juge oppose les obligations du médecin aux droits du patient. La balance bascule. On retrouve le patient qui choisit, replie et scelle ses instructions. |
| 66,86 à 72,7 s | À Hamm, la juge désigne le document puis le mandataire. Les mains de l'héritière se retirent. Le gros plan montre sa réaction. |
| 72,7 à 82,52 s | Le médecin renvoie le cadeau. Une autre praticienne illustre le risque de sanction professionnelle. Le cadre de sa licence bascule et elle le rattrape. |
| 82,52 à 89,43 s | Chacun des trois soignants réagit quand sa profession est citée. Ils se retrouvent autour du plan, s'adressent au public et le geste ramène au plan d'ouverture. |

Le papier, l'encre, le jaune et les hachures suivent la palette de référence. Le vert sauge est réservé au terrain. La voix est inchangée. Comme en V6, les groupes b12 et b18 précisent à l'écran décembre 2019 et l'absence de confirmation du caractère définitif du jugement. Les sanctions sont hypothétiques. Voir recherche.md et instagram.md.

## Rendu local

Installer les dépendances dans sketch-video avec `npm ci`, Chromium Playwright et FFmpeg. Depuis le répertoire de cet épisode, préparer le son selon MONTAGE-6.md avec le WAV personnel dans voice.wav. Pour la couverture avec le portrait, placer le PNG original de couverture v5 dans out/old.png. Le WAV et le PNG restent ignorés par Git.

```sh
python3 son/score6.py --voice
node render7.mjs --check
node render7.mjs --cover
node render7.mjs
```

Le film est écrit dans `out/AKTE10-v7.mp4` et les couvertures dans `out/AKTE10-v7-cover.png` et `out/AKTE10-v7-grid.png`. Pour isoler le premier plan, choisir `node render7.mjs 0 5.533333 intro`. Les trois essais sont accessibles par `node render6.mjs --hook=A`, puis B ou C. Les points d'entrée antérieurs sont version5.html et version6.html.

Le contrôle des sous-titres porte sur les 248 positions de mots des 86 groupes. Pour contrôler le son de la livraison, comparer le signal mono décodé à 48 kHz au WAV original sur chacune des 20 phrases par corrélation croisée. Le décalage mesuré sur l'export est nul pour les 20 phrases. La sonie intégrée mesurée est de −14 LUFS.

Après publication, comparer la rétention à trois secondes, la durée de lecture moyenne et les partages pour mille comptes touchés aux épisodes précédents sur la même durée de diffusion.
