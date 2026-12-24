# Cartoon Dialogue Sitcom — Style Prompt

> Dua atau tiga orang berkepala besar berdebat soal hal sepele dengan wajah datar. Kamera berpindah keras, mulut berganti bentuk, lalu satu orang menatap kosong dengan pupil mengecil.

Made from a blank page; it has its own engine in `demo/` and borrows only the render, mux and sound tools of Lemo-Opuscar.
Default size: 1080×1920.

**Jangan menulis mesin baru.** Salin `demo/`, ganti `naskah.json`, jalankan `sh build.sh`. Bagian di bawah menjelaskan rasa yang harus dijaga saat menulis naskah atau menambah karakter dan latar.

## 1. Essence, and what it is not

Sitkom dialog 20–45 detik. Lucunya datang dari kalimat dan jeda; gambar hanya mendukung. Bukan slapstick, bukan motion graphics, bukan cerita bernarator. Karakter, nama, dan cerita selalu orisinal: jangan memakai tokoh, watermark, atau naskah milik channel lain.

## 2. Materials & rendering

Vektor datar dengan garis hitam rata. Kepala sekitar 40 % tinggi badan, wajah 3/4, telinga di sisi belakang. Kulit satu warna ditambah satu pita bayangan bertepi keras di sisi telinga dan di bawah rambut. Tidak ada gradasi, tekstur, grain, atau cahaya. Latar digambar lebih pucat dan sedikit lunak; di close-up latar yang sama diperbesar dan diburamkan.

## 3. Colour logic

Latar pucat dan hangat, baju satu warna polos per orang. Tiap pemain harus dikenali dari siluet dan warna bajunya di ukuran wide. Jangan memberi dua pemain warna baju atau rambut yang sama.

## 4. Type & subtitles

Shantell Sans Italic 800, putih, garis hitam tebal, huruf kecil semua, tanpa tanda baca kecuali "?". Di tengah, sekitar 73 % tinggi layar, paling banyak dua baris. Satu frasa sekali tampil, mengikuti suara. Adegan reaksi tidak memakai caption.

## 5. Motion quality

Badan hampir diam. Yang hidup: mulut (berganti tiap 3 frame mengikuti suara), kedipan, lirikan ke lawan bicara, anggukan kecil. Pendengar menahan ekspresinya. Jalan masuk atau keluar hanya di shot lebar.

## 6. Camera grammar

Potongan keras tiap 1,5–3 detik. `lebar` untuk memulai, serah-terima barang, dan orang masuk; `dekat` untuk yang bicara dan untuk reaksi. Tidak ada pan atau dissolve. `dorong` (zoom pelan) hanya untuk tatapan kosong.

## 7. Sound palette

Suara dialog di depan, petikan ringan jauh di belakang, dan satu efek kecil untuk kejadian penting (`koin`, `badumtss`, `pintu`). Musik otomatis berhenti saat ekspresi `kaget`, supaya sunyinya terasa.

## 8. Native moves

- **Ulang datar**: jawaban yang sama persis tiga kali, tiap kali dengan ekspresi makin sebal.
- **Tatapan kosong**: `kaget` + `diam` 1,3–1,6 detik + `dorong` + sfx `kaget`.
- **Orang ketiga**: masuk di akhir dan mengulang pertanyaan pertama; cerita jadi berputar.
- **Barang di tangan**: uang, kopi, hp, atau tas menunjukkan apa yang sudah terjadi tanpa dijelaskan.

## 9. Pitfalls of the medium

- Kalimat lebih dari 12 kata: pecah jadi dua adegan dengan kamera berbeda.
- Barang lupa dilepas: keadaan pemain **terbawa** ke adegan berikutnya. Tulis `"benda": null` dan `"pose": "turun"` saat selesai.
- Pose `silang` tidak bisa memegang barang; barangnya akan digambar dengan pose `pegang`. Lepas dulu (`"benda": null`) kalau ingin bersedekap.
- Tiga orang di wide: x 190, 490, 810. Jarak minimal 250, lebih jauh kalau `tinggi` di atas 1. Orang di dekat tepi jangan `angkat` atau menghadap ke tepi layar sambil memegang barang.
- Kata asing sering salah diucapkan: tambahkan ejaannya di `UCAPAN` dalam `suara.py`, atau pakai `"ucap"`.
- `nada` di bawah -8 membuat suara susah dimengerti. Turunkan `badan` bersamaan; selisih keduanya paling baik 2 atau kurang.

## 10. Engine

`demo/`: `naskah.json` (cerita) → `suara.py` (suara tokoh VoxCPM2 atau Piper, semuanya offline; jadwal, bentuk mulut) → `index.html` + `rig.js` + `latar.js` (gambar) → `mix.py` → `periksa.mjs` (pemeriksa bug). Semua kunci naskah dijelaskan di `demo/README.md`. 30 fps, tanpa grain, −14 LUFS.

## 11. Variation space

Bebas: cerita, pemain (rambut, topi, kumis, kacamata, warna, tinggi), latar baru di `latar.js`, benda baru di `rig.js`, suara. Tetap: proporsi kepala, garis, caption, potongan keras, badan yang hampir diam.

## 12. Ritme lelucon

1. **0–3 detik**: masalah sepele langsung diucapkan. Tanpa perkenalan.
2. **Tengah**: logika yang harfiah dan konsisten; ulang atau naikkan dua sampai tiga kali.
3. **Belokan**: jawaban yang membuat semua adegan sebelumnya masuk akal dengan cara menyebalkan.
4. **Tatapan kosong**, lalu satu pukulan terakhir yang lebih pendek. Selesai; jangan dijelaskan.

Bercanda tentang situasi, bukan tentang agama, suku, tubuh, atau orang nyata.

## 13. Suara narator

Tidak ada narator. Semua cerita lewat dialog. Bahasa sehari-hari, kalimat 2–8 kata. Yang menyebalkan justru bicara paling tenang.
