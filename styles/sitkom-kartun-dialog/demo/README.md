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
| `suara` | `nada` tinggi suara, `badan` besar tubuh (semitone), `tempo` di atas 1 = lebih pelan. Pria -6/-2, bapak -8/-3 dengan tempo 1.12, perempuan 0.5/0 |

`rupa`: `wajah` bulat, panjang, kotak · `rambut` rapi, poni, acak, panjang, kerudung, peci, topi, botak · `kumis` tebal, tipis · `mata` bulat, titik · `celana` pendek, panjang, rok · `alas` sandal, sepatu · `true` untuk `jenggot`, `kacamata`, `bulu` (mata), `alisTebal`, `keriput`, `kantung` (mata), `lenganPanjang`, `kerah` · warna `#rrggbb` untuk `kulit`, `warnaRambut`, `warnaTopi`, `baju`, `warnaCelana`, `celemek` · `motif` warna batik.

Tiap `adegan` = satu potongan kamera:

| Kunci | Isi |
|---|---|
| `siapa`, `teks` | yang bicara dan kalimatnya; tanpa `teks`, pakai `diam` (detik) |
| `kamera` | `lebar` atau `dekat`; `dorong: true` = zoom pelan |
| `ekspresi` | netral, senyum, licik, sebal, marah, kaget, bingung, nyengir |
| `pose` | turun, tunjuk, angkat, pegang, sodor, pinggang, ketik, mikir, silang |
| `benda` | hp, kopi, uang, tas, atau `null` untuk melepas |
| `lain` | mengubah pemain lain: `{ "tini": { "ekspresi": "sebal" } }` |
| `gerak` | berjalan: `{ "x": 150, "lama": 1.1 }` |
| `sfx` | koin, kaget, badumtss, ding, pop, whoosh, gebrak, pintu |
| `jeda` | hening sebelum bicara (detik) |
| `lirik` | arah mata, `[0, 0]` = menatap penonton |
| `ucap` | ejaan khusus untuk mesin suara |
| `rekaman` | file suara sendiri, misalnya `"suara/jono1.wav"`; mulut dan caption mengikuti rekaman |

Ekspresi, pose, benda, dan posisi **terbawa** ke adegan berikutnya sampai diubah.
