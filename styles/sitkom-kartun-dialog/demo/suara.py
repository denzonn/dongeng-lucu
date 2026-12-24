"""Membuat suara tiap dialog + jadwal film dari naskah.json  ->  out/suara/*.wav, out/jadwal.json
Suara: Piper (offline). Baris dengan "rekaman": "suara/nama.wav" memakai rekaman sendiri apa adanya."""
import hashlib, json, os, re, subprocess, sys, wave
from pathlib import Path
import numpy as np

SINI = Path(__file__).resolve().parent
RUMAH = Path(os.environ.get('SITKOM_SUARA', Path.home() / '.sitkom-suara'))
SR, FPS, PER_MULUT = 48000, 30, 3                       # mulut berganti tiap 3 frame, seperti kartun aslinya
UCAPAN = {'password': 'pas word', 'wifi': 'waifai', 'rt': 'erte', 'hp': 'hape'}   # ejaan supaya mesin suara mengucapkan dengan benar
MULUT = {'a': 'A', 'i': 'I', 'e': 'I', 'u': 'U', 'o': 'O', 'm': 'M', 'b': 'M', 'p': 'M', 's': 'E', 'c': 'E', 'j': 'E', 'z': 'E', 'y': 'I', 'w': 'U', 'f': 'I', 'v': 'I'}
_piper = None

def ffmpeg(*a): subprocess.run(['ffmpeg', '-v', 'error', '-y', *map(str, a)], check=True)
def punya_rubberband(): return 'rubberband' in subprocess.run(['ffmpeg', '-hide_banner', '-filters'], capture_output=True, text=True).stdout

def baca(p):
    with wave.open(str(p)) as w: return np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(np.float32) / 32768

def buat(teks, s, ke):
    """Piper lalu geser karakter suara: badan = ukuran tubuh (formant), nada = tinggi suara; satuan semitone."""
    global _piper
    from piper_tts import PiperVoice, SynthesisConfig
    _piper = _piper or PiperVoice.load(str(RUMAH / 'id.onnx'))
    mentah = ke.with_suffix('.mentah.wav')
    with wave.open(str(mentah), 'wb') as w: _piper.synthesize_wav(teks, w, syn_config=SynthesisConfig(length_scale=s.get('tempo', 1), noise_scale=.6, noise_w_scale=.7))
    with wave.open(str(mentah)) as w: sr = w.getframerate()
    n, b = s.get('nada', 0), s.get('badan', 0); f = 2 ** (b / 12)
    rantai = [f'asetrate={round(sr * f)}', f'aresample={SR}', f'atempo={1 / f:.5f}']
    if punya_rubberband(): rantai.append(f'rubberband=pitch={2 ** ((n - b) / 12):.5f}:formant=preserved')
    else: print('  ! ffmpeg tanpa rubberband: tinggi suara hanya mengikuti "badan"')
    tepi = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse'
    ffmpeg('-i', mentah, '-af', ','.join(rantai + [tepi, tepi, 'highpass=f=80', 'loudnorm=I=-17:TP=-2:LRA=7']), '-ar', SR, '-ac', 1, ke)
    mentah.unlink()

def frasa(teks, maks=32):
    """Potong jadi caption: per kalimat; kalimat panjang dibagi rata supaya tidak ada satu kata yang tercecer."""
    hasil, kalimat = [], []
    for k in re.findall(r'[^.!?]+[.!?]*', teks):    # "iya." "oh." terlalu sekilas untuk berdiri sendiri
        if kalimat and len(kalimat[-1].strip()) < 6: kalimat[-1] += k
        else: kalimat.append(k)
    for kal in kalimat:
        kata = kal.split(); n = -(-len(' '.join(kata)) // maks); target = len(' '.join(kata)) / max(1, n); kini = []
        for q in kata:
            if kini and n > 1 and len(' '.join(kini)) + len(q) / 2 > target: hasil.append(kini); kini = []; n -= 1
            kini.append(q)
        if kini: hasil.append(kini)
    return hasil

def bersih(t): return re.sub(r'\s+', ' ', re.sub(r'[^\w\s?-]', '', t.lower())).strip()

def selaraskan(teks, x):
    """Huruf -> waktu: huruf dibagi rata di atas bagian yang bersuara (jeda dilewati)."""
    k = SR // FPS; n = max(1, len(x) // k + 1); e = np.array([np.sqrt(np.mean(x[i * k:(i + 1) * k] ** 2)) if len(x[i * k:(i + 1) * k]) else 0 for i in range(n)])
    bunyi = e > max(.012, .13 * np.percentile(e, 95)); kum = np.cumsum(bunyi) / max(1, bunyi.sum())
    kata, huruf = teks.split(), []
    for i, w in enumerate(kata):
        u = re.sub(r'[a-z]+', lambda m: UCAPAN.get(m[0], m[0]), w.lower()); u = re.sub(r'ng|ny', 'n', re.sub(r'[^a-z]', '', u)) or 'a'
        huruf += [(i, h, 1.6 if h in 'aiueo' else .8) for h in u]
    batas = np.cumsum([h[2] for h in huruf]) / sum(h[2] for h in huruf)
    pos = np.minimum(np.searchsorted(batas, kum - 1e-9), len(huruf) - 1)            # huruf yang aktif di tiap frame
    mulut = []
    for i in range(0, n, PER_MULUT):
        seg = [MULUT[huruf[p][1]] for p, b in zip(pos[i:i + PER_MULUT], bunyi[i:i + PER_MULUT]) if b and huruf[p][1] in MULUT]
        diam = not bunyi[i:i + PER_MULUT].any(); mulut.append('M' if diam else seg[len(seg) // 2] if seg else (mulut[-1] if mulut and mulut[-1] != 'M' else 'I'))
    mulai = [float(np.argmax(pos >= next(j for j, h in enumerate(huruf) if h[0] == i))) / FPS for i in range(len(kata))]
    return mulut, mulai

def main():
    N = json.loads((SINI / 'naskah.json').read_text('utf8')); out = SINI / 'out' / 'suara'; out.mkdir(parents=True, exist_ok=True)
    t, jadwal = 0.0, []
    for i, a in enumerate(N['adegan']):
        if a['siapa'] not in N['pemain']: sys.exit(f"adegan {i + 1}: pemain '{a['siapa']}' tidak ada di naskah")
        b = {'mulai': t}
        if a.get('teks'):
            s = N['pemain'][a['siapa']].get('suara', {}); ucap = re.sub(r'[a-z]+', lambda m: UCAPAN.get(m[0], m[0]), a.get('ucap', a['teks']).lower()).replace('-', ' ')
            if a.get('rekaman'):
                p = out / f"rekaman_{i + 1}.wav"; ffmpeg('-i', SINI / a['rekaman'], '-ar', SR, '-ac', 1, p)
            else:
                p = out / (hashlib.sha1(json.dumps([ucap, s, SR], sort_keys=True).encode()).hexdigest()[:12] + '.wav')
                if not p.exists(): buat(ucap, s, p)
            x = baca(p); mulut, kata = selaraskan(a['teks'], x); awal = t + a.get('jeda', .12) + (a.get('gerak') or {}).get('lama', 0); d = len(x) / SR
            cap, k = [], 0
            for f in frasa(a['teks']): cap.append({'t': awal + kata[k], 'teks': bersih(' '.join(f))}); k += len(f)
            for c, nx in zip(cap, cap[1:] + [{'t': awal + d + .08}]): c['akhir'] = nx['t']
            b |= {'wav': p.name, 'ucap': awal, 'lama': d, 'mulut': mulut, 'caption': cap}; t = awal + d + a.get('sesudah', .18)
        else: t += a.get('diam', 1) + (a.get('gerak') or {}).get('lama', 0)
        t = round(t * FPS) / FPS; b['akhir'] = t; jadwal.append(b)
        print(f"{i + 1:2d} {b['mulai']:6.2f}-{t:6.2f}  {a['siapa']:8s} {a.get('teks', '(diam)')}")
    (SINI / 'out' / 'jadwal.json').write_text(json.dumps({'dur': t, 'adegan': jadwal}, indent=1), 'utf8'); print(f'durasi {t:.2f} detik')

def uji():
    assert [' '.join(f) for f in frasa('bu, password wifi-nya apa?')] == ['bu, password wifi-nya apa?']
    assert [' '.join(f) for f in frasa('iya. beli kopi dulu.')] == ['iya. beli kopi dulu.']
    p = frasa('kalau begitu saya pulang dulu saja ya bu besok saya ke sini lagi'); assert len(p) > 1 and min(len(' '.join(f)) for f in p) > 12, p
    x = np.concatenate([np.ones(SR), np.zeros(SR), np.ones(SR)]).astype(np.float32); m, k = selaraskan('mama papa', x); assert m[15] == 'M' and 'A' in m[:10] and k[1] >= .9, (m, k)
    print('uji lolos')

if __name__ == '__main__': uji() if '--uji' in sys.argv else main()
