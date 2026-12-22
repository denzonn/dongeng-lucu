# dongeng-lucu

Skill Claude untuk membuat video cerita lucu (cerita rakyat, serial episodik) dengan kode, di atas plugin lemo-opuscar. Berisi style animasi buatan sendiri.

## Style

- `wayang-bayangan-lucu`: bayangan wayang di layar kelir, dalang yang usil.
- `kertas-gunting-nusantara`: boneka kertas gunting berlapis, gerak patah-patah.
- `buku-cerita-krayon`: buku cerita krayon dibacakan, halaman dibalik.
- `komik-panel-bergerak`: panel komik yang muncul di ketukan, efek suara tulisan.
- `stick-figure-doodle`: tokoh stik coretan tangan, gag cepat.
- `batik-relief-candi`: relief candi dan batik, humor kering dan khidmat.
- `explainer-berita-flat`: parodi explainer berita flat, split screen kenyataan vs bayangan.
- `stickman-viral`: stickman garis tebal di latar warna solid, kata besar, zoom cepat, impact frame.
- `acodaily`: segera (menunggu referensi).

## Pasang

Butuh plugin lemo-opuscar, Node 20+, ffmpeg 7+, Python 3.11+:

    claude plugin marketplace add lemomo-ai/lemo-opuscar
    claude plugin install lemo-opuscar@lemolab
    python install.py

Lalu restart Claude Code. Folder yang sudah ada dilewati; `python install.py --force` menimpanya. `python install.py` menyalin style ke `~/lemo-my-styles` dan skill ke `~/.claude/skills/dongeng-lucu`.

## Contoh
> buat video cerita Malin Kundang pakai style wayang-bayangan-lucu

Cek isi repo: `python check.py` (harus `OK 8 styles`).
