#!/usr/bin/env python3
"""Ukur voiceover untuk video percakapan.
Pakai: python suara.py vo.mp3 [offset=1.0]
Hasil: env.js (window.ENV = kekerasan suara per frame, 0..1, untuk gerak mulut),
       mencetak DUR dan potongan suara (waktu VIDEO) untuk menyusun TURNS.
Butuh ffmpeg/ffprobe di PATH."""
import subprocess, struct, math, re, sys
vo = sys.argv[1]; OFF = float(sys.argv[2]) if len(sys.argv) > 2 else 1.0
aud = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', vo], capture_output=True, text=True).stdout.strip())
DUR = math.ceil(aud + OFF + 1.5)
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', vo, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
n = len(raw) // 2; s = struct.unpack('<%dh' % n, raw); sr = 16000; env = []
for f in range(DUR * 30):
    t = f / 30 - OFF; a = int(t * sr); b = a + sr // 30
    if a < 0 or a >= n: env.append(0); continue
    seg = s[a:min(b, n)]; env.append(math.sqrt(sum(x * x for x in seg) / len(seg)) / 32768)
srt = sorted(e for e in env if e > 0.01); ref = srt[int(len(srt) * .9)] if srt else 1
sm = []; p = 0
for e in env:
    v = min(1, e / ref); p = v if v > p else p * 0.55 + v * 0.45; sm.append(round(p, 3))
open('env.js', 'w').write('window.ENV=' + str(sm) + ';')
out = subprocess.run(['ffmpeg', '-i', vo, '-af', 'silencedetect=noise=-30dB:d=0.25', '-f', 'null', '-'], capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', out)]; en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', out)]
segs, cur = [], 0.0; pairs = list(zip(st, en))
if pairs and pairs[0][0] < .05: cur = pairs[0][1]; pairs = pairs[1:]
for a, b in pairs: segs.append((cur, a)); cur = b
segs.append((cur, st[-1] if len(st) > len(en) else aud))
print(f'durasi vo {aud:.2f} dtk -> DUR = {DUR} ({DUR*30} frame). env.js ditulis ({len(sm)} nilai).')
print('Potongan suara (waktu VIDEO; jeda panjang = kemungkinan ganti pembicara):')
prev = None
for a, b in segs:
    if b - a < .08: continue
    gap = '' if prev is None else f'   jeda {a - prev:.2f}'
    print(f'  {a + OFF:6.2f} - {b + OFF:6.2f}{gap}'); prev = b
