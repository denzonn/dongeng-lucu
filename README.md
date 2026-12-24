<div align="center">

<img src="docs/readme/cover.jpg" width="100%" alt="Empat adegan film contoh: Jono minta password wifi di warung, memegang kopi, menatap kosong, lalu Pak RT datang">

# dongeng-lucu

**Video sitkom kartun berbahasa Indonesia untuk Reels, TikTok, dan Shorts. Beri idenya, agen koding Anda menulis naskah dan membuat filmnya, sepenuhnya lewat kode.**

<img alt="Claude Code skill" src="https://img.shields.io/badge/Claude%20Code-skill-d97757"> <img alt="Bahasa Indonesia" src="https://img.shields.io/badge/bahasa-Indonesia-red"> <img alt="Format 1080x1920" src="https://img.shields.io/badge/format-1080%C3%971920-blue"> <img alt="30 fps" src="https://img.shields.io/badge/fps-30-f4b400">

<sub>Mesin render dari [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar)</sub>

</div>

## Isinya

Satu style, `sitkom-kartun-dialog`: karakter kepala besar berwajah datar, mulut bergerak mengikuti suara, kamera berganti antara lebar dan close-up, caption huruf kecil, dan tatapan kosong di punchline.

- **Karakter siap pakai**: 8 gaya rambut dan penutup kepala, kumis, jenggot, kacamata, baju, 8 ekspresi, 9 pose, 4 benda.
- **Suara**: 12 suara tokoh siap pilih, tiruan dari sampel suara Anda, atau rekaman sendiri. Tanpa kunci API.
- **Dua latar**: warung dan teras rumah.
- **Pemeriksa bug**: build berhenti kalau ada caption kepanjangan, karakter terpotong atau bertumpuk, layar hitam, gambar beku, atau suara hilang.

## Pasang

**Syarat:** Node 20+, ffmpeg 7+, Python 3.11+.

```sh
# 1. mesin render (sekali saja)
claude plugin marketplace add lemomo-ai/lemo-opuscar
claude plugin install lemo-opuscar@lemolab

# 2. skill ini
git clone https://github.com/denzonn/dongeng-lucu.git
cd dongeng-lucu
python install.py
```

Lalu **restart Claude Code**. Agen menyiapkan sisanya saat film pertama dibuat, termasuk mengunduh suara (±63 MB; suara tokoh ±14 GB, sebaiknya dengan kartu grafis NVIDIA).

## Pakai

Cukup bilang ke agen:

> Buat video lucu tentang orang yang mau pinjam motor tapi bensinnya selalu habis.

> Buat video lucu 30 detik: anak kos ditagih uang kos. Nama channel saya "kos daily".

Mau menulis sendiri? Salin [`demo/`](styles/sitkom-kartun-dialog/demo/), ubah `naskah.json`, lalu `sh build.sh` (di Windows lewat Git Bash). Satu adegan terlihat begini:

```json
{ "siapa": "tini", "teks": "beli kopi dulu.", "kamera": "dekat", "ekspresi": "sebal" }
```

Semua pilihan ada di [`demo/README.md`](styles/sitkom-kartun-dialog/demo/README.md).

> [!IMPORTANT]
> Suara tokoh boleh dipakai untuk video komersial. Suara dasar (Piper) berlisensi **non-komersial** (CC BY-NC-SA 4.0). Untuk video bermonetisasi atau endorse, pakai suara tokoh atau rekaman sendiri (`"rekaman": "rekaman/nama.wav"`). Mulut dan caption selalu mengikuti suaranya.

## Perbarui atau hapus

```sh
git pull
python install.py --force   # menimpa versi lama, termasuk suntingan Anda
```

Di Mac atau Linux, pakai `python3` kalau `python` tidak ada.

Untuk menghapus, hapus `~/.claude/skills/dongeng-lucu/`, `~/lemo-my-styles/sitkom-kartun-dialog/`, dan `~/.sitkom-suara/`, lalu hapus barisnya di `~/lemo-my-styles/README.md`.

Delapan style versi lama sudah tidak ada. Kalau pernah memasangnya, hapus sendiri folder dan barisnya di `~/lemo-my-styles/` (`wayang-bayangan-lucu`, `kertas-gunting-nusantara`, `buku-cerita-krayon`, `komik-panel-bergerak`, `stick-figure-doodle`, `batik-relief-candi`, `explainer-berita-flat`, `stickman-viral`). Salinannya masih ada di riwayat git sebelum 24 Desember 2026.

## Isi repo

```text
dongeng-lucu/
├── skills/dongeng-lucu/SKILL.md         # alur kerja agen
├── styles/sitkom-kartun-dialog/
│   ├── STYLE.md                         # rasa dan aturan style
│   └── demo/                            # mesin + naskah contoh
├── install.py                           # pasang ke folder Claude
└── check.py                             # validasi isi repo
```

## Kredit

Render dan alat suara: [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) oleh Lemomo. Huruf: Shantell Sans (OFL). Suara: VoxCPM2 dan Piper. Rinciannya di [`CREDITS.md`](styles/sitkom-kartun-dialog/demo/CREDITS.md). Gayanya terinspirasi genre kartun dialog pendek di media sosial; tokoh, cerita, dan gambarnya orisinal.
