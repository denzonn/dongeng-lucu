# Membuat film

```sh
cp -r demo ~/film-saya && cd ~/film-saya     # jangan mengubah demo aslinya
# ubah naskah.json, lalu:
sh build.sh                                  # hasil: film.mp4
```

Pertama kali, `build.sh` mengunduh mesin suara (±63 MB) ke `~/.sitkom-suara`. Kalau naskah bermasalah, build berhenti dan menyebut adegan yang salah.

## naskah.json

| Kunci | Isi |
|---|---|
| `tanda` | nama channel Anda di kanan atas; kosong = tidak ada |
| `latar` | `warung` atau `teras` (bisa juga per adegan) |
| `musik` | `true` / `false` |
| `pemain.<nama>` | `x` (140–940; di luar layar misalnya -220 atau 1300 = belum masuk), `hadap` 1 kanan / -1 kiri, `tinggi` 1 = biasa, `lapis: "belakang"` = di belakang meja warung, `suara`, `rupa` |
| `suara` | `nada` tinggi suara, `badan` besar tubuh (semitone), `tempo` di atas 1 = lebih pelan. Pria -5/-4 tempo 1.05, bapak -8/-6 tempo 1.15, perempuan 0.5/0 tempo 1 |

`rupa`: `wajah` bulat, panjang, kotak · `rambut` rapi, poni, acak, panjang, kerudung, peci, topi, botak · `kumis` tebal, tipis · `mata` bulat, titik · `celana` pendek, panjang, rok · `alas` sandal, sepatu · `true` untuk `jenggot`, `kacamata`, `bulu` (mata), `alisTebal`, `keriput`, `kantung` (mata), `lenganPanjang`, `kerah` · warna `#rrggbb` untuk `kulit`, `warnaRambut`, `warnaTopi`, `baju`, `warnaCelana`, `celemek`, `aksen` (pita peci, peniti kerudung) · `motif` warna batik, untuk lengan pendek saja. Dengan kerudung, `wajah` tidak berpengaruh dan `warnaRambut` adalah warna kerudungnya.

Tiap `adegan` = satu potongan kamera:

| Kunci | Isi |
|---|---|
| `siapa`, `teks` | yang bicara dan kalimatnya; tanpa `teks`, pakai `diam` (detik) |
| `kamera` | `lebar` atau `dekat`; `dorong: true` = zoom pelan |
| `ekspresi` | netral, senyum, licik, sebal, marah, kaget, bingung, nyengir |
| `pose` | turun, tunjuk, angkat, pegang, sodor, pinggang, ketik, mikir, silang |
| `benda` | hp, kopi, uang, tas, atau `null` untuk melepas |
| `lain` | mengubah pemain lain: `{ "tini": { "ekspresi": "sebal" } }` |
| `gerak` | berjalan: `{ "x": 150, "lama": 1.1 }`, hanya di kamera `lebar` |
| `sfx` | koin, kaget, badumtss, ding, pop, whoosh, gebrak, pintu |
| `jeda`, `sesudah` | hening sebelum dan sesudah bicara (detik) |
| `lirik` | arah mata, `[0, 0]` = menatap penonton |
| `kepada`, `fokus` | siapa yang diajak bicara; siapa yang disorot close-up (bawaan: yang bicara) |
| `ucap` | ejaan khusus untuk mesin suara |
| `ulang` | angka 1, 2, 3… = minta pengucapan lain untuk kalimat yang kurang jelas |
| `rekaman` | file suara sendiri, misalnya `"suara/jono1.wav"`; mulut dan caption mengikuti rekaman |

Angka ditulis biasa: `Rp50.000`, `3,5 kilo`, `50%`, `jam 07.30`. Hindari "wa" dan "hp" di kalimat kunci; mesin suara sulit mengucapkannya.

Ekspresi, pose, benda, dan posisi **terbawa** ke adegan berikutnya sampai diubah. Di close-up hanya yang disorot yang terlihat. Pemain di belakang meja warung: x 700–860, dan pakai pose `sodor` untuk menunjukkan barang.
