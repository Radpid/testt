"""Projet privé de rendu. Le master mixé suffit pour reconstruire le film."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

source = Path(__file__).resolve().parent
ep = source.parent
sketch = ep.parents[1]
assets = [sketch/p for p in [
    'package.json', 'package-lock.json', 'serie/atelier/dossiers.json',
    'serie/prisme/tools/environment.mjs', 'serie/lib/sketch-cast.js', 'serie/lib/persona.js',
    'engine/vendor/rough.js', 'engine/vendor/LICENSE-roughjs.txt',
]]
assets += [ep/p for p in [
    'out/cinema/mix.wav', 'out/AKTE10-Darija.srt', 'timings.js',
    'cinema/acte.js', 'cinema/testament.js', 'cinema/motifs.js', 'cinema/paroles.json', 'cinema/son.py',
]]
for group in ['engine/fonts/*', 'serie/atelier/episodes/*.js', 'serie/prisme/lib/*.js']:
    assets.extend(sketch.glob(group))
assets.extend(source.glob('*'))
with ZipFile(ep/'out/AKTE10-Sources.zip', 'w', ZIP_DEFLATED, compresslevel=3) as z:
    for p in sorted(assets):
        if p.is_file() and not p.name.startswith('.'):
            z.write(p,p.relative_to(sketch.parent))
    z.writestr('LIRE-MOI.txt','AKTE 10 • Persona • أرض للطبيب؟\n\nMode d’emploi dans sketch-video/videos/akte-hamm-erbe/vivant/README.md\nLe mix contient la voix de l’auteur. Archive privée.\n')
