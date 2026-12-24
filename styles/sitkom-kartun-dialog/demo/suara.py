"""Memeriksa naskah.json, lalu membuat suara tiap dialog + jadwal film  ->  out/suara/*.wav, out/jadwal.json
Suara: Piper (offline). Baris dengan "rekaman": "suara/nama.wav" memakai rekaman sendiri. Uji: python suara.py --uji"""
import difflib, hashlib, json, os, re, shutil, subprocess, sys, wave
from functools import lru_cache
from pathlib import Path
import numpy as np

SINI = Path(__file__).resolve().parent
RUMAH = Path(os.environ.get('SITKOM_SUARA', Path.home() / '.sitkom-suara'))
SR, FPS, PER_MULUT = 48000, 30, 3                       # mulut berganti tiap 3 frame, seperti kartun aslinya
DERAU = (.3, .3)                                        # variasi suara Piper; lebih tinggi = lebih hidup tapi lebih sering salah ucap
# ejaan supaya mesin suara mengucapkan dengan benar
UCAPAN = {'password': 'pas word', 'wifi': 'waifai', 'rt': 'er te', 'rw': 'er we', 'hp': 'hape', 'whatsapp': 'watsap', 'charger': 'carjer', 'handphone': 'henfon', 'online': 'onlain',
          'gue': 'guweh', 'nggak': 'enggak', 'gak': 'enggak', 'google': 'gugel', 'youtube': 'yutub', 'facebook': 'fesbuk'}
MULUT = {'a': 'A', 'i': 'I', 'e': 'I', 'u': 'U', 'o': 'O', 'm': 'M', 'b': 'M', 'p': 'M', 's': 'E', 'c': 'E', 'j': 'E', 'z': 'E', 'y': 'I', 'w': 'U', 'f': 'I', 'v': 'I'}
SATUAN = 'nol satu dua tiga empat lima enam tujuh delapan sembilan sepuluh sebelas'.split()

# ---------- teks ----------
def angka(n):
    if n < 12: return SATUAN[n]
    if n < 20: return SATUAN[n - 10] + ' belas'
    if n < 100: return SATUAN[n // 10] + ' puluh' + sisa(n % 10)
    if n < 200: return 'seratus' + sisa(n - 100)
    if n < 1000: return SATUAN[n // 100] + ' ratus' + sisa(n % 100)
    if n < 2000: return 'seribu' + sisa(n - 1000)
    for besar, nama in ((10 ** 12, 'triliun'), (10 ** 9, 'miliar'), (10 ** 6, 'juta'), (1000, 'ribu')):
        if n >= besar: return angka(n // besar) + ' ' + nama + sisa(n % besar)
def sisa(n): return ' ' + angka(n) if n else ''

def ucapkan(kata):
    """Satu kata di naskah -> cara mengucapkannya: Rp50.000 -> lima puluh ribu rupiah, 3,5 -> tiga koma lima, wifi-nya -> waifai nya"""
    k = kata.lower(); akhir = re.search(r'[.,!?]*$', k)[0]; k = k[:len(k) - len(akhir)]; rp = re.match(r'rp\.?(?=\d)', k); k = k[rp.end():] if rp else k
    if k == 'rp': return ''
    k = re.sub(r'(?<![\d.])\d{1,3}(?:\.\d{3})+(?![\d.])', lambda m: m[0].replace('.', ''), k)
    for a, b in ((r'(\d),(\d)', r'\1 koma \2'), (r'(\d)/(\d)', r'\1 per \2'), (r'(\d)[.:](\d)', r'\1 \2'), (r'(?<=\d)%', ' persen'), (r'(?<=\d)x\b', ' kali'), (r'(?<=\d)(rb|k)\b', ' ribu'), (r'(?<=\d)jt\b', ' juta'), ('&', ' dan '), (r'\+', ' tambah '), ('=', ' sama dengan ')): k = re.sub(a, b, k)
    k = re.sub(r'\d+', lambda m: ' ' + (' '.join(SATUAN[int(d)] for d in m[0]) if len(m[0]) > 12 or (m[0][0] == '0' and len(m[0]) > 2) else angka(int(m[0]))) + ' ', k)
    k = re.sub(r'[^\w\s]|_', ' ', k.replace("'", '').replace('’', '')); k = re.sub(r'[a-z]+', lambda m: UCAPAN.get(m[0], m[0]), k)
    k = ' '.join(k.split()) + (' rupiah' if rp else ''); return k + re.sub(r'\.+', '.', akhir)[:1].replace('!', '.') if k else ''

def pecah(teks): return [w for w in re.sub(r'\s+([.,!?]+)', r'\1', teks).split() if ucapkan(w)]   # emoji dan tanda baca lepas bukan kata
def bersih(t): return re.sub(r'\s+', ' ', re.sub(r'[^\w\s?%&+=.,/:-]|_|(?<!\d)[.,/:]|[.,/:](?!\d)', '', t.lower())).strip()
BILANGAN = set(SATUAN) | set('belas puluh ratus seratus ribu seribu juta miliar rupiah koma'.split())

def frasa(kata, maks=32):
    """Kata-kata -> caption: per kalimat; kalimat panjang dibagi rata supaya tidak ada satu kata yang tercecer."""
    kalimat = [[]]
    for w in kata:
        if kalimat[-1] and re.search(r'[.!?]["”\')]*$', kalimat[-1][-1]) and len(bersih(' '.join(kalimat[-1]))) >= 6: kalimat.append([])   # "iya." terlalu sekilas untuk berdiri sendiri
        kalimat[-1].append(w)
    if len(kalimat) > 1 and len(bersih(' '.join(kalimat[-1]))) < 4: kalimat[-2:] = [kalimat[-2] + kalimat[-1]]
    hasil = []
    for kal in kalimat:
        n = -(-len(' '.join(kal)) // maks); target = len(' '.join(kal)) / max(1, n); kini = []
        for q in kal:
            if kini and n > 1 and len(' '.join(kini)) + len(q) / 2 > target and not (bersih(kini[-1]) in BILANGAN and bersih(q) in BILANGAN): hasil.append(kini); kini = []; n -= 1
            kini.append(q)
        if kini: hasil.append(kini)
    return hasil

# ---------- pemeriksaan naskah: salah ketik harus ketahuan di sini, bukan diam-diam diabaikan ----------
ANGKA, TEKS, YA = (int, float), (str,), (bool, int)
SFX = ['koin', 'kaget', 'badumtss', 'ding', 'pop', 'whoosh', 'gebrak', 'pintu']
RUPA = {'wajah': ['bulat', 'panjang', 'kotak'], 'rambut': ['rapi', 'poni', 'acak', 'panjang', 'kerudung', 'peci', 'topi', 'botak'], 'kumis': ['tebal', 'tipis'], 'mata': ['bulat', 'titik'], 'celana': ['pendek', 'panjang', 'rok'], 'alas': ['sandal', 'sepatu'],
        **dict.fromkeys(['jenggot', 'kacamata', 'bulu', 'alisTebal', 'keriput', 'kantung', 'lenganPanjang', 'kerah'], YA), **dict.fromkeys(['kulit', 'warnaRambut', 'warnaTopi', 'baju', 'warnaCelana', 'celemek', 'aksen'], 'warna'), 'motif': TEKS}
NASKAH = {'judul': TEKS, 'tanda': TEKS, 'latar': TEKS, 'musik': (bool,), 'pemain': (dict,), 'adegan': (list,)}
PEMAIN = {'x': ANGKA, 'hadap': [1, -1], 'tinggi': (.6, 1.3), 'lapis': ['depan', 'belakang'], 'suara': (dict,), 'rupa': (dict,)}
SUARA = {'nada': (-14, 12), 'badan': (-10, 8), 'tempo': (.6, 1.8)}
UBAH = {'x': ANGKA, 'hadap': [1, -1], 'ekspresi': TEKS, 'pose': TEKS, 'benda': (str, type(None))}
ADEGAN = {**UBAH, 'siapa': TEKS, 'teks': TEKS, 'ucap': TEKS, 'rekaman': TEKS, 'diam': (.1, 6), 'jeda': (0, 4), 'sesudah': (0, 4), 'kamera': ['lebar', 'dekat'], 'dorong': YA, 'latar': TEKS, 'sfx': SFX, 'lirik': (list,), 'gerak': (dict,), 'lain': (dict,), 'kepada': TEKS, 'fokus': TEKS, 'ulang': (int,)}

def validasi(N):
    salah = []
    def cek(isi, aturan, di):
        if not isinstance(isi, dict): return salah.append(f'{di}: harus berupa {{ ... }}')
        for k, v in isi.items():
            if k not in aturan: mirip = difflib.get_close_matches(k, aturan, 1); salah.append(f'{di}: kunci "{k}" tidak dikenal' + (f', maksudnya "{mirip[0]}"?' if mirip else '')); continue
            a = aturan[k]
            if a == 'warna': ok, harus = isinstance(v, str) and re.fullmatch(r'#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})', v), 'kode warna seperti "#5f8f7b"'
            elif isinstance(a, list): ok, harus = v in a and not isinstance(v, bool), 'salah satu dari: ' + ', '.join(map(str, a))
            elif isinstance(a[0], type): ok, harus = isinstance(v, a) and (bool in a or not isinstance(v, bool)), {str: 'teks dalam tanda kutip', bool: 'true atau false', dict: '{ ... }', list: '[ ... ]'}.get(a[0], 'angka tanpa tanda kutip')
            else: ok, harus = isinstance(v, ANGKA) and not isinstance(v, bool) and a[0] <= v <= a[1], f'angka {a[0]} sampai {a[1]}'
            if not ok: salah.append(f'{di}: "{k}": {json.dumps(v, ensure_ascii=False)} salah, harus {harus}')
    cek(N, NASKAH, 'naskah'); orang = N.get('pemain') if isinstance(N, dict) else None; daftar = N.get('adegan') if isinstance(N, dict) else None
    if not isinstance(orang, dict) or not orang: return salah + ['naskah: "pemain" belum diisi']
    if not isinstance(daftar, list) or not daftar: return salah + ['naskah: "adegan" belum diisi']
    if 'latar' not in N: salah.append('naskah: "latar" belum diisi')
    for n, p in orang.items():
        cek(p, PEMAIN, f'pemain {n}')
        if isinstance(p, dict):
            if 'x' not in p: salah.append(f'pemain {n}: "x" (posisi) belum diisi')
            cek(p.get('suara', {}), SUARA, f'pemain {n}, suara'); cek(p.get('rupa', {}), RUPA, f'pemain {n}, rupa')
    for i, a in enumerate(daftar, 1):
        di = f'adegan {i}'; cek(a, ADEGAN, di)
        if not isinstance(a, dict): continue
        if 'siapa' not in a: salah.append(f'{di}: "siapa" belum diisi')
        nama = [a.get(k) for k in ('siapa', 'kepada', 'fokus') if k in a] + list(a['lain'] if isinstance(a.get('lain'), dict) else [])
        salah += [f"{di}: pemain \"{n}\" tidak ada di naskah" for n in nama if n not in orang]
        for n, u in (a['lain'] if isinstance(a.get('lain'), dict) else {}).items(): cek(u, UBAH, f'{di}, lain.{n}')
        if isinstance(a.get('teks'), str):
            if not pecah(a['teks']): salah.append(f'{di}: "teks" tidak berisi kata')
        elif 'teks' not in a and 'diam' not in a: salah.append(f'{di}: isi "teks" atau "diam"')
        if 'rekaman' in a and 'teks' not in a: salah.append(f'{di}: "rekaman" butuh "teks" untuk caption')
        if isinstance(a.get('rekaman'), str) and not (SINI / a['rekaman']).is_file(): salah.append(f"{di}: rekaman {a['rekaman']} tidak ditemukan")
        if isinstance(a.get('gerak'), dict):
            cek(a['gerak'], {'x': ANGKA, 'lama': (.2, 6)}, f'{di}, gerak')
            if set(a['gerak']) != {'x', 'lama'}: salah.append(f'{di}: "gerak" butuh "x" dan "lama"')
            if a.get('kamera') == 'dekat': salah.append(f'{di}: berjalan ("gerak") hanya untuk kamera "lebar"')
        if isinstance(a.get('lirik'), list) and not (len(a['lirik']) == 2 and all(isinstance(v, ANGKA) and abs(v) <= 1 for v in a['lirik'])): salah.append(f'{di}: "lirik" harus dua angka -1 sampai 1, misalnya [0, 0]')
    if not salah and not N.get('musik') and not any(a.get('teks') or a.get('sfx') for a in daftar): salah.append('film ini tidak punya suara sama sekali; isi "musik": true atau tambahkan dialog')
    return salah

# ---------- suara ----------
def ffmpeg(*a, ke):
    """Tulis ke berkas sementara dulu: build yang terhenti tidak meninggalkan suara terpotong."""
    s = ke.with_suffix('.sementara.wav'); r = subprocess.run(['ffmpeg', '-v', 'error', '-y', *map(str, a), str(s)], capture_output=True, text=True, errors='replace')
    if r.returncode: sys.exit(f'ffmpeg gagal membuat {ke.name}: {r.stderr.strip()[:300]}')
    os.replace(s, ke)

@lru_cache
def rubberband(): return 'rubberband' in subprocess.run(['ffmpeg', '-hide_banner', '-filters'], capture_output=True, text=True).stdout

def baca(p):
    with wave.open(str(p)) as w: return np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(np.float32) / 32768

TEPI = 'silenceremove=start_periods=1:start_threshold=-42dB,areverse'
RAPI = f'highpass=f=80,loudnorm=I=-17:TP=-2:LRA=7,{TEPI},{TEPI}'

def buat(teks, s, ke, ulang=0):
    """Piper lalu geser karakter suara: badan = ukuran tubuh (formant), nada = tinggi suara; satuan semitone. Benih tetap: naskah sama = suara sama."""
    import onnxruntime
    from piper_tts import PiperVoice, SynthesisConfig
    onnxruntime.set_seed(1000 + ulang); piper = PiperVoice.load(str(RUMAH / 'id.onnx'))
    n, b = s.get('nada', 0), s.get('badan', 0); f = 2 ** (b / 12); mentah = ke.with_suffix('.mentah.wav')
    with wave.open(str(mentah), 'wb') as w: piper.synthesize_wav(teks, w, syn_config=SynthesisConfig(length_scale=s.get('tempo', 1) * f, noise_scale=DERAU[0], noise_w_scale=DERAU[1]))
    with wave.open(str(mentah)) as w: sr = w.getframerate()
    rantai = [f'asetrate={round(sr * f)}', f'aresample={SR}']      # tempo ikut melambat di sini, sudah diimbangi length_scale
    if rubberband(): rantai.append(f'rubberband=pitch={2 ** ((n - b) / 12):.5f}:formant=preserved:window=short')
    else: print('  ! ffmpeg tanpa rubberband: tinggi suara hanya mengikuti "badan"')
    ffmpeg('-i', mentah, '-af', ','.join(rantai + [RAPI]), '-ar', SR, '-ac', 1, ke=ke); mentah.unlink()

def selaraskan(kata, x):
    """Huruf -> waktu: huruf dibagi rata di atas bagian yang bersuara (jeda dilewati)."""
    k = SR // FPS; n = max(1, len(x) // k + 1); e = np.array([np.sqrt(np.mean(x[i * k:(i + 1) * k] ** 2)) if len(x[i * k:(i + 1) * k]) else 0 for i in range(n)])
    bunyi = e > max(.012, .13 * np.percentile(e, 95))
    if not bunyi.any(): return None
    for i in range(1, n - 1):                                  # celah 1-2 frame = konsonan p/t/k, bukan jeda
        if not bunyi[i] and bunyi[i - 1] and bunyi[i + 1:i + 3].any(): bunyi[i] = True
    kum = np.cumsum(bunyi) / bunyi.sum(); huruf = []
    for i, w in enumerate(kata):
        u = re.sub(r'ng|ny', 'n', re.sub(r'[^a-z]', '', ucapkan(w))) or 'a'; huruf += [(i, h, 1.6 if h in 'aiueo' else .8) for h in u]
    batas = np.cumsum([h[2] for h in huruf]) / sum(h[2] for h in huruf)
    pos = np.minimum(np.searchsorted(batas, kum - 1e-9), len(huruf) - 1)            # huruf yang aktif di tiap frame
    mulut = []
    for i in range(0, n, PER_MULUT):
        seg = [MULUT[huruf[p][1]] for p, b in zip(pos[i:i + PER_MULUT], bunyi[i:i + PER_MULUT]) if b and huruf[p][1] in MULUT]
        diam = bunyi[i:i + PER_MULUT].sum() * 2 < len(bunyi[i:i + PER_MULUT]); mulut.append('M' if diam else seg[len(seg) // 2] if seg else (mulut[-1] if mulut and mulut[-1] != 'M' else 'I'))
    awal = int(np.argmax(bunyi)); mulai = [max(awal, int(np.argmax(pos >= next(j for j, h in enumerate(huruf) if h[0] == i)))) / FPS for i in range(len(kata))]
    return mulut, mulai

def main():
    if not shutil.which('ffmpeg'): sys.exit('ffmpeg tidak ditemukan; pasang ffmpeg 7 atau lebih baru')
    try: N = json.loads((SINI / 'naskah.json').read_text('utf-8-sig'))
    except json.JSONDecodeError as e: sys.exit(f'naskah.json rusak di baris {e.lineno}, kolom {e.colno}: biasanya koma kurang/lebih atau tanda kutip belum ditutup')
    salah = validasi(N)
    if salah: sys.exit('NASKAH BERMASALAH:\n- ' + '\n- '.join(salah))
    out = SINI / 'out' / 'suara'; out.mkdir(parents=True, exist_ok=True); t, jadwal = 0.0, []
    for i, a in enumerate(N['adegan'], 1):
        b, jalan = {'mulai': t}, (a.get('gerak') or {}).get('lama', 0)
        if 'teks' in a:
            s = N['pemain'][a['siapa']].get('suara', {}); kata = pecah(a['teks']); ucap = ' '.join(ucapkan(w) for w in pecah(a.get('ucap', a['teks'])))
            if a.get('rekaman'): p = out / f'rekaman_{i}.wav'; ffmpeg('-i', SINI / a['rekaman'], '-af', f'aresample={SR},{RAPI}', '-ar', SR, '-ac', 1, ke=p)
            else:
                p = out / (hashlib.sha1(json.dumps([ucap, s, a.get('ulang', 0), SR, DERAU, RAPI, rubberband()], sort_keys=True).encode()).hexdigest()[:12] + '.wav')
                if not p.exists(): buat(ucap, s, p, a.get('ulang', 0))
            x = baca(p); hasil = selaraskan(kata, x) if len(x) else None
            if not hasil: sys.exit(f"adegan {i}: {'rekaman ' + a['rekaman'] if a.get('rekaman') else 'suara'} kosong atau terlalu pelan")
            mulut, waktu = hasil; awal = t + a.get('jeda', .12) + jalan; d = len(x) / SR; cap, k = [], 0
            for f in frasa(kata): cap.append({'t': awal + waktu[k], 'teks': bersih(' '.join(f))}); k += len(f)
            for c, nx in zip(cap, cap[1:] + [{'t': awal + d + .08}]): c['akhir'] = nx['t']
            b |= {'wav': p.name, 'ucap': awal, 'lama': d, 'mulut': mulut, 'caption': cap}; t = awal + d + a.get('sesudah', .18)
        else: t += a['diam'] + jalan
        t = round(t * FPS) / FPS; b['akhir'] = t; jadwal.append(b); print(f"{i:2d} {b['mulai']:6.2f}-{t:6.2f}  {a['siapa']:8s} {a.get('teks', '(diam)')}")
    (SINI / 'out' / 'jadwal.json').write_text(json.dumps({'dur': t, 'adegan': jadwal}, indent=1), 'utf8'); print(f'durasi {t:.2f} detik')

def uji():
    for a, b in {'Rp50.000?': 'lima puluh ribu rupiah?', '1.250.000': 'satu juta dua ratus lima puluh ribu', '3,5': 'tiga koma lima', '50%': 'lima puluh persen', '07.30': 'tujuh tiga puluh', '3x': 'tiga kali', '1/2': 'satu per dua', '5rb,': 'lima ribu,',
                 'wifi-nya': 'waifai nya', '😂🔥': '', '...': '', '2026': 'dua ribu dua puluh enam', '113': 'seratus tiga belas', '0812345': 'nol delapan satu dua tiga empat lima'}.items(): assert ucapkan(a) == b, (a, ucapkan(a), b)
    F = lambda t: [bersih(' '.join(f)) for f in frasa(pecah(t))]
    assert F('bu, password wifi-nya apa?') == ['bu password wifi-nya apa?']; assert F('iya. beli kopi dulu.') == ['iya beli kopi dulu']; assert F('... iya bu 😂 !') == ['iya bu']
    assert F('bu, harganya Rp50.000?') == ['bu harganya rp50.000?']; assert F('A. B. C.') == ['a b c']; assert F('beratnya 3,5 kilo, diskon 50%!') == ['beratnya 3,5 kilo diskon 50%']
    p = F('kalau begitu saya pulang dulu saja ya bu besok saya ke sini lagi'); assert len(p) > 1 and min(map(len, p)) > 12, p
    assert not any(a.endswith('dua') for a in F('mbak saya mau pinjam uang dua puluh ribu lagi boleh'))
    x = np.concatenate([np.ones(SR), np.zeros(SR), np.ones(SR)]).astype(np.float32); m, k = selaraskan(['mama', 'papa'], x); assert m[15] == 'M' and 'A' in m[:10] and k[1] >= .9, (m, k)
    assert selaraskan(['halo'], np.zeros(SR, np.float32)) is None
    dasar = lambda **a: {'latar': 'warung', 'pemain': {'a': {'x': 300}}, 'adegan': [{'siapa': 'a', 'teks': 'halo', **a}]}
    assert not validasi(dasar())
    for buruk in ({'ekspreshi': 'marah'}, {'kamera': 'jauh'}, {'sfx': 'boing'}, {'diam': '2'}, {'gerak': {'x': 5}}, {'gerak': {'x': 5, 'lama': 1}, 'kamera': 'dekat'}, {'siapa': 'z'}, {'fokus': 'z'}, {'lirik': 'kiri'}, {'teks': '😂'}, {'teks': 5}, {'rekaman': 'x.wav'}, {'lain': {'a': {'gerak': 1}}}, {'jeda': -1}): assert validasi(dasar(**buruk)), buruk
    n = dasar(); n['pemain']['a'] |= {'rupa': {'rambut': 'gondrong', 'baju': 'merah'}, 'suara': {'nadaa': 3}}; assert len(validasi(n)) == 3, validasi(n)
    print('uji lolos')

if __name__ == '__main__': uji() if '--uji' in sys.argv else main()
