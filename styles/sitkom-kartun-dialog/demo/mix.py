"""Campuran suara: dialog + efek + musik latar pelan  ->  out/mix.wav (dijalankan dengan Python milik lemo-opuscar)"""
import json, os, sys
from pathlib import Path
import numpy as np
SINI = Path(__file__).resolve().parent; sys.path.insert(0, str(Path(os.environ['LIB']) / 'core' / 'audio'))
import soundfile as sf
import sfx
SR = sfx.SR; N = json.loads((SINI / 'naskah.json').read_text('utf-8-sig')); J = json.loads((SINI / 'out/jadwal.json').read_text('utf8')); A = list(zip(N['adegan'], J['adegan']))
buf = np.zeros((int((J['dur']) * SR), 2)); suara = np.zeros_like(buf); t_ = lambda d: np.arange(int(d * SR)) / SR

def petik(f, d=.55): t = t_(d); return sum(np.sin(2 * np.pi * f * k * t) * np.exp(-t * (7 + 5 * k)) / k ** 1.5 for k in range(1, 6)) * np.minimum(1, t / .003)
def koin(): return sum(np.pad(np.sin(2 * np.pi * f * t_(.35)) * np.exp(-t_(.35) * 14), (int(o * SR), int((.09 - o) * SR))) for f, o in ((2350, 0), (3520, .06), (4700, .06))) * .5
def kaget(): # "deng": dua nada rendah + geseran naik
    t = t_(1.1); return (np.sin(2 * np.pi * 98 * t) + .7 * np.sin(2 * np.pi * 103.8 * t) + .4 * np.sin(2 * np.pi * 196 * t)) * np.exp(-t * 3.2) * .6 * np.minimum(1, t / .004)
def drum(): return np.concatenate([np.pad(sfx.thump(.8), (0, 0))[:int(.17 * SR)], sfx.thump(.9)[:int(.2 * SR)], sfx.crash(.5)[:int(.9 * SR)]])
EFEK = {'koin': koin, 'kaget': kaget, 'badumtss': drum, 'ding': sfx.ding, 'pop': sfx.pop, 'whoosh': sfx.whoosh, 'gebrak': sfx.crash, 'pintu': sfx.creak}

X = {n: p['x'] for n, p in N['pemain'].items()}; DARI = []
for n, _ in A:                                     # posisi pembicara di awal tiap adegan
    X.update({k: u['x'] for k, u in {n['siapa']: n, **n.get('lain', {})}.items() if 'x' in u}); DARI.append(X[n['siapa']]); X[n['siapa']] = n.get('gerak', {}).get('x', X[n['siapa']])
for i, (n, j) in enumerate(A):
    if j.get('wav'): x, sr = sf.read(SINI / 'out/suara' / j['wav']); assert sr == SR, f"{j['wav']}: {sr} Hz"; sfx.add(suara, x, j['ucap'], .9, 0)
    if n.get('sfx'):
        if n['sfx'] not in EFEK: sys.exit(f"adegan {i + 1}: sfx '{n['sfx']}' tidak dikenal. Pilihan: {', '.join(EFEK)}")
        x = sfx.norm(EFEK[n['sfx']]()); sfx.add(buf, x, j['mulai'] + .02, .2 if n.get('teks') else .3, 0)   # lebih pelan kalau ada dialog
    if n.get('gerak'):
        p = N['pemain'][n['siapa']]; langkah = max(1, round(abs(n['gerak']['x'] - DARI[i]) / ((84 if p.get('rupa', {}).get('celana') == 'rok' else 125) * p.get('tinggi', 1))))   # sama dengan index.html
        for k in (np.arange(langkah) + 1) * n['gerak']['lama'] / langkah: sfx.add(buf, sfx.norm(sfx.step()), j['mulai'] + k, .16, 0)
rng = np.random.default_rng(1); ruang = sfx.lp(rng.standard_normal(len(buf)), 420); buf += (ruang / np.abs(ruang).max() * .006)[:, None]
if N.get('musik'):  # petikan santai, berhenti saat adegan kaget supaya sunyinya terasa
    akor = [[196, 247, 294], [165, 196, 247], [131, 196, 262], [147, 220, 294]]; bas = [98, 82, 65, 73]; T = .3; m = np.zeros_like(buf)
    for k in range(int(J['dur'] / T)):
        w = k * T
        if any('kaget' in [u.get('ekspresi') for u in (a, *a.get('lain', {}).values())] and j['mulai'] - .05 <= w < j['akhir'] for a, j in A): continue
        b = (k // 8) % 4; sfx.add(m, petik(bas[b] * 2 if k % 8 == 4 else bas[b] * 2 if k % 8 == 0 else akor[b][(k * 2) % 3] * 2), w, .05 if k % 4 else .07, .25 if k % 2 else -.25)
    e = sfx.lp(np.abs(suara[:, 0]), 6); m *= (1 - .55 * np.clip(e / .05, 0, 1))[:, None]; buf += m
buf += suara; buf = np.stack([sfx.limit(buf[:, k]) for k in (0, 1)], 1); buf[-int(.06 * SR):] *= np.linspace(1, 0, int(.06 * SR))[:, None]
sf.write(SINI / 'out/mix.wav', buf, SR, subtype='PCM_16'); print(f'mix.wav {len(buf) / SR:.2f} detik, puncak {np.abs(buf).max():.2f}')
