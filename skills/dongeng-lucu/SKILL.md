---
name: dongeng-lucu
description: Buat video cerita rakyat, dongeng, atau animasi lucu berseri (episode lucu) dalam bahasa Indonesia, dibuat dengan code memakai style khusus di atas lemo-opuscar. Pakai saat pengguna minta "video cerita Kancil", "animasi lucu", "video dongeng", "episode lucu", atau video bercerita dengan gaya wayang, kertas gunting, krayon, komik, doodle.
---

# dongeng-lucu

Style video bercerita yang lucu. Mesin render dan alur kerja dipinjam dari skill `lemo-opuscar`; plugin ini hanya menambah style dan aturan cerita.

## 1. Persiapan (sekali saja)

1. Pastikan skill `lemo-opuscar` terpasang. Kalau belum, beri tahu pengguna:
   `claude plugin marketplace add lemomo-ai/lemo-opuscar` lalu `claude plugin install lemo-opuscar@lemolab`.
2. Jalankan `setup.sh` milik lemo-opuscar (ikuti skill-nya). Laporkan yang kurang: Node 20+, ffmpeg 7+, Python 3.11+.
3. Minta pengguna menjalankan sekali `python install.py` dari folder repo dongeng-lucu, lalu restart Claude Code. Ini menyalin `styles/` ke `~/lemo-my-styles/` (plus baris di `~/lemo-my-styles/README.md`, sehingga lemo-opuscar menganggapnya style milik pengguna) dan skill ini ke `~/.claude/skills/dongeng-lucu/`.

## 2. Alur

1. Tanya SEKALI saja (satu putaran): cerita apa, style yang mana (lihat `~/lemo-my-styles/README.md`), durasi, dan format: vertikal 1080x1920 (default) atau 16:9.
2. Tulis cerita 3 babak: pembuka (kenalkan tokoh dan masalah), tengah (masalah makin runyam, setup lelucon), penutup dengan punchline. Ikuti bagian "Ritme lelucon" dan "Suara narator" di STYLE.md yang dipilih.
3. Serahkan ke alur lemo-opuscar dengan kalimat seperti: "Make a film in my <style> style about <cerita>", lengkap dengan cerita 3 babak, durasi, dan ukuran. Lanjutkan sesuai `AGENTS.md` lemo-opuscar (treatment, look, produce, self-check).

## 3. Nada sensitif

Cerita rakyat sering memuat agama, kekerasan, atau hukuman. Jaga tetap aman untuk anak dan publik: lucu tanpa merendahkan agama, suku, atau kelompok; kekerasan jadi slapstick ringan tanpa darah; hukuman diganti konsekuensi yang mendidik atau jenaka.
