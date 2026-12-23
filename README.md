<div align="center">

<img src="docs/readme/cover.jpg" width="100%" alt="Tiga style dongeng-lucu berjajar: wayang bayangan, stickman, dan parodi explainer berita">

# dongeng-lucu

**8 style video bercerita yang lucu untuk agen koding Anda. Pilih style, bawa ceritanya, dan agen membuat filmnya, sepenuhnya lewat kode.**

<img alt="Claude Code skill" src="https://img.shields.io/badge/Claude%20Code-skill-d97757"> <img alt="8 style" src="https://img.shields.io/badge/style-8-f4b400"> <img alt="Bahasa Indonesia" src="https://img.shields.io/badge/bahasa-Indonesia-red"> <img alt="Format 1080x1920" src="https://img.shields.io/badge/format-1080%C3%971920-blue">

<sub>Dibangun di atas [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) (mesin render, suara, dan panduan sutradara) · repo: [github.com/denzonn/dongeng-lucu](https://github.com/denzonn/dongeng-lucu)</sub>

</div>

> [!IMPORTANT]
> **Skill ini butuh plugin lemo-opuscar.** Repo ini hanya menambah style cerita lucu dan aturan ceritanya; mesin render, TTS, dan alur kerja sutradara dipinjam dari lemo-opuscar. Lemo-opuscar dibuat untuk Claude, dan disarankan memakai effort **high** (di Claude Code ketik `/effort high`).

## 🆕 Baru

- **2026-12-23** · **2 style baru**: `explainer-berita-flat` (parodi explainer berita vektor datar) dan `stickman-viral` (stickman garis tebal untuk video pendek). Aturan anti-bug juga ditambahkan ke skill: setiap film diperiksa frame demi frame sebelum diserahkan. [Lihat style ↓](#galeri-style)
- **2026-12-22** · **Rilis pertama**: 6 style cerita rakyat dan episode lucu. Satu film uji "Si Kancil dan Buaya" sudah dirender.

## Cara kerja

1. **Pilih style.** Lihat [galeri di bawah](#galeri-style): dari wayang bayangan sampai stickman, tiap style punya cara bergerak, bersuara, dan melucu sendiri.
2. **Siapkan cerita.** Cukup satu kalimat. Agen menanyakan hal yang perlu **sekali saja** (durasi, vertikal atau 16:9), lalu menulis cerita tiga babak dengan punchline.
3. **Minta agen.** [Pasang skill](#pasang) sekali, lalu ketik:

```text
Buat video cerita Malin Kundang pakai style wayang-bayangan-lucu.
```

Tambahkan panjang, narator, atau materi sendiri kalau mau:

> Buat video 40 detik pakai style **stickman-viral**: stickman melawan nyamuk jam 2 malam.

> Buat video 30 detik parodi explainer berita tentang kenapa kucing selalu menjatuhkan gelas (style **explainer-berita-flat**).

### Pasang

**Syarat:** plugin lemo-opuscar, Node 20+, ffmpeg 7+, Python 3.11+ (atau [uv](https://docs.astral.sh/uv/)). Agen memasang sisanya.

```sh
# 1. plugin lemo-opuscar (sekali saja)
claude plugin marketplace add lemomo-ai/lemo-opuscar
claude plugin install lemo-opuscar@lemolab

# 2. repo ini
git clone https://github.com/denzonn/dongeng-lucu.git
cd dongeng-lucu
python install.py
```

Lalu **restart Claude Code**. `python install.py` menyalin style ke `~/lemo-my-styles/` (ditambah satu baris per style di `~/lemo-my-styles/README.md`, supaya lemo-opuscar menganggapnya style milik Anda) dan skill ke `~/.claude/skills/dongeng-lucu/`. Folder yang sudah ada **dilewati**, jadi suntingan Anda aman.

### Perbarui atau hapus

```sh
git pull
python install.py --force   # menimpa style dan skill dengan versi terbaru
```

Hati-hati: `--force` menimpa suntingan Anda di folder yang sama. Untuk menghapus, hapus `~/.claude/skills/dongeng-lucu/` dan folder style yang Anda tidak mau di `~/lemo-my-styles/`.

### Apa yang terjadi berikutnya

Agen membaca tiga panduan lalu bekerja seperti studio kecil:

| File | Isinya untuk agen |
|---|---|
| [`skills/dongeng-lucu/SKILL.md`](skills/dongeng-lucu/SKILL.md) | alur: tanya sekali, tulis cerita 3 babak, serahkan ke lemo-opuscar, lalu **cek bug** |
| `styles/<style>/STYLE.md` | tampilan dan suara style itu, ritme lelucon, suara narator; ceritanya milik Anda |
| `styles/<style>/CHANGES.md` | keputusan desain dan asumsi, termasuk batas bukti yang dipakai |

Setiap film dibuat agen yang menulis kode: halaman canvas dirender frame demi frame, suara disintesis, narasi lewat subtitle atau TTS. Tanpa generator video, tanpa stok footage.

### Cek bug otomatis

Sebelum menyerahkan film, agen **melihat sendiri** hasilnya: contact sheet, frame tiap 0,25 detik di setiap pergantian adegan, lalu `ffprobe`, loudness (sekitar −14 LUFS), `blackdetect`, dan `freezedetect`. Daftar cek lengkapnya ada di [`SKILL.md`](skills/dongeng-lucu/SKILL.md): huruf judul, caption yang terbelah antar-adegan, balon ucapan yang menutup wajah, kerumunan dan tepi layar, properti gag yang tertinggal, karakter melayang, dan sinkron suara dengan gambar.

## Galeri style

| Style | Cocok untuk | Contoh |
|---|---|---|
| **`wayang-bayangan-lucu`**<br>Siluet kulit di layar kelir, dalang yang nyeletuk, gamelan | fabel (Kancil, Si Kabayan), humor punakawan | <img src="docs/readme/still-wayang.jpg" width="150" alt="Si Kancil dan Buaya"> |
| **`kertas-gunting-nusantara`**<br>Boneka kertas berpin, stop-motion, kepala yang copot | kisah desa, humor slapstick | belum ada demo di repo |
| **`buku-cerita-krayon`**<br>Gambar krayon, halaman dibalik, narator hangat | dongeng anak, cerita pengantar tidur | belum ada demo di repo |
| **`komik-panel-bergerak`**<br>Panel komik, balon kata, "DUAAR!" dan getar | adu cepat, kejutan, aksi lucu | belum ada demo di repo |
| **`stick-figure-doodle`**<br>Orang-lidi di kertas, deadpan, punchline di akhir | gag singkat, kisah absurd | belum ada demo di repo |
| **`batik-relief-candi`**<br>Motif batik dan relief yang bergerak, humor kering | legenda asal-usul | belum ada demo di repo |
| **`explainer-berita-flat`**<br>Parodi explainer berita vektor datar, layar terbagi "ekspektasi vs kenyataan" | penjelasan absurd, topik fiksi atau sehari-hari | <img src="docs/readme/still-berita.jpg" width="150" alt="Parodi: Kenapa kucing selalu mendarat?"> |
| **`stickman-viral`**<br>Stickman garis tebal di latar warna solid, kata besar, zoom cepat | video pendek Reels/TikTok, adu stickman lawan benda | <img src="docs/readme/still-stickman.jpg" width="150" alt="Stickman melawan nyamuk"> |
| `acodaily` | gaya akun @acodailyrill | **segera**, menunggu referensi |

Beberapa catatan jujur:

- `explainer-berita-flat` hanya untuk **topik fiksi atau parodi**, selalu dengan chip "PARODI · FIKSI". Institusi, tempat, atau kasus nyata dilarang, termasuk kasus yang menginspirasi gayanya.
- `explainer-berita-flat` disimpulkan dari **satu thumbnail** video referensi, dan `stickman-viral` adalah tafsiran kami tanpa referensi. Batasnya tertulis di `CHANGES.md` masing-masing.
- Semua style menjaga nada tetap aman untuk anak dan publik: kekerasan hanya slapstick ringan, tanpa darah, dan agama atau kelompok tidak jadi bahan olok-olok.

## Buat style sendiri

Style adalah satu folder berisi `STYLE.md`, `style.json`, dan `CHANGES.md`. Salin salah satu folder di [`styles/`](styles/), ubah, lalu jalankan:

```sh
python check.py          # harus OK <jumlah> styles
python install.py        # menyalin style baru ke ~/lemo-my-styles/
```

`check.py` memeriksa 11 bagian tetap library, dua bagian komedi (ritme lelucon dan suara narator), serta `style.json`. Panduan formatnya ada di [`docs/format-notes.md`](docs/format-notes.md).

## Isi repo

```text
dongeng-lucu/
├── skills/dongeng-lucu/SKILL.md   # alur kerja agen
├── styles/<slug>/                 # STYLE.md, style.json, CHANGES.md per style
├── install.py                     # salin style dan skill ke folder Claude
├── check.py                       # validasi style dan plugin
└── docs/                          # rancangan, catatan format, gambar README
```

## Kredit

Mesin render, tool, dan panduan sutradara berasal dari [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) oleh Lemomo ([@lemomo_ai](https://x.com/lemomo_ai)); lihat repo itu untuk lisensinya. Style di sini ditulis ulang dari halaman kosong dengan teknik dari style dasar tiap folder (tercantum di `style.json`).
