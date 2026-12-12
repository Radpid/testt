"""Private, reproducible edit project. Include the mix and exclude the solo voice."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

ep=Path(__file__).resolve().parents[1]
sketch=ep.parents[1]
media=ep/'out'/'cinema'
assets=[sketch/'package.json',sketch/'package-lock.json',sketch/'serie/atelier/dossiers.json',
        sketch/'serie/prisme/tools/environment.mjs',ep/'timings.js',ep/'recherche.md',
        media/'expert.mp4',media/'mix.wav']
for group in ['engine/fonts/*','serie/atelier/episodes/*.js','serie/prisme/lib/*.js',
              'videos/akte-hamm-erbe/cinema/*']:
    assets.extend(p for p in sketch.glob(group) if p.is_file() and not p.name.startswith('.'))
for depth in media.glob('*.depth'):
    assets.extend([depth,depth.with_suffix('.jpg')])
with ZipFile(ep/'out'/'AKTE10-Montage.zip','w',ZIP_DEFLATED,compresslevel=3) as z:
    for p in sorted(assets):
        z.write(p,p.relative_to(sketch.parent))
    z.writestr('LIRE-MOI.txt','AKTE 10 • الأرض للطبيب؟\n\nMode d’emploi dans sketch-video/videos/akte-hamm-erbe/cinema/README.md\nLe mix contient la voix de l’auteur. Archive privée.\n')
