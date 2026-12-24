# Membuat film

```sh
cp -r demo ~/film-saya && cd ~/film-saya     # jangan mengubah demo aslinya
# ubah naskah.json, lalu:
sh build.sh                                  # hasil: film.mp4
```

Di Windows, jalankan di Git Bash. Pertama kali, `build.sh` mengunduh mesin suara (±63 MB, ditambah paket Python-nya) ke `~/.sitkom-suara`. Kalau ada masalah, build berhenti, menyebut tahap dan adegan yang salah, dan `film.mp4` tidak ada. Film yang gagal di pemeriksaan terakhir bisa dilihat di `out/film.mp4`.

## naskah.json

| Kunci | Isi |
|---|---|
| `judul` | catatan untuk Anda sendiri, tidak tampil di film |
| `tanda` | nama channel Anda di kanan atas; kosong = tidak ada |
| `latar` | `warung` atau `teras` (bisa juga per adegan) |
| `musik` | `true` / `false` |
| `pemain.<nama>` | `x` wajib (140–940; di luar layar misalnya -220 atau 1300 = belum masuk), `hadap` 1 kanan / -1 kiri, `tinggi` 0.6–1.3 (1 = biasa), `lapis: "belakang"` = di belakang meja warung, `suara`, `rupa` |
| `suara` | suara tokoh: `{ "pakai": "bapak", "gaya": "flat, annoyed" }` (lihat [Suara tokoh](#suara-tokoh)). Atau suara dasar: `nada` tinggi suara, `badan` besar tubuh (semitone), `tempo` di atas 1 = lebih pelan. Pria -5/-4 tempo 1.05, bapak -8/-6 tempo 1.15, perempuan 0.5/0 tempo 1 |

`rupa`: `wajah` bulat, panjang, kotak · `rambut` rapi, poni, acak, panjang, kerudung, peci, topi, botak · `kumis` tebal, tipis · `mata` bulat, titik · `celana` pendek, panjang, rok · `alas` sandal, sepatu · `true` untuk `jenggot`, `kacamata`, `bulu` (mata), `alisTebal`, `keriput`, `kantung` (mata), `lenganPanjang`, `kerah` · warna `#rrggbb` untuk `kulit`, `warnaRambut`, `warnaTopi`, `baju`, `warnaCelana`, `celemek`, `aksen` (pita peci, peniti kerudung) · `motif` warna batik, mengikuti baju sampai ujung lengan. Dengan kerudung, `wajah` tidak berpengaruh dan `warnaRambut` adalah warna kerudungnya.

Tiap `adegan` = satu potongan kamera:

| Kunci | Isi |
|---|---|
| `siapa`, `teks` | yang bicara dan kalimatnya. Tanpa `teks`, pakai `diam` (detik, 0.1–6), jangan keduanya; `siapa` tetap wajib |
| `kamera` | `lebar` (bawaan) atau `dekat`; `dorong: true` = zoom pelan di `dekat` |
| `ekspresi` | netral, senyum, licik, sebal, marah, kaget, bingung, nyengir |
| `pose` | turun, tunjuk, angkat (kedua tangan), pegang, sodor, pinggang, ketik, mikir (jari di dagu), silang (bersedekap) |
| `benda` | hp, kopi, uang, tas, atau `null` untuk melepas. Otomatis digambar dengan pose `pegang`: benda apa pun di pose `silang`, `tas` di pose `mikir` atau `angkat`, dan `kopi` di pose `turun` |
| `x`, `hadap` | pindah posisi atau berbalik arah mulai adegan ini |
| `lain` | mengubah pemain lain: `{ "tini": { "ekspresi": "sebal" } }`; bisa `ekspresi`, `pose`, `benda`, `x`, `hadap` |
| `gerak` | `siapa` berjalan (yang lain tidak bisa ikut): `{ "x": 190, "lama": 1.1 }` (tujuan, detik 0.2–6), hanya di kamera `lebar`. Untuk keluar layar pakai `diam`, bukan `teks`; `diam` dihitung setelah sampai. Kalau ada `teks`, bicaranya mulai setelah sampai. Setelah berhenti, pemain menghadap lawan bicaranya; tulis `hadap` kalau mau lain |
| `sfx` | koin, kaget, badumtss, ding, pop, whoosh, gebrak, pintu |
| `jeda`, `sesudah` | hening sebelum dan sesudah bicara (detik) |
| `lirik` | arah mata `[mendatar, tegak]`, masing-masing -1 sampai 1; `[0, 0]` = menatap penonton |
| `kepada`, `fokus` | siapa yang diajak bicara; siapa yang disorot close-up (bawaan: yang bicara) |
| `ucap` | ejaan khusus untuk mesin suara |
| `ulang` | angka 1, 2, 3… = minta pengucapan lain untuk kalimat yang kurang jelas |
| `gaya` | nada bicara khusus kalimat ini, untuk pemain bersuara tokoh, misalnya `"whispering, panicked"` |
| `rekaman` | file suara sendiri, misalnya `"rekaman/jono1.wav"`; mulut dan caption mengikuti rekaman. `teks` tetap diisi |

Angka ditulis biasa: `Rp50.000`, `3,5 kilo`, `50%`, `jam 07.30`, `2-3 hari`, `17/8/2026`, nomor telepon; singkatan umum (kg, dll) juga. Beri titik sebelum harga (`kopinya satu. Rp5.000`) supaya ada jeda. Hindari "wa" dan "hp" di kalimat kunci; mesin suara sulit mengucapkannya.

Ekspresi, pose, benda, dan posisi **terbawa** ke adegan berikutnya sampai diubah. Di close-up hanya yang disorot yang terlihat, ditambah tangan yang `sodor` dari seberang meja. Pemain di belakang meja warung: x 700–860, dan pakai pose `sodor` untuk menunjukkan barang.

## Suara tokoh

Lebih alami daripada suara dasar, tanpa kunci API dan tanpa akun. Semuanya dibuat di komputer sendiri dengan VoxCPM2 (Apache-2.0, boleh untuk video komersial).

- **Pilih yang sudah ada**: pemuda, cempreng, malas, kalem, bapak, pak-rt, kakek, pemudi, judes, ibu, nenek, anak. Dengarkan di [`suara/dengar.html`](suara/dengar.html), lalu tulis `"suara": { "pakai": "bapak" }`.
- **Atau tiru sampel**: taruh rekaman bicara 6–20 detik (satu orang, tanpa musik; wav, mp3, m4a, atau ogg dari WhatsApp) di folder film, lalu tulis `"suara": { "pakai": "sampel/budi.m4a" }`. Bicara biasa saja, tidak perlu mengeja huruf. Hanya suara sendiri atau orang yang mengizinkan.
- `gaya` boleh diisi untuk mengatur nada bicaranya; paling manjur dalam bahasa Inggris, singkat.
- Kalimat kurang pas? Tambahkan `"ulang": 1` di adegannya. Kalimat lain tidak dibuat ulang.

Pertama kali dipakai, `build.sh` memasangnya sendiri: sekitar 14 GB, 10–30 menit. Kartu grafis NVIDIA dengan memori 8 GB sangat disarankan; tanpa itu jauh lebih lama. Drive utama penuh? Isi `SITKOM_SUARA=/d/sitkom-suara` saat menjalankan build.

## Batas yang diperiksa build

- Satu adegan 0,4–6,5 detik; pecah kalimat yang lebih panjang.
- Di kamera `lebar`: semua pemain di x 140–940, berjarak minimal 250. Untuk `tinggi` di atas 1 atau pose dengan tangan terulur, ikuti rentang x dari pesan pemeriksa.
- `dekat` hanya untuk pemain yang sudah ada di layar.
- Film lebih dari 5 adegan: minimal 2 adegan `lebar`, dan `lebar` paling banyak 75%.
- Film jadi: tanpa layar hitam, gambar beku, atau suara hilang; panjang gambar dan suara sesuai jadwal; suara sekitar -14 LUFS.
