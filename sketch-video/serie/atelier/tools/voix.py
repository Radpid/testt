"""Prépare un enregistrement local. Pas de service de transcription distant."""
import sys
import argparse
import json
from pathlib import Path
import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / 'tools'))
from align import align, clean_audio, load_pcm, transcribe, SR

def prepare(args):
    folder = Path(args.folder)
    dest = folder / 'voix.wav'
    clean_audio(str(Path(args.audio).resolve(strict=True)), str(dest))
    data = load_pcm(str(dest))
    if len(data) < 3 * SR:
        raise ValueError("Enregistrement trop court")
    n = SR // 50
    frames = data[:len(data)//n*n].reshape(-1, n)
    rms = np.sqrt(np.mean(frames**2, axis=1))
    if rms.max() < .0005:
        raise ValueError("Aucune voix audible dans le fichier")
    result = dict(seconds=len(data)/SR, rms=rms.tolist(), alignment=None)
    if args.model:
        with (folder / 'guide.json').open(encoding='utf-8') as f:
            beats = [s for s in json.load(f) if s['text']]
        heard = transcribe(str(dest), args.model, ' '.join(s['text'] for s in beats)[:300])
        result['alignment'] = align(beats, heard, result['seconds'])
        (folder / 'transcription.json').write_text(json.dumps(heard, ensure_ascii=False))
    (folder / 'analyse.json').write_text(json.dumps(result))

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('audio')
    parser.add_argument('folder')
    parser.add_argument('--model', help='Nom du modèle faster-whisper ou répertoire local')
    prepare(parser.parse_args())
