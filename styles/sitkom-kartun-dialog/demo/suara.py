"""Memeriksa naskah.json, lalu membuat suara tiap dialog + jadwal film  ->  out/suara/*.wav, out/jadwal.json
Suara: Piper (offline), atau Gemini (online) untuk pemain dengan "suara": {"gemini": "Puck"}. Baris dengan "rekaman": "suara/nama.wav" memakai rekaman sendiri.
Tiru suara sendiri di Gemini: python suara.py --tiru contoh.wav persetujuan.wav      Uji: python suara.py --uji"""
import base64, difflib, hashlib, json, os, re, shutil, subprocess, sys, time, unicodedata, urllib.error, urllib.request, wave
from functools import lru_cache
from pathlib import Path
import numpy as np

SINI = Path(__file__).resolve().parent
RUMAH = Path(os.environ.get('SITKOM_SUARA', Path.home() / '.sitkom-suara'))
SR, FPS, PER_MULUT = 48000, 30, 3                       # mulut berganti tiap 3 frame, seperti kartun aslinya
DERAU = (.3, .3)                                        # variasi suara Piper; lebih tinggi = lebih hidup tapi lebih sering salah ucap
# ejaan supaya mesin suara mengucapkan dengan benar
UCAPAN = {'password': 'pas word', 'wifi': 'waifai', 'rt': 'er te', 'rw': 'er we', 'hp': 'hape', 'whatsapp': 'watsap', 'charger': 'carjer', 'handphone': 'henfon', 'online': 'onlain',
          'gue': 'guweh', 'nggak': 'enggak', 'gak': 'enggak', 'ga': 'enggak', 'google': 'gugel', 'youtube': 'yutub', 'facebook': 'fesbuk',
          'meeting': 'miting', 'deadline': 'dedlain', 'bluetooth': 'blutut', 'download': 'donlod', 'upload': 'aplod', 'chat': 'cet', 'laptop': 'leptop', 'email': 'imeil', 'live': 'laif', 'game': 'gim', 'offline': 'oflain', 'like': 'laik', 'share': 'syer', 'story': 'stori', 'update': 'apdet',
          'website': 'websait', 'subscribe': 'subskraib', 'shopee': 'syopi', 'zoom': 'zum', 'call': 'kol', 'video': 'vidio', 'cash': 'kes', 'cashback': 'kes bek', 'delivery': 'deliveri', 'driver': 'draiver', 'gym': 'jim', 'healing': 'hiling', 'weekend': 'wiken', 'manager': 'menejer', 'sorry': 'sori',
          'smartphone': 'smartfon', 'streaming': 'striming', 'keyboard': 'kibod', 'error': 'eror', 'ghosting': 'gosting', 'budget': 'bajet', 'powerbank': 'pawer bengk', 'diet': 'di et',
          'ac': 'ase', 'tv': 'tivi', 'atm': 'a te em', 'sma': 'es em a', 'spbu': 'es pe be u', 'ugd': 'u ge de', 'usb': 'u es be', 'kua': 'ka u a', 'umr': 'u em er', 'otp': 'o te pe', 'cod': 'se o de', 'wa': 'we a', 'ig': 'i ge', 'vip': 'fi ai pi', 'ai': 'e ai', 'ok': 'oke',
          'dll': 'dan lain lain', 'dst': 'dan seterusnya', 'dsb': 'dan sebagainya', 'kg': 'kilo', 'km': 'kilometer', 'cm': 'senti', 'gr': 'gram', 'gb': 'giga', 'mb': 'mega', 'ml': 'mili',
          'yg': 'yang', 'dgn': 'dengan', 'tdk': 'tidak', 'sdh': 'sudah', 'blm': 'belum', 'jg': 'juga', 'utk': 'untuk', 'krn': 'karena', 'bgt': 'banget', 'sy': 'saya', 'tp': 'tapi', 'gpp': 'enggak apa apa', 'jgn': 'jangan'}
SERUAN = (('h?m{2,}|hm+', 'hem'), ('p?s{2,}t+', 'syut'), ('b+r{2,}', 'ber'), ('g+r{2,}', 'ger'), ('(ck)+', 'cek cek'))      # tanpa huruf vokal, mesin suara mengejanya "ha em em"
E_AKHIR = r'(?<!\S)(?![ks]ˈ?ə(?!\w))(\S+)ə(?!\w)'      # "e" di ujung kata dibaca e, bukan e pepet: sate, tempe, hape (kecuali "ke" dan "se")
MULUT = {'a': 'A', 'i': 'I', 'e': 'I', 'u': 'U', 'o': 'O', 'm': 'M', 'b': 'M', 'p': 'M', 's': 'E', 'c': 'E', 'j': 'E', 'z': 'E', 'y': 'I', 'w': 'U', 'f': 'I', 'v': 'I'}
BULAN = 'januari februari maret april mei juni juli agustus september oktober november desember'.split()
TELEPON = r'(?:\+62|0\d{2,3})(?:[ -]?\d{2,4}){2,3}\b'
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

def desimal(s): return float(re.sub(r'[,:]', '.', re.sub(r'\.(?=\d{3})', '', s)))
def eja(s): return ' '.join(SATUAN[int(d)] for d in s)
def bilangan(m): return f" {eja(m[0]) if len(m[0]) > 15 or m[0][0] == '0' else angka(int(m[0]))} "
def tanggal(m): h, b, t = m.groups(); return f'{int(h)} {BULAN[int(b) - 1]} {t}' if 0 < int(b) < 13 else m[0]
def jam(m): return f"{int(m[1])} {'' if m[2] == '00' else 'lewat ' + m[2][1] if m[2][0] == '0' else m[2]} "
def rentang(m): return f'{m[1]} sampai {m[2]}' if desimal(m[1].strip('%')) < desimal(m[2]) else f'{m[1]} {m[2]}'      # 2-3 hari; skor 3-1 dibaca "tiga satu"

def ucapkan(kata):
    """Satu kata di naskah -> cara mengucapkannya: Rp50.000 -> lima puluh ribu rupiah, 3,5 -> tiga koma lima, wifi-nya -> waifai nya"""
    k = kata.lower(); akhir = re.search(r'[^\w%&+=]*$', k)[0]; k = k[:len(k) - len(akhir)].lstrip('"\'“‘([{'); akhir = next((b for a, b in (('?', '?'), ('!', '.'), ('.', '.'), (',', ','), (';', ','), (':', ',')) if a in akhir), '')
    if k == 'rp': return ''
    if re.fullmatch(TELEPON, k): return ', '.join(eja(g) for g in re.findall(r'\d+', k)) + akhir       # nomor telepon dieja per angka
    if re.match(r'rp\.? *\d', k): k = re.sub(r'^([\d.,-]*\d(?:\s*(?:rb|ribu|k|jt|juta|m|miliar|milyar|triliun)\b)?(?:-?an\b)?)', r'\1 rupiah ', re.sub(r'rp\.? *(?=\d)', '', k)); k = re.sub(r'(?<=\d)m\b', ' miliar', k)
    k = re.sub(r'(?<![\d/-])(\d\d?)([/-])(\d\d?)\2(\d{4}|\d\d)(?![\d/-])', lambda m: tanggal(re.match(r'(\d+).(\d+).(\d+)', m[0])), k)
    k = re.sub(r'(?<![\d.,:-])(\d[\d.,:]*%?)-(\d(?:[\d.,:]*\d)?)(?![\d-])', rentang, k)
    k = re.sub(r'(?<![\d.])\d{1,3}(?:\.\d{3})+(?![\d.])', lambda m: m[0].replace('.', ''), k)
    k = re.sub(r'(?<![\d.:,])(0?[1-9]|1\d|2[0-4]|00)[.:]([0-5]\d)(?![\d.:,])', jam, k)
    for a, b in ((r'(\d),(\d)', r'\1 koma \2'), (r'(?<![\d.])(\d+)\.(\d+)(?![\d.])', r'\1 koma \2'), (r'(\d)/(\d)', r'\1 per \2'), (r'(\d)[.:](\d)', r'\1 \2'), (r'^-(?=\d)', 'minus '), (r'(?<=\d)%', ' persen'), (r'(?<=\d)x(?=\d|\b)', ' kali '), (r'(?<=\d)(rb|k)\b', ' ribu'), (r'(?<=\d)jt\b', ' juta'), (r'(?<=\d)m\b', ' meter'), ('&', ' dan '), (r'\+', ' tambah '), ('−', ' kurang '), ('=', ' sama dengan ')): k = re.sub(a, b, k)
    k = re.sub(r' *-?\ban\b', 'an', re.sub(r'\d+', bilangan, k)) if re.search(r'\d-?an\b', k) else re.sub(r'\d+', bilangan, k)      # tahun 90-an -> sembilan puluhan
    k = re.sub(r'[^\w\s]|_', ' ', re.sub(r"['’‘`]", '', k)); k = re.sub(r'[a-z]+', lambda m: UCAPAN.get(m[0]) or next((b for a, b in SERUAN if re.fullmatch(a, m[0])), m[0]), k)
    k = ' '.join(k.split()); return k + akhir if k else ''

def pecah(teks):
    """Naskah -> kata. Yang bacaannya melibatkan kata sebelah (3 kg/hari, $5, 30°C, 5 x 3) ditulis ulang dulu, jadi suara dan caption tetap sama."""
    t = unicodedata.normalize('NFKC', teks).replace('⁄', '/').replace('×', 'x')
    for a, b in ((r'(?<=\d)[–—](?=\d)', '-'), (r'(\d) *- *(\d+ *=)', r'\1 − \2'), (r'(\d) +[-–] +(?=\d)', r'\1-'), (r'(\d) +(%|x +(?=\d))', lambda m: m[1] + m[2].strip()), (r'(\w)/(?=(jam|menit|detik|hari|minggu|bulan|tahun|orang|kg|kilo|liter|meter|porsi|bungkus|biji|buah|pcs)\b)', r'\1 per '),
                 (r'\$ ?(\d(?:[\d.,]*\d)?)', r'\1 dolar'), (r'(\d) ?°(?: ?[cC]\b)?', r'\1 derajat'), (r'\s+[-–—]+(?=\s)', ','), (r'(?<=\w)[–—]+(?=\w)', ', '), (r'(?<=\w)(\.{2,}|[,;:!?]+)(?=[^\W\d])', r'\1 '), (r'\s+([.,!?]+)', r'\1')): t = re.sub(a, b, t)
    return [w for w in re.findall(rf'(?<!\S){TELEPON}(?!\w)\S*|[Rr][Pp]\.? *\d[\d.,-]* +(?:ribu|juta|miliar|milyar|triliun)\b\S*|[Rr][Pp]\.? *\d\S*|\S+', t) if ucapkan(w)]   # emoji dan tanda baca lepas bukan kata
def bersih(t):
    t = re.sub(r"(?<=\w)(?:[./:_](?=[^\W\d])|(?<=[^\W\d])[./:_](?=\d))", ' ', t.lower().replace('−', '-'))      # dan/atau, google.com: jangan menempel
    return re.sub(r'\s+', ' ', re.sub(r'[^\w\s?%&+=.,/:-]|_|(?<!\d)[.,/:]|[.,/:](?!\d)', '', t)).strip()
BILANGAN = set(SATUAN) | set('belas puluh ratus seratus ribu seribu juta miliar rupiah koma'.split())

LEKAT = set('tidak nggak gak ga bukan belum jangan yang di ke dari dan atau untuk dengan akan sudah boleh bisa mau'.split())      # menempel ke kata sesudahnya

def frasa(kata, maks=32):
    """Kata-kata -> caption: per kalimat; kalimat panjang dibagi rata supaya tidak ada satu kata yang tercecer."""
    kalimat = [[]]
    for w in kata:
        if kalimat[-1] and re.search(r'[.!?]\W*$', kalimat[-1][-1]) and len(bersih(' '.join(kalimat[-1]))) >= 6: kalimat.append([])   # "iya." terlalu sekilas untuk berdiri sendiri
        kalimat[-1].append(w)
    if len(kalimat) > 1 and len(bersih(' '.join(kalimat[-1]))) < 4: kalimat[-2:] = [kalimat[-2] + kalimat[-1]]
    hasil = []
    for kal in kalimat:
        n = -(-len(' '.join(kal)) // maks); target = len(' '.join(kal)) / max(1, n); kini = []
        for q in kal:
            if kini and n > 1 and len(' '.join(kini)) + len(q) / 2 > target and not (bersih(kini[-1]) in BILANGAN and bersih(q) in BILANGAN): 
                bawa = []
                while len(kini) > 1 and len(bawa) < 2 and kini[-1].lower() in LEKAT: bawa.insert(0, kini.pop())
                hasil.append(kini); kini = bawa; n -= 1
            kini.append(q)
        if kini: hasil.append(kini)
    return hasil

def rapatkan(cap, minimal=.55, maks=36):
    """Caption yang lewat terlalu cepat digabung dengan tetangganya yang lebih pendek supaya sempat dibaca."""
    while len(cap) > 1:
        i = min(range(len(cap)), key=lambda i: cap[i]['akhir'] - cap[i]['t']); a = min((j for j in (i - 1, i) if 0 <= j < len(cap) - 1), key=lambda j: len(cap[j]['teks'] + cap[j + 1]['teks'])); b = a + 1
        if cap[i]['akhir'] - cap[i]['t'] >= minimal or len(cap[a]['teks'] + cap[b]['teks']) > maks: break
        cap[a:b + 1] = [{'t': cap[a]['t'], 'teks': cap[a]['teks'] + ' ' + cap[b]['teks'], 'akhir': cap[b]['akhir']}]
    return cap

# ---------- pemeriksaan naskah: salah ketik harus ketahuan di sini, bukan diam-diam diabaikan ----------
ANGKA, TEKS, YA = (int, float), (str,), (bool, int)
SFX = ['koin', 'kaget', 'badumtss', 'ding', 'pop', 'whoosh', 'gebrak', 'pintu']
RUPA = {'wajah': ['bulat', 'panjang', 'kotak'], 'rambut': ['rapi', 'poni', 'acak', 'panjang', 'kerudung', 'peci', 'topi', 'botak'], 'kumis': ['tebal', 'tipis'], 'mata': ['bulat', 'titik'], 'celana': ['pendek', 'panjang', 'rok'], 'alas': ['sandal', 'sepatu'],
        **dict.fromkeys(['jenggot', 'kacamata', 'bulu', 'alisTebal', 'keriput', 'kantung', 'lenganPanjang', 'kerah'], YA), **dict.fromkeys(['kulit', 'warnaRambut', 'warnaTopi', 'baju', 'warnaCelana', 'celemek', 'aksen'], 'warna'), 'motif': TEKS}
NASKAH = {'judul': TEKS, 'tanda': TEKS, 'latar': TEKS, 'musik': (bool,), 'pemain': (dict,), 'adegan': (list,)}
PEMAIN = {'x': ANGKA, 'hadap': [1, -1], 'tinggi': (.6, 1.3), 'lapis': ['depan', 'belakang'], 'suara': (dict,), 'rupa': (dict,)}
SUARA = {'nada': (-14, 12), 'badan': (-10, 8), 'tempo': (.6, 1.8), 'gemini': TEKS, 'gaya': TEKS}
UBAH = {'x': ANGKA, 'hadap': [1, -1], 'ekspresi': TEKS, 'pose': TEKS, 'benda': (str, type(None))}
ADEGAN = {**UBAH, 'siapa': TEKS, 'teks': TEKS, 'ucap': TEKS, 'rekaman': TEKS, 'diam': (.1, 6), 'jeda': (0, 4), 'sesudah': (0, 4), 'kamera': ['lebar', 'dekat'], 'dorong': YA, 'latar': TEKS, 'sfx': SFX, 'lirik': (list,), 'gerak': (dict,), 'lain': (dict,), 'kepada': TEKS, 'fokus': TEKS, 'ulang': (int,), 'gaya': TEKS}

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
            cek(p.get('suara', {}), SUARA, f'pemain {n}, suara'); u = p['suara'] if isinstance(p.get('suara'), dict) else {}
            if 'gemini' in u and {'nada', 'badan', 'tempo'} & set(u): salah.append(f'pemain {n}, suara: "nada", "badan", dan "tempo" hanya untuk suara bawaan; untuk Gemini pakai "gaya"')
            if 'gaya' in u and 'gemini' not in u: salah.append(f'pemain {n}, suara: "gaya" butuh "gemini"')
            cek(p.get('rupa', {}), RUPA, f'pemain {n}, rupa')
    for i, a in enumerate(daftar, 1):
        di = f'adegan {i}'; cek(a, ADEGAN, di)
        if not isinstance(a, dict): continue
        if 'siapa' not in a: salah.append(f'{di}: "siapa" belum diisi')
        nama = [a.get(k) for k in ('siapa', 'kepada', 'fokus') if k in a] + list(a['lain'] if isinstance(a.get('lain'), dict) else [])
        salah += [f"{di}: pemain \"{n}\" tidak ada di naskah; yang ada: {', '.join(orang)}" for n in nama if isinstance(n, str) and n not in orang]
        for n, u in (a['lain'] if isinstance(a.get('lain'), dict) else {}).items(): cek(u, UBAH, f'{di}, lain.{n}')
        if isinstance(a.get('teks'), str):
            if not pecah(a['teks']): salah.append(f'{di}: "teks" tidak berisi kata')
            if 'diam' in a: salah.append(f'{di}: "diam" hanya untuk adegan tanpa "teks"; hening sebelum/sesudah bicara pakai "jeda" atau "sesudah"')
        elif 'teks' not in a and 'diam' not in a: salah.append(f'{di}: isi "teks" atau "diam"')
        if isinstance(a.get('ucap'), str) and not pecah(a['ucap']): salah.append(f'{di}: "ucap" tidak berisi kata; hapus saja kalau tidak perlu')
        if 'gaya' in a and isinstance(orang.get(a.get('siapa') if isinstance(a.get('siapa'), str) else None), dict) and 'gemini' not in (orang[a['siapa']].get('suara') or {}): salah.append(f'{di}: "gaya" hanya untuk pemain dengan suara "gemini"')
        if isinstance(a.get('ulang'), int) and not 0 <= a['ulang'] <= 99: salah.append(f'{di}: "ulang" harus 0 sampai 99')
        if 'rekaman' in a and 'teks' not in a: salah.append(f'{di}: "rekaman" butuh "teks" untuk caption')
        if isinstance(a.get('rekaman'), str) and not (SINI / a['rekaman']).is_file(): salah.append(f"{di}: rekaman {a['rekaman']} tidak ditemukan; taruh di folder film ini: {SINI}")
        if isinstance(a.get('gerak'), dict):
            cek(a['gerak'], {'x': ANGKA, 'lama': (.2, 6)}, f'{di}, gerak')
            if set(a['gerak']) != {'x', 'lama'}: salah.append(f'{di}: "gerak" butuh "x" dan "lama"')
            if a.get('kamera') == 'dekat': salah.append(f'{di}: berjalan ("gerak") hanya untuk kamera "lebar"')
        if isinstance(a.get('lirik'), list) and not (len(a['lirik']) == 2 and all(isinstance(v, ANGKA) and abs(v) <= 1 for v in a['lirik'])): salah.append(f'{di}: "lirik" harus dua angka -1 sampai 1, misalnya [0, 0]')
    if not salah and not N.get('musik') and not any(a.get('teks') or a.get('sfx') for a in daftar): salah.append('film ini tidak punya suara sama sekali; isi "musik": true atau tambahkan dialog')
    return salah

# ---------- suara ----------
def ffmpeg(*a, ke, untuk=''):
    """Tulis ke berkas sementara dulu: build yang terhenti tidak meninggalkan suara terpotong."""
    s = ke.with_suffix('.sementara.wav'); r = subprocess.run(['ffmpeg', '-v', 'error', '-y', *map(str, a), str(s)], capture_output=True, text=True, errors='replace')
    if r.returncode: sys.exit(f"{untuk or 'ffmpeg gagal membuat ' + ke.name}: {r.stderr.strip()[:300]}")
    os.replace(s, ke)

@lru_cache
def rubberband(): return 'rubberband' in subprocess.run(['ffmpeg', '-hide_banner', '-filters'], capture_output=True, text=True).stdout

def baca(p):
    with wave.open(str(p)) as w: return np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(np.float32) / 32768

TEPI = 'silenceremove=start_periods=1:start_threshold=-42dB,areverse'
RAPI = f'highpass=f=80,loudnorm=I=-17:TP=-2:LRA=7,{TEPI},{TEPI}'

def kapital(t): return re.sub(r'(?<=[.?] )[a-z]', lambda m: m[0].upper(), t)      # tanpa huruf besar, Piper tidak berhenti di antara dua kalimat

def rekam(f, ke, di):
    """Rekaman sendiri -> bersih. Hening dan derau ruangan di kedua ujung dicari di suara aslinya; sesudah disamakan kerasnya, derau ikut naik dan sulit dibedakan."""
    kasar = ke.with_suffix('.kasar.wav'); gagal = f'{di}: rekaman {f.name} tidak bisa dibaca; simpan ulang sebagai .wav, .mp3, atau .m4a'; dasar = f'aresample={SR},highpass=f=80'
    ffmpeg('-i', f, '-map', '0:a:0', '-af', dasar, '-ac', 1, ke=kasar, untuk=gagal); x = baca(kasar); kasar.unlink(); k = SR // 50; e = np.sqrt((x[:len(x) // k * k].reshape(-1, k) ** 2).mean(1)); tepi = ''
    if len(e): ada = np.flatnonzero(e >= .1 * np.sort(e)[-min(len(e), 15)]); tepi = f',atrim={max(0, ada[0] - 5) / 50}:{(ada[-1] + 8) / 50},asetpts=PTS-STARTPTS'      # patokan: 15 potongan terkeras = suara orang
    ffmpeg('-i', f, '-map', '0:a:0', '-af', f'{dasar}{tepi},{RAPI}', '-ar', SR, '-ac', 1, ke=ke, untuk=gagal)

def buat(teks, s, ke, ulang=0):
    """Piper lalu geser karakter suara: badan = ukuran tubuh (formant), nada = tinggi suara; satuan semitone. Benih tetap: naskah sama = suara sama."""
    import onnxruntime
    from piper_tts import PiperVoice, SynthesisConfig
    onnxruntime.set_seed(1000 + ulang); piper = PiperVoice.load(str(RUMAH / 'id.onnx')); asli = piper.phonemize
    piper.phonemize = lambda t: [ganti(f) for f in asli(t)]
    def ganti(f): it = iter(re.sub(E_AKHIR, r'\1e', ''.join(f))); return [''.join(next(it) for _ in p) for p in f]      # fonem ganda seperti aɪ tetap satu
    n, b = s.get('nada', 0), s.get('badan', 0); f = 2 ** (b / 12); mentah = ke.with_suffix('.mentah.wav')
    with wave.open(str(mentah), 'wb') as w: piper.synthesize_wav(teks, w, syn_config=SynthesisConfig(length_scale=s.get('tempo', 1) * f, noise_scale=DERAU[0], noise_w_scale=DERAU[1]))
    with wave.open(str(mentah)) as w: sr = w.getframerate()
    rantai = [f'asetrate={round(sr * f)}', f'aresample={SR}']      # tempo ikut melambat di sini, sudah diimbangi length_scale
    if rubberband(): rantai.append(f'rubberband=pitch={2 ** ((n - b) / 12):.5f}:formant=preserved:window=short')
    else: print('  ! ffmpeg tanpa rubberband: tinggi suara hanya mengikuti "badan"')
    ffmpeg('-i', mentah, '-af', ','.join(rantai + [RAPI]), '-ar', SR, '-ac', 1, ke=ke); mentah.unlink()

GEMINI, MODEL = 'https://generativelanguage.googleapis.com/v1beta/', 'gemini-3.8-flash-tts'
def gemini(jalur, isi):
    """Kunci API dibaca dari GEMINI_API_KEY atau berkas gemini.key di folder suara; jangan pernah menaruhnya di folder film atau repo."""
    f = RUMAH / 'gemini.key'; kunci = (os.environ.get('GEMINI_API_KEY') or (f.read_text('utf-8-sig') if f.is_file() else '')).strip()
    if not kunci: sys.exit(f'Kunci Gemini belum ada. Buat di https://aistudio.google.com/apikey lalu simpan sebagai teks di {f}')
    for coba in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(GEMINI + jalur, json.dumps(isi).encode(), {'x-goog-api-key': kunci, 'Content-Type': 'application/json'}), timeout=120) as r: return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 503) and coba < 3: print(f'  Gemini sibuk atau kena batas ({e.code}); coba lagi dalam {15 * (coba + 1)} detik...', flush=True); time.sleep(15 * (coba + 1)); continue
            teks = e.read().decode('utf8', 'replace')
            try: teks = json.loads(teks)['error']['message']
            except (ValueError, KeyError, TypeError): pass
            sys.exit(f"Gemini menolak ({e.code}): {teks[:300]}" + ('\nJatah habis: ulangi nanti. Kalimat yang sudah jadi tersimpan dan tidak diminta ulang.' if e.code == 429 else ''))
        except (urllib.error.URLError, TimeoutError) as e: sys.exit(f"Gemini tidak bisa dihubungi: {getattr(e, 'reason', e)}. Periksa internet, lalu ulangi")

def buat_gemini(teks, suara, gaya, ke):
    bagian = {'type': 'text', 'text': teks} | ({'annotations': [{'type': 'speech_metadata', 'style': gaya}]} if gaya else {})
    r = gemini('interactions', {'model': MODEL, 'input': [{'type': 'user_input', 'content': [bagian]}], 'response_format': {'type': 'audio'}, 'generation_config': {'speech_config': [{'voice': suara}]}})
    data = [c['data'] for q in r.get('steps', []) for c in q.get('content') or [] if c.get('type') == 'audio' and c.get('data')]
    if not data: sys.exit(f'Gemini tidak mengirim suara untuk "{teks}"; ubah kalimatnya sedikit lalu ulangi')
    mentah = ke.with_suffix('.mentah.wav'); mentah.write_bytes(base64.b64decode(data[-1])); ffmpeg('-i', mentah, '-af', f'aresample={SR},{RAPI}', '-ar', SR, '-ac', 1, ke=ke); mentah.unlink()

def tiru(contoh, setuju):
    """Contoh bicara 10-30 detik + rekaman kalimat persetujuan dari orang yang sama -> suara tiruan di Gemini (perlu akun berbayar)."""
    def kirim(f):
        w = RUMAH / 'tiru.wav'; RUMAH.mkdir(parents=True, exist_ok=True); ffmpeg('-i', f, '-map', '0:a:0', '-ar', 24000, '-ac', 1, ke=w, untuk=f'{f} tidak bisa dibaca'); d, n = base64.b64encode(w.read_bytes()).decode(), len(baca(w)) / 24000; w.unlink(); return {'mime_type': 'audio/wav', 'data': d}, n
    (a, lama), (b, _) = kirim(contoh), kirim(setuju)
    if not 10 <= lama <= 30: sys.exit(f'contoh suara {lama:.1f} detik; harus 10 sampai 30 detik')
    r = gemini('voices', {'store': True, 'voice': {'model': MODEL, 'type': 'replicated', 'replicated': {'source_audio': a, 'consent_audio': b}}}); v = r.get('replicated_voice') or r.get('voice') or r
    if not v.get('id'): sys.exit('Gemini tidak mengirim id suara; ulangi')
    print(f"Suara jadi. Tulis di naskah.json: \"suara\": {{ \"gemini\": \"{v['id']}\" }}")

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
    lanjut = [i for i in range(5, n) if bunyi[i] and not bunyi[i - 5:i].any()]; dari, ke = [0], [0]      # suara mulai lagi sesudah jeda
    for i in range(1, len(kata)):                              # kalimat baru dimulai tepat saat suaranya mulai lagi, supaya caption punchline tidak bocor
        if not re.search(r'[.!?]\W*$', kata[i - 1]): continue
        habis = batas[max(j for j, h in enumerate(huruf) if h[0] == i - 1)]; kira = int(np.argmax(kum >= habis)); dekat = min((v for v in lanjut if kum[v - 1] > dari[-1]), key=lambda v: abs(v - kira), default=None)
        if dekat and abs(dekat - kira) < .7 * FPS: dari.append(kum[dekat - 1]); ke.append(habis)
    kum = np.interp(kum, dari + [1], ke + [1])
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
    except FileNotFoundError: sys.exit(f'naskah.json tidak ada di {SINI}')
    except UnicodeDecodeError: sys.exit('naskah.json bukan UTF-8; simpan ulang dari editor dengan encoding UTF-8')
    except json.JSONDecodeError as e: sys.exit(f'naskah.json rusak di baris {e.lineno}, kolom {e.colno}: biasanya koma kurang/lebih atau tanda kutip belum ditutup')
    salah = validasi(N)
    if salah: sys.exit('NASKAH BERMASALAH:\n- ' + '\n- '.join(salah))
    out = SINI / 'out' / 'suara'; out.mkdir(parents=True, exist_ok=True); t, jadwal = 0.0, []
    for i, a in enumerate(N['adegan'], 1):
        b, jalan = {'mulai': t}, (a.get('gerak') or {}).get('lama', 0)
        if 'teks' in a:
            s = N['pemain'][a['siapa']].get('suara', {}); kata = pecah(a['teks']); ucap = kapital(' '.join(ucapkan(w) for w in pecah(a.get('ucap', a['teks']))))
            if a.get('rekaman'): p = out / f'rekaman_{i}.wav'; rekam(SINI / a['rekaman'], p, f'adegan {i}')
            elif s.get('gemini'):
                asli, gaya = ' '.join(a.get('ucap', a['teks']).split()), a.get('gaya', s.get('gaya', '')); p = out / (hashlib.sha1(json.dumps([MODEL, asli, s['gemini'], gaya, a.get('ulang', 0), SR, RAPI]).encode()).hexdigest()[:12] + '.wav')
                if not p.exists(): buat_gemini(asli, s['gemini'], gaya, p)
            else:
                p = out / (hashlib.sha1(json.dumps([ucap, s, a.get('ulang', 0), SR, DERAU, RAPI, E_AKHIR, rubberband()], sort_keys=True).encode()).hexdigest()[:12] + '.wav')
                if not p.exists(): buat(ucap, s, p, a.get('ulang', 0))
            x = baca(p); hasil = selaraskan(kata, x) if len(x) else None
            if not hasil: sys.exit(f"adegan {i}: {'rekaman ' + a['rekaman'] if a.get('rekaman') else 'suara'} kosong atau terlalu pelan; " + ('rekam ulang lebih dekat ke mikrofon' if a.get('rekaman') else 'ubah "teks" atau isi "ucap"'))
            mulut, waktu = hasil; awal = t + a.get('jeda', .12) + jalan; d = len(x) / SR; cap, k = [], 0
            for f in frasa(kata): cap.append({'t': awal + waktu[k], 'teks': bersih(' '.join(f))}); k += len(f)
            for c, nx in zip(cap, cap[1:] + [{'t': awal + d + .08}]): c['akhir'] = nx['t']
            cap = rapatkan(cap); cap[-1]['akhir'] = max(cap[-1]['akhir'], cap[-1]['t'] + .7)      # "hah?" cuma 0,2 detik; captionnya tetap harus sempat dibaca
            b |= {'wav': p.name, 'ucap': awal, 'lama': d, 'mulut': mulut, 'caption': cap}; t = max(awal + d + a.get('sesudah', .18), cap[-1]['akhir'])
        else: t += a['diam'] + jalan
        t = round(t * FPS) / FPS; b['akhir'] = t; jadwal.append(b); print(f"{i:2d} {b['mulai']:6.2f}-{t:6.2f}  {a['siapa']:8s} {a.get('teks', '(diam)')}")
    (SINI / 'out' / 'jadwal.json').write_text(json.dumps({'dur': t, 'adegan': jadwal}, indent=1), 'utf8'); print(f'durasi {t:.2f} detik')

def uji():
    for a, b in {'Rp50.000?': 'lima puluh ribu rupiah?', '1.250.000': 'satu juta dua ratus lima puluh ribu', '3,5': 'tiga koma lima', '50%': 'lima puluh persen', '07.30': 'tujuh tiga puluh', '3x': 'tiga kali', '1/2': 'satu per dua', '5rb,': 'lima ribu,',
                 'wifi-nya': 'waifai nya', '😂🔥': '', '...': '', '2026': 'dua ribu dua puluh enam', '113': 'seratus tiga belas', '0812345': 'nol delapan satu dua tiga empat lima'}.items(): assert ucapkan(a) == b, (a, ucapkan(a), b)
    for a, b in {'Rp2,5 juta': 'dua koma lima juta rupiah', 'rp50.000/kg': 'lima puluh ribu rupiah per kilo', 'Rp5.000-10.000': 'lima ribu sampai sepuluh ribu rupiah', '2-3 hari': 'dua sampai tiga hari', 'skor 3-1': 'skor tiga satu', 'jam 07.00': 'jam tujuh', '07.05,': 'tujuh lewat lima,', '17/8/2026': 'tujuh belas agustus dua ribu dua puluh enam',
                 '0812-3456 ya': 'nol delapan satu dua, tiga empat lima enam ya', '0812-345-678': 'nol delapan satu dua, tiga empat lima, enam tujuh delapan', '1,05': 'satu koma nol lima', '1.5 kg': 'satu koma lima kilo', '1.000.000.000.000': 'satu triliun', '90-an': 'sembilan puluhan', 'ke-2': 'ke dua', '5 x 3 = 15': 'lima kali tiga sama dengan lima belas', '30°C': 'tiga puluh derajat', '$5': 'lima dolar', '50 %': 'lima puluh persen',
                 '"apa?" kata': 'apa? kata', 'masa!?': 'masa?', 'apa?😂': 'apa?', 'halo—iya': 'halo, iya', 'dan/atau': 'dan atau', 'RT 05/RW 03': 'er te nol lima er we nol tiga', 'dll.': 'dan lain lain.', 'hmmm': 'hem', '𝗵𝗮𝗹𝗼': 'halo'}.items(): u = ' '.join(map(ucapkan, pecah(a))); assert u == b, (a, u, b)
    assert re.sub(E_AKHIR, r'\1e', 'kə pˈasar sˈatə, bˈolɛh') == 'kə pˈasar sˈate, bˈolɛh'
    F = lambda t: [bersih(' '.join(f)) for f in frasa(pecah(t))]
    assert F('bu, password wifi-nya apa?') == ['bu password wifi-nya apa?']; assert F('iya. beli kopi dulu.') == ['iya beli kopi dulu']; assert F('... iya bu 😂 !') == ['iya bu']
    assert F('bu, harganya Rp50.000?') == ['bu harganya rp50.000?']; assert F('A. B. C.') == ['a b c']; assert F('dan/atau google.com pagi...siang, bu') == ['dan atau google com pagi', 'siang bu']; assert F('Rp 50.000/kg ya') == ['rp 50.000 per kg ya']; assert F('beratnya 3,5 kilo, diskon 50%!') == ['beratnya 3,5 kilo diskon 50%']
    p = F('kalau begitu saya pulang dulu saja ya bu besok saya ke sini lagi'); assert len(p) > 1 and min(map(len, p)) > 12, p
    assert not any(a.endswith('dua') for a in F('mbak saya mau pinjam uang dua puluh ribu lagi boleh'))
    c = rapatkan([{'t': 0, 'akhir': .3, 'teks': 'eh'}, {'t': .3, 'akhir': 1.5, 'teks': 'apa itu?'}, {'t': 1.5, 'akhir': 3, 'teks': 'siapa?'}]); assert [(q['t'], q['akhir'], q['teks']) for q in c] == [(0, 1.5, 'eh apa itu?'), (1.5, 3, 'siapa?')], c
    x = np.concatenate([np.ones(SR), np.zeros(SR), np.ones(SR)]).astype(np.float32); m, k = selaraskan(['mama', 'papa'], x); assert m[15] == 'M' and 'A' in m[:10] and k[1] >= .9, (m, k)
    x = np.concatenate([np.ones(SR), np.zeros(SR // 2), np.ones(SR * 2)]).astype(np.float32); m, k = selaraskan(['mama.', 'papa', 'mama'], x); assert k[1] == 1.5 and 2 < k[2] < 3, k      # kalimat kedua menunggu suaranya
    assert kapital('uang dodo. dia baru? iya.') == 'uang dodo. Dia baru? Iya.'; assert F('aduh pintunya tidak bisa dibuka dari luar')[0] == 'aduh pintunya'
    assert selaraskan(['halo'], np.zeros(SR, np.float32)) is None
    dasar = lambda **a: {'latar': 'warung', 'pemain': {'a': {'x': 300}}, 'adegan': [{'siapa': 'a', 'teks': 'halo', **a}]}
    assert not validasi(dasar())
    for buruk in ({'ekspreshi': 'marah'}, {'kamera': 'jauh'}, {'sfx': 'boing'}, {'diam': '2'}, {'gerak': {'x': 5}}, {'gerak': {'x': 5, 'lama': 1}, 'kamera': 'dekat'}, {'siapa': 'z'}, {'fokus': 'z'}, {'lirik': 'kiri'}, {'teks': '😂'}, {'teks': 5}, {'rekaman': 'x.wav'}, {'lain': {'a': {'gerak': 1}}}, {'jeda': -1}, {'diam': 1}, {'ucap': '...'}, {'siapa': ['a']}, {'ulang': -1}): assert validasi(dasar(**buruk)), buruk
    n = dasar(); n['pemain']['a'] |= {'rupa': {'rambut': 'gondrong', 'baju': 'merah'}, 'suara': {'nadaa': 3}}; assert len(validasi(n)) == 3, validasi(n)
    n = dasar(gaya='marah'); assert validasi(n); n['pemain']['a']['suara'] = {'gemini': 'Puck', 'gaya': 'datar'}; assert not validasi(n), validasi(n); n['pemain']['a']['suara']['nada'] = 2; assert validasi(n)
    print('uji lolos')

if __name__ == '__main__':
    if '--uji' in sys.argv: uji()
    elif '--tiru' in sys.argv: tiru(*sys.argv[2:4]) if len(sys.argv) == 4 else sys.exit('pakai: python suara.py --tiru contoh.wav persetujuan.wav')
    else: main()
