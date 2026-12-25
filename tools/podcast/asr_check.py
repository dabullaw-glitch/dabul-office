"""Transcribe a finished episode on the runner and save the transcript encrypted (only the session that asked holds the key).
Usage: asr_check.py epNN  (needs /tmp/epNN.mp3)"""
import base64, json, os, pathlib, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel

ep = sys.argv[1]
m = WhisperModel('ivrit-ai/whisper-large-v3-turbo-ct2', device='cpu', compute_type='int8', cpu_threads=os.cpu_count())
pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'/tmp/{ep}.mp3', '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True, check=True).stdout
audio = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768
AT = float(os.environ.get('AT') or -1)   # listen again only around this second (a whole sentence missing in the first pass)
if AT >= 0: audio = audio[int(max(AT - 8, 0) * 16000):int((AT + 14) * 16000)]
segs, _ = m.transcribe(audio, language='he', beam_size=2, vad_filter=os.environ.get('VAD', '1') == '1', condition_on_previous_text=False)
out = json.dumps([[round(s.start, 1), round(s.end, 1), s.text] for s in segs], ensure_ascii=False).encode()
key, iv = os.urandom(32), os.urandom(16)
c = subprocess.run(['openssl', 'enc', '-aes-256-cbc', '-K', key.hex(), '-iv', iv.hex()], input=out, capture_output=True, check=True).stdout
pub = str(pathlib.Path(__file__).with_name('check_pub.pem'))
k = subprocess.run(['openssl', 'pkeyutl', '-encrypt', '-pubin', '-inkey', pub, '-pkeyopt', 'rsa_padding_mode:oaep'], input=key + iv, capture_output=True, check=True).stdout
pathlib.Path(f'/tmp/{ep}.check.json').write_text(json.dumps({'k': base64.b64encode(k).decode(), 'c': base64.b64encode(c).decode()}))
print(ep, 'segments', len(json.loads(out)))
