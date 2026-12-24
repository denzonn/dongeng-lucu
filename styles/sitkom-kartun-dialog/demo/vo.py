"""Suara tokoh dengan VoxCPM2 (offline, Apache-2.0): meniru satu contoh suara. Dipanggil suara.py: python vo.py tugas.json
tugas.json: [{"teks", "contoh": wav, "gaya", "ulang", "ke": wav}]"""
import json, os, sys, warnings
from pathlib import Path
import numpy as np, soundfile as sf, torch

warnings.filterwarnings('ignore')
from voxcpm import VoxCPM

tugas = json.loads(Path(sys.argv[1]).read_text('utf8')); model = VoxCPM.from_pretrained(str(Path(os.environ['SITKOM_SUARA']) / 'vox' / 'model'), load_denoiser=False, optimize=False)
# Kalimat pendek sering dapat bunyi tambahan bila modelnya hanya diberi contoh tanpa teks. Jadi tiap suara membaca KALIMAT dulu,
# dengan "gaya"-nya; hasilnya, yang teksnya sudah pasti, menjadi contoh untuk semua kalimat suara itu.
KALIMAT = 'Halo, kenalkan, nama saya panjang sekali kalau disebut semua. Hari ini saya mau cerita sedikit, tapi jangan ketawa dulu, ya.'
def ucap(teks, ke, benih, **k):
    torch.manual_seed(benih); np.random.seed(benih)      # benih tetap: naskah sama = suara sama
    w = model.generate(text=teks, cfg_value=2.0, inference_timesteps=10, **k); s = ke + '.sementara'; sf.write(s, w, model.tts_model.sample_rate, format='WAV', subtype='PCM_16'); os.replace(s, ke)

jembatan = {}
for i, a in enumerate(tugas, 1):
    c, g = a['contoh'], a['gaya']
    if (c, g) not in jembatan: jembatan[c, g] = b = f'{c}.{len(jembatan)}.jembatan.wav'; ucap((f'({g})' if g else '') + KALIMAT, b, 1000, reference_wav_path=c)
    ucap(a['teks'], a['ke'], 1000 + a['ulang'], reference_wav_path=c, prompt_wav_path=jembatan[c, g], prompt_text=KALIMAT); print(f"SUARA {i}/{len(tugas)}: {a['teks']}", flush=True)
