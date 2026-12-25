#!/usr/bin/env python3
"""One pre-recorded episode of the bulk batch (25.12.2026): covers + mix, then the big files go to the draft GitHub release
"podcast-batch" and a release manifest is written. Runs only in .github/workflows/podcast-mix.yml. Usage: batch.py epNN <job hash>"""
import datetime as dt, hashlib, json, pathlib, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
P = ROOT / 'media' / 'podcast'


def main(ep, want):
    job = json.loads((P / 'batch' / f'{ep}.json').read_text())
    cover = pathlib.Path('/tmp') / f'{ep}-cover.json'
    cover.write_text(json.dumps(job['cover'], ensure_ascii=False))
    show = P / 'cover.jpg'
    keep = show.read_bytes() if show.exists() else None
    subprocess.run([sys.executable, str(ROOT / 'tools/podcast/covers.py'), ep, str(cover)], check=True)
    if keep:
        show.write_bytes(keep)
    subprocess.run([sys.executable, str(ROOT / 'tools/podcast/mix.py'), str(P / 'batch' / f'{ep}.json')], check=True)
    files = []
    for ext in ('mp3', 'mp4'):
        f = P / f'{ep}.{ext}'
        data = f.read_bytes()
        subprocess.run(['gh', 'release', 'upload', 'podcast-batch', str(f), '--clobber'], check=True, cwd=ROOT)
        files.append({'path': f'media/podcast/{ep}.{ext}', 'asset': f.name, 'bytes': len(data), 'sha256': hashlib.sha256(data).hexdigest()})
        f.unlink()
    for x in (f'{ep}-ytbg.png', f'{ep}-check-1.jpg', f'{ep}-check-3.jpg'):
        (P / x).unlink(missing_ok=True)
    t = dt.datetime.fromisoformat(job['release'])
    (P / 'release').mkdir(exist_ok=True)
    (P / 'release' / f'{ep}.json').write_text(json.dumps({
        'ep': ep, 'release': t.isoformat(), 'restoreFrom': (t - dt.timedelta(days=1)).isoformat(),
        'heldAt': dt.datetime.now(dt.timezone.utc).isoformat(timespec='seconds'), 'assets': 'podcast-batch', 'job': want, 'files': files,
        'note': 'bulk batch: files wait in the draft release podcast-batch; restored by .github/workflows/podcast-release.yml'},
        ensure_ascii=False, indent=1) + '\n')


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
