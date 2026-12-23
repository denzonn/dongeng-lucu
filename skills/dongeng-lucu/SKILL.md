---
name: dongeng-lucu
description: Buat video cerita rakyat, dongeng, atau animasi lucu berseri (episode lucu) dalam bahasa Indonesia, dibuat dengan code memakai style khusus di atas lemo-opuscar. Pakai saat pengguna minta "video cerita Kancil", "animasi lucu", "video dongeng", "episode lucu", video bercerita dengan gaya wayang, kertas gunting, krayon, komik, doodle, atau "explainer", "berita parodi", "stickman", "video viral", "video pendek lucu".
---

# dongeng-lucu

Style video bercerita yang lucu. Mesin render dan alur kerja dipinjam dari skill `lemo-opuscar`; plugin ini hanya menambah style dan aturan cerita.

## 1. Persiapan (sekali saja)

1. Pastikan skill `lemo-opuscar` terpasang. Kalau belum, beri tahu pengguna:
   `claude plugin marketplace add lemomo-ai/lemo-opuscar` lalu `claude plugin install lemo-opuscar@lemolab`.
2. Jalankan `setup.sh` milik lemo-opuscar (ikuti skill-nya). Laporkan yang kurang: Node 20+, ffmpeg 7+, Python 3.11+.
3. Minta pengguna menjalankan sekali `python install.py` dari folder repo dongeng-lucu, lalu restart Claude Code. Ini menyalin `styles/` ke `~/lemo-my-styles/` (plus baris di `~/lemo-my-styles/README.md`, sehingga lemo-opuscar menganggapnya style milik pengguna) dan skill ini ke `~/.claude/skills/dongeng-lucu/`. Folder yang sudah ada dilewati (suntingan pengguna aman); pakai `python install.py --force` untuk menimpa.
4. Kalau repo ini juga dimuat sebagai plugin, skill bisa muncul dua kali; satu sudah cukup.

## 2. Alur

1. Tanya SEKALI saja (satu putaran): cerita apa, style yang mana (lihat `~/lemo-my-styles/README.md`), durasi, dan format: vertikal 1080x1920 (default) atau 16:9.
2. Tulis cerita 3 babak: pembuka (kenalkan tokoh dan masalah), tengah (masalah makin runyam, setup lelucon), penutup dengan punchline. Ikuti bagian "Ritme lelucon" dan "Suara narator" di STYLE.md yang dipilih.
3. Serahkan ke alur lemo-opuscar dengan kalimat seperti: "Make a film in my <style> style about <cerita>", lengkap dengan cerita 3 babak dan SEMUA jawaban yang sudah diberikan (bahasa, durasi, ukuran, cerita), supaya lemo-opuscar tidak bertanya putaran kedua. Lanjutkan sesuai `AGENTS.md` lemo-opuscar (treatment, look, produce, self-check).
4. Di Windows, python venv ada di `.venv/Scripts/python`, bukan `.venv/bin/python`; sesuaikan `build.sh` sebelum menjalankannya.

## 3. Cek bug sebelum menyerahkan film

Jangan bilang selesai sebelum film dilihat sendiri: buat contact sheet `ffmpeg -i film.mp4 -vf "fps=1/2,scale=360:-1,tile=4x6" -frames:v 1 sheet.jpg`, lalu ambil frame tiap 0,25 detik di setiap pergantian adegan dan di setiap judul. Cari bug yang paling sering muncul:

1. **Judul dan kata besar**: huruf muncul kiri ke kanan, selesai ≥ 1 detik sebelum pindah adegan. Tidak ada kata setengah jadi atau huruf acak saat cut.
2. **Caption/subtitle**: satu kalimat tidak terbelah di dua adegan, berganti tepat di cut, tidak menutup wajah, tangan, atau karakter.
3. **Balon ucapan dan label nama**: punya zona sendiri, tidak menutup wajah atau tangan, tidak tertimpa efek (hati, bintang).
4. **Kerumunan dan tepi layar**: karakter tidak terpotong tepi layar (kecuali saat masuk atau keluar), wajah tidak tertutup karakter lain, paling banyak 4 karakter bertumpuk dalam satu frame.
5. **Properti gag** (perban, topi lepas, topeng) kembali normal atau jadi callback yang disengaja; tidak terbawa ke kartu karakter atau penutup tanpa alasan.
6. **Karakter melayang**: setiap karakter berdiri di tanah atau punya bayangan.
7. **Suara dan gambar**: punchline dan efek suara jatuh di frame yang sama (selisih ≤ 2 frame).
8. **ffprobe**: ukuran sesuai permintaan, durasi dalam ±10 % dari permintaan, sekitar −14 LUFS; `blackdetect` dan `freezedetect` tidak menemukan apa-apa yang tidak disengaja.

Kalau ada yang ketemu, perbaiki lalu render ulang; laporkan ke pengguna apa yang diperbaiki.

## 4. Nada sensitif

Cerita rakyat sering memuat agama, kekerasan, atau hukuman. Jaga tetap aman untuk anak dan publik: lucu tanpa merendahkan agama, suku, atau kelompok; kekerasan jadi slapstick ringan tanpa darah; hukuman diganti konsekuensi yang mendidik atau jenaka.
