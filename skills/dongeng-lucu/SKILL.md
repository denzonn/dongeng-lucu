---
name: dongeng-lucu
description: Buat video cerita lucu berbahasa Indonesia bergaya sitkom kartun dialog (karakter kepala besar, wajah datar, caption huruf kecil, punchline di akhir) untuk Reels, TikTok, dan Shorts, seluruhnya dengan kode. Pakai saat pengguna minta "video lucu", "animasi lucu", "video kartun", "episode lucu", "cerita lucu", "sitkom", "video dialog", atau "video pendek lucu".
---

# dongeng-lucu

Satu style: `sitkom-kartun-dialog`. Mesinnya sudah jadi; tugas Anda menulis **naskah** yang lucu dan memastikan hasilnya bersih. Jangan menulis mesin animasi baru.

## 1. Persiapan (sekali saja)

1. Mesin render berasal dari `lemo-opuscar`, di `~/lemo-opuscar`. Kalau belum ada, minta pengguna memasang plugin-nya (`claude plugin marketplace add lemomo-ai/lemo-opuscar`, lalu `claude plugin install lemo-opuscar@lemolab`) lalu jalankan `sh "$(find ~/.claude/plugins -path '*lemo-opuscar/scripts/setup.sh' | head -1)" deps`. Kalau letaknya bukan di `~/lemo-opuscar`, awali perintah build dengan `LIB=/lokasinya`. Kebutuhan: Node 20+, ffmpeg 7+, Python 3.11+.
2. Cari folder style: `~/lemo-my-styles/sitkom-kartun-dialog/`, atau `styles/sitkom-kartun-dialog/` di repo ini. Kalau tidak ada, minta pengguna menjalankan `python install.py` dari repo dongeng-lucu.

## 2. Alur

1. Tanya paling banyak SEKALI, hanya yang belum disebut: ceritanya tentang apa, nama channel untuk pojok layar (boleh kosong), dan suaranya: mesin bawaan, Gemini (perlu kunci API), atau rekaman sendiri. Kalau pengguna bilang "terserah", langsung kerjakan.
2. Baca `STYLE.md` (terutama bagian 8, 9, 12) dan `demo/README.md` (semua kunci naskah).
3. Salin `demo/` ke folder film baru di tempat kerja pengguna. Jangan mengubah demo aslinya dan jangan memakai ulang ceritanya, tokohnya, atau urutan adegannya.
4. Tulis `naskah.json`: 10–18 adegan, 20–45 detik, 2–3 pemain, kalimat pendek. `demo/naskah.json` menunjukkan bentuknya; pakai hanya kunci dan pilihan yang ada di `demo/README.md`, karena yang lain ditolak. Baca ulang keras-keras: kalau baris terakhir tidak lucu tanpa gambar, tulis ulang.
5. Jalankan `sh build.sh` di latar belakang, di Git Bash kalau Windows (biasanya sekitar satu menit; pertama kali lebih lama karena mengunduh suara). `film.mp4` hanya ada kalau semua pemeriksaan lolos. "NASKAH BERMASALAH" atau "ADA MASALAH": perbaiki naskah sesuai pesannya lalu ulangi. "BUILD BERHENTI saat ..." tanpa pesan itu: masalahnya di alat atau internet, bukan naskah.

## 3. Cek sebelum menyerahkan film

`LOLOS` dari build berarti ukuran, durasi, suara, caption, posisi, layar hitam, dan gambar beku sudah aman. Pemeriksa tidak bisa menilai yang berikut, jadi **lihat sendiri** lewat contact sheet `ffmpeg -i film.mp4 -vf "fps=2,scale=216:-1,tile=12x8" -frames:v 1 sheet.jpg` (dua gambar per detik, cukup untuk 48 detik; kotak hitam di akhir hanya sisa tempat). Untuk memeriksa tangan dan barang dari dekat, ambil satu gambar penuh: `ffmpeg -ss 12.5 -i film.mp4 -frames:v 1 cek.png`.

1. Barang di tangan sesuai cerita (uang tidak terus dipegang setelah dibayar).
2. Ekspresi cocok dengan kalimatnya, dan tiap orang menghadap lawan bicaranya.
3. Pose tidak menembus badan atau orang lain.
4. Tatapan kosong muncul tepat sesudah kalimat pemicunya.
5. Kata asing diucapkan benar. Anda tidak bisa mendengar; kalau ragu, sebutkan katanya ke pengguna. Kalau pengguna bilang satu kalimat kurang jelas, tambahkan `"ulang": 1` (lalu 2, 3) di adegan itu.

Perbaiki, build ulang, lalu laporkan lokasi `film.mp4` dan apa yang belum pasti.

## 4. Yang wajib disampaikan ke pengguna

- Suara mesin bawaan **tidak boleh dipakai untuk video komersial atau bermonetisasi** (CC BY-NC-SA). Untuk itu, pakai rekaman sendiri lewat `"rekaman"` atau suara Gemini (bagian "Suara Gemini" di `demo/README.md`).
- Kunci API Gemini disimpan pengguna sendiri di `~/.sitkom-suara/gemini.key`. Jangan minta kunci itu ditempel di chat, dan jangan menulisnya ke folder film. Suara orang hanya ditiru kalau orang itu setuju.
- Tokoh, nama, watermark, dan naskah channel lain tidak ditiru; gayanya saja.

## 5. Nada

Bercanda tentang situasi. Tidak merendahkan agama, suku, tubuh, atau orang nyata; tanpa darah.
