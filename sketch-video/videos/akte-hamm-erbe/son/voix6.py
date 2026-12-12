"""Ajouter la narration à un rendu existant sans réencoder les images.

python3 son/voix6.py out/AKTE10.mp4 voice.wav out/AKTE10-parle.mp4
python3 son/voix6.py out/AKTE10.mp4 ancien-montage.mp4 out/AKTE10-parle.mp4 --mix
Utiliser uniquement la version d'Audio12 correspondant à timings.js.
--mix garde toute la bande-son de la vidéo précédente, musique incluse.
"""
import argparse
import json
from pathlib import Path
import subprocess
import sys


def ff(*opts):
    return subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-protocol_whitelist', 'file,pipe',
                           *opts], stdout=subprocess.PIPE, check=True).stdout


def assemble(video, source, output, mix):
    # La durée correspond à la voix déjà montée, suivie ou non de l'arrêt sur image de la V5.
    times = (Path(__file__).resolve().parents[1] / 'timings.js').read_text()
    data = json.loads(times.split(' = ', 1)[1].strip().rstrip(';'))
    length = float(subprocess.check_output([
        'ffprobe', '-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=duration',
        '-of', 'csv=p=0', '-protocol_whitelist', 'file,pipe', source
    ]))
    if not any(abs(length - d) < 0.13 for d in (data['duration'], 89.436, 93.124)):
        raise ValueError(f'Piste de {length:.2f} s incompatible avec les repères Audio12')
    if mix:
        # Ne pas superposer deux musiques. L'ancienne sortie fixe de 3,8 s disparaît.
        graph = '[1:a:0]apad,atrim=end=89.436,afade=t=out:st=89.08:d=0.35[bus]'
    else:
        graph = ('[1:a:0]aresample=48000,aformat=channel_layouts=mono,highpass=f=65,'
                 'apad,atrim=end=89.436,asplit=2[voice][side];'
                 '[0:a:0]volume=0.26[bg];'
                 '[bg][side]sidechaincompress=threshold=0.045:ratio=3:attack=15:release=280[duck];'
                 '[voice]pan=stereo|c0=c0|c1=c0[center];'
                 '[duck][center]amix=inputs=2:normalize=0:duration=first[bus]')
    graph += ';[bus]loudnorm=I=-14:TP=-1.6:LRA=8,aresample=48000[master]'
    ff('-n', '-i', video, '-protocol_whitelist', 'file,pipe', '-i', source, '-filter_complex', graph,
       '-map', '0:v:0', '-map', '[master]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '224k',
       '-map_metadata', '-1', '-movflags', '+faststart', '-t', '89.436', output)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('video')
    parser.add_argument('source')
    parser.add_argument('output')
    parser.add_argument('--mix', action='store_true')
    args = parser.parse_args()
    try:
        assemble(args.video, args.source, args.output, args.mix)
    except (ValueError, subprocess.CalledProcessError) as error:
        sys.exit(str(error))
