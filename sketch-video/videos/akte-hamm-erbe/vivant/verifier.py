"""Contrôle du fichier livré. --sources ne décode rien. --raccords prend les indices
des premières images des tranches suivantes, en commençant à zéro."""
import argparse
import hashlib
import json
from fractions import Fraction
from pathlib import Path
import re
import subprocess as sp

import numpy as np
from scipy import signal
from scipy.io import wavfile

SRC = Path(__file__).resolve().parent
EP = SRC.parent
FILM = EP / 'out/AKTE10-Motion.mp4'
N, FPS, SR = 2147, 24, 48000
DUREE = N / FPS


def exiger(ok, message):
    if not ok:
        raise ValueError(message)


def lire(f):
    return f.read_text(encoding='utf-8-sig')


def sources():
    """Inventaire statique du point d'entrée de dessin, distinct du transport JPEG."""
    voir = lire(SRC / 'voir.mjs')
    liste = re.search(r'const\s+files\s*=\s*\[([^\]]+)\]', voir)
    exiger(liste and re.search(r'studio\(\[\]', voir), 'Chargement de voir.mjs à réexaminer')
    fichiers = [SRC / (s+'.js') for s in re.findall(r"""['"]([^'"]+)['"]""", liste[1])]
    prisme = EP.parents[1] / 'serie/prisme'
    environnement = prisme / 'tools/environment.mjs'
    communs = [prisme / s for s in re.findall(r"""read\(['"](lib/[^'"]+\.js)['"]\)""", lire(environnement))]
    exiger(communs and {'recit.js', 'camera.js', 'acteur.js'} <= {p.name for p in fichiers},
           'Liste de scripts de rendu incomplète')
    # Les polices TTF et les JPEG sortant vers FFmpeg ne sont pas des décors importés.
    motif = re.compile(
        r'\.(?:png|jpe?g|avif|gif|webp|svg|bmp|mp4|mov|webm|mkv|depth)\b(?![(=.])|data:(?:image|video)/'
        r'|\b(?:new\s+Image|createImageBitmap|fetch|import|atob|VideoFrame)\s*\('
        r"""|createElement\(\s*['"](?:img|video|picture)['"]|\.src\s*=""", re.I)
    suspects, copies = [], []
    # Bibliothèque de distributions partagée par studio(). Les imports de ces
    # données ne sont pas un chargement de média et restent hors du périmètre.
    distributions = "import('../../atelier/episodes/'+key+'.js')"
    for path in [SRC / 'voir.mjs', environnement, *fichiers, *communs]:
        exiger(path.is_file(), f'Script déclaré dans le rendu mais introuvable • {path.name}')
        code = lire(path)
        for i, line in enumerate(code.splitlines(), 1):
            test = line.replace(distributions, '') if path == environnement else line
            if motif.search(test):
                suspects.append(f'{path.name} L{i} {line.strip()[:115]}')
            if '.drawImage(' in line:
                if not re.search(r"""createElement\(['"]canvas['"]\)""", code):
                    suspects.append(f'{path.name} L{i} • origine du tampon à vérifier')
                copies.append(f'{path.name} L{i} {line.strip()[:88]}')
    print(f'Inventaire statique de voir.mjs • {len(fichiers)} scripts directs et {len(communs)} bibliothèques de dessin')
    for ligne in copies:
        print('  Copie de canevas à examiner •', ligne)
    exiger(not suspects, 'Chargements de médias ou appels à examiner\n'+'\n'.join(suspects))
    print('Aucune référence explicite aux formats image ou vidéo recherchés dans cette liste. '
          'Ce contrôle des sources ne certifie pas la provenance des pixels du MP4.')


def sous_titres():
    cues = json.loads(lire(EP / 'cinema/paroles.json'))
    blocks = lire(EP / 'out/AKTE10-Darija.srt').strip().split('\n\n')
    exiger(len(cues) == len(blocks) == 83, '83 sous-titres attendus')
    end = 0
    for i, (row, block) in enumerate(zip(cues, blocks), 1):
        a, b = row['start'], row['end']
        exiger(end <= a < b <= DUREE and b-a >= .5, f'Durée ou chevauchement au sous-titre {i}')
        index, time, txt = block.split('\n', 2)
        exiger(index == str(i) and txt == row['text'], f'Texte SRT {i}')
        for code, sec in zip(time.split(' --> '), (a, b), strict=True):
            hh, mm, ss, ms = map(int, re.split('[:,]', code))
            stamp = ((hh*60+mm)*60+ss)*1000+ms
            exiger(abs(stamp-1000*sec) <= 1.001, f'Minutage SRT {i}')
        end = b
    print(f'{len(cues)} sous-titres • indices, texte et minutage SRT vérifiés jusqu’à {end} s')


def decode(*args):
    return sp.check_output(['ffmpeg', '-v', 'error', '-xerror', '-threads', '2', '-i', str(FILM),
                            *args, 'pipe:1'])


def conteneur():
    def probe(*args):
        return json.loads(sp.check_output(['ffprobe', '-v', 'error', '-of', 'json', *args, str(FILM)]))
    streams = probe('-show_streams')['streams']
    exiger(len(streams) == 2, 'Deux pistes attendues')
    v, a = sorted(streams, key=lambda x:x['codec_type'], reverse=True)
    exiger((v['codec_name'], v['width'], v['height'], v['pix_fmt']) == ('h264', 1080, 1920, 'yuv420p'),
           'Format vidéo incorrect')
    exiger(a['codec_name'] == 'aac' and int(a['sample_rate']) == SR and a['channels'] == 2, 'Format audio incorrect')
    for piste in streams:
        exiger(abs(float(piste['duration'])-DUREE) < .002 and abs(float(piste['start_time'])) < .001,
               'Durée ou origine temporelle incorrecte pour '+piste['codec_name'])
    with FILM.open('rb') as f:
        exiger(b'moov' in f.read(256), 'En-tête MP4 faststart absent')
    packets = probe('-select_streams', 'v:0', '-show_packets', '-show_entries', 'packet=pts,flags')['packets']
    packets.sort(key=lambda p:int(p['pts']))
    exiger(len(packets) == N, f'{len(packets)} paquets vidéo au lieu de {N}')
    step = float(Fraction(v['time_base']))
    error = np.abs(np.array([int(p['pts']) for p in packets])*step-np.arange(N)/FPS)
    exiger(error.max() < .001, f'Horodatage différent de 24 i/s à l’image {error.argmax()}')
    print(f'MP4 faststart • 1080 × 1920 • {N} images à {FPS} i/s • {FILM.stat().st_size/1e6:.2f} Mo')
    return [i for i, p in enumerate(packets) if i and 'K' in p['flags']]


def voix():
    wav = EP / 'voice.wav'
    exiger(hashlib.sha256(wav.read_bytes()).hexdigest() ==
           '5a3fe137c13eae3062b67d36702493fb35251bf7f046ae122d176e85ca53fc50', 'Prise WAV différente')
    sr, samples = wavfile.read(wav)
    exiger(sr == SR and samples.dtype == np.int16 and samples.ndim == 1, 'Format de la voix source')
    original = samples.astype(np.float32)/32768
    audio = np.frombuffer(decode('-vn', '-f', 'f32le', '-c:a', 'pcm_f32le'), dtype='<f4').reshape(-1, 2)
    exiger(round(SR*DUREE)-128 <= len(audio) <= round(SR*DUREE)+1024, 'Longueur audio décodée')
    peak = np.abs(audio).max()
    exiger(np.isfinite(peak) and peak < .995, 'Crête ou échantillons AAC invalides')
    mono = audio.mean(axis=1)
    beats = json.loads(lire(EP / 'timings.js').split(' = ', 1)[1].strip().rstrip(';'))['beats']
    exiger(len(beats) == 20, '20 phrases attendues')
    report = []
    for beat in beats:
        i, j = (round(SR*beat[k]) for k in ('start', 'end'))
        x, y = mono[i:j], original[i:j]
        lag = int(signal.correlate(x, y, method='fft').argmax())-len(y)+1
        corr = np.corrcoef(x, y)[0, 1]
        exiger(abs(lag) < 48 and corr > .95, f"{beat['id']} • délai {lag}, corrélation {corr:.4f}")
        report.append((abs(lag), corr))
    exiger(np.abs(audio[43*SR:44*SR]).max() < .0001, 'Silence de 43 à 44 s altéré')
    print(f'{len(beats)} phrases • écart max {max(x for x,_ in report)} échantillons • '
          f'corrélation min {min(y for _,y in report):.4f} • crête échantillonnée {20*np.log10(peak):.1f} dBFS')


def video(joins):
    # Aucun rééchantillonnage temporel. Raccorder l’image n à l’image n-1.
    raw = decode('-an', '-vf', 'scale=108:192:flags=area,format=gray',
                 '-fps_mode', 'passthrough', '-f', 'rawvideo')
    frames = np.frombuffer(raw, dtype='u1').reshape(-1, 192, 108)
    exiger(len(frames) == N, 'Nombre d’images décodées incorrect')
    # Calcul par paquets pour borner la mémoire même pendant un rendu en parallèle.
    diff = np.empty(N)
    for i in range(0, N, 48):
        x = frames[i:i+48].astype(np.int16)
        exiger(x.std(axis=(1, 2)).min() > 5, f'Image presque uniforme dans le lot à partir de {i}')
        first = frames[i-1].astype(np.int16)[None]
        diff[i:i+len(x)] = np.abs(np.diff(x, axis=0, prepend=first)).mean(axis=(1, 2))
    copies = np.flatnonzero(diff[1:] == 0)+1
    exiger(not len(copies), f'Vignettes successives identiques aux images {copies[:12]}')
    print(f'Vidéo décodée en entier • écart final/début en luminance {diff[0]:.2f} / 255')
    # Une transition rapide peut être intentionnelle. Signaler les points singuliers
    # au montage sans conclure qu'une animation ou une coupe est incorrecte.
    voisins = np.stack([np.roll(diff, i) for i in (-4, -3, -2, -1, 1, 2, 3, 4)])
    mediane = np.median(voisins, axis=0)
    saut = (diff > 12) & (diff > 3*mediane)
    for n in sorted(set(joins)):
        exiger(0 < n < N, f'Raccord {n} hors du film')
        print(f'  {n-1} → {n} ({n/FPS:.3f} s) • Δ {diff[n]:.2f} / 255, médiane autour {mediane[n]:.2f}'
              + (' • à revoir' if saut[n] else ''))
    print('Pics isolés à revoir, indices à partir de zéro •', np.flatnonzero(saut).tolist())
    print('Plus fortes variations •', ', '.join(f'{i} ({diff[i]:.1f})' for i in 1+np.argsort(-diff[1:])[:6]))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', action='store_true', help='Contrôler uniquement les sources et le SRT')
    parser.add_argument('--raccords', type=int, nargs='+', help='Premières images après raccord, ex. 138 1069 1678')
    args = parser.parse_args()
    sources()
    sous_titres()
    if not args.sources:
        keys = conteneur()
        voix()
        if not args.raccords:
            print('Raccords non fournis. Contrôle indicatif aux images clés du codec.')
        video(args.raccords or keys)
