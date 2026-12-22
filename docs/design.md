# Design: skill video bercerita (cerita rakyat & episode lucu)

Tanggal: 2026-12-22 · Status: menunggu persetujuan

## Tujuan & alasan
Satu skill Claude yang dipasang sekali. Pengguna cukup bilang "buat video cerita Kancil dengan style X", lalu Claude menulis cerita, adegan, dan code, dan menghasilkan MP4. Fokus: cerita rakyat dan episode lucu berseri. Referensi: lemo-opuscar (99 style film berbasis code).

## Bukan tujuan
- Bukan mesin render baru (itu pendekatan B, ditunda).
- Bukan editor untuk video yang sudah ada.
- Belum ada karakter konsisten antar-episode, belum ada lip-sync (itu tahap C).

## Anti-tujuan (gagal walau "jalan")
- Style terasa generik, mirip semua style lain, tanpa rasa lucu atau Nusantara.
- Bergantung pada tebakan: style acodaily ditulis tanpa melihat referensi.

## Pendekatan (dipilih: A)
- A (dipilih): paket style di atas lemo-opuscar. Satu `STYLE.md` per style, mesin dipinjam.
- B (ditunda): mesin sendiri. Terlalu lama untuk hal yang sudah ada.
- C (tahap berikut): A ditambah skrip kecil untuk karakter konsisten antar-episode.

## Struktur
```
SkillClaude/
  .claude-plugin/plugin.json
  skills/dongeng-lucu/SKILL.md      # alur: pastikan lemo-opuscar ada -> pilih style -> tanya sekali -> treatment -> render
  styles/<slug>/STYLE.md            # mengikuti 12 bagian STYLE.md lemo-opuscar
  docs/design.md
```
`SKILL.md` kecil: memeriksa lemo-opuscar terpasang (kalau belum, beri perintah pasangnya), lalu memberi tahu Claude lokasi style kita, yang dicari bersama style milik pengguna di `~/lemo-my-styles/`. Ditambah satu aturan tentang jalan cerita, yaitu struktur 3 babak dan punchline.

## Style v1 (7)
1. **acodaily**: meniru akun @acodailyrill. DITULIS TERAKHIR, menunggu screenshot di `ref/` atau deskripsi pengguna.
2. wayang-bayangan-lucu
3. kertas-gunting-nusantara
4. buku-cerita-krayon
5. komik-panel-bergerak
6. stick-figure-doodle
7. batik-relief-candi

Tiap STYLE.md harus punya: esensi dan apa yang bukan style ini, layout 1920x1080, tata editing, gaya teks atau subtitle, palet suara, gerakan khas, jebakan umum, dan ruang variasi. Untuk komedi ditambah bagian **ritme lelucon** (setup, jeda, punchline) dan **suara narator atau dalang**.

## Keputusan saya (bisa dikoreksi)
- Nama skill: `dongeng-lucu`.
- Bahasa panduan dan cerita: Indonesia.
- Format keluaran: 1080x1920 vertikal sebagai default (Reels/TikTok), 16:9 sebagai opsi.
- Sebelum menulis STYLE.md, builder wajib membaca `AGENTS.md` lemo-opuscar dan 1–2 STYLE.md contoh (Shadow Puppetry, Rubber Hose Cartoon), supaya formatnya cocok. Saya belum membacanya.

## Diserahkan ke builder
Detail isi tiap style, daftar cerita rakyat contoh, dan cara tepat menautkan folder style kita ke library.

## Bukti jadi
Satu film uji 30 detik di salah satu style (misal wayang-bayangan-lucu) berhasil dirender, bukan sekadar file yang tertulis.
