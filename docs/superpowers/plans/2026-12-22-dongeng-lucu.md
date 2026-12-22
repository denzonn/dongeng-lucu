# Dongeng Lucu Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Paket skill Claude `dongeng-lucu` berisi 7 style video bercerita (cerita rakyat & episode lucu) di atas library lemo-opuscar.

**Architecture:** Plugin Claude Code kecil. Satu `SKILL.md` memastikan lemo-opuscar terpasang lalu mengarahkan Claude ke folder `styles/<slug>/STYLE.md` milik kita. Mesin render, TTS, dan panduan sutradara dipinjam dari library. Satu skrip cek memvalidasi struktur.

**Tech Stack:** Markdown, JSON, Python 3.12 (skrip cek), lemo-opuscar (Node 20+, ffmpeg 7+). Semua sudah ada di mesin ini (node, ffmpeg 8.1, python 3.12, git); library belum di-clone.

**Spec:** `docs/design.md`

## Global Constraints

- Nama skill: `dongeng-lucu`. Bahasa isi: Indonesia.
- Format default 1080x1920 vertikal; 16:9 (1920x1080) sebagai opsi.
- Setiap `STYLE.md` mengikuti urutan bagian STYLE.md lemo-opuscar (Task 1 mencatat judul persisnya) ditambah dua bagian: **Ritme lelucon** (setup, jeda, punchline) dan **Suara narator**.
- Satu style = satu folder `styles/<slug>/` dengan satu `STYLE.md`. Slug: `acodaily`, `wayang-bayangan-lucu`, `kertas-gunting-nusantara`, `buku-cerita-krayon`, `komik-panel-bergerak`, `stick-figure-doodle`, `batik-relief-candi`.
- Tidak membuat mesin render baru. Tidak ada karakter konsisten antar-episode atau lip-sync (tahap C).
- Style `acodaily` hanya ditulis dari referensi nyata (screenshot di `ref/` atau deskripsi pengguna), tidak ditebak.

## Review Focus

- Pengguna belum memasang Node/ffmpeg/Python: SKILL.md harus melaporkan yang kurang, bukan gagal diam-diam.
- lemo-opuscar belum ada atau offline: SKILL.md memberi perintah pasang yang jelas.
- Cerita rakyat dengan unsur sensitif (agama, kekerasan, hukuman): panduan style memuat catatan nada yang aman untuk anak dan publik.
- Nama style bentrok dengan style bawaan lemo-opuscar: slug kita unik dan dicek.
- STYLE.md kurang satu bagian wajib: skrip cek gagal dengan nama bagian yang hilang.

---

### Task 1: Pelajari format library

**Files:**
- Create: `docs/format-notes.md`

**Interfaces:**
- Produces: `docs/format-notes.md` memuat (a) daftar judul bagian STYLE.md persis dan urutannya, (b) cara library menemukan style milik pengguna (`~/lemo-my-styles/` atau cara lain), (c) cara skill lemo-opuscar dipanggil dengan style kustom. Task 2 dan semua task style memakainya.

- [ ] **Step 1: Pasang library.** Jalankan `sh "C:/Users/Denson/.claude/plugins/synced/92b8fe8b-4f49-4822-86c7-f39b5b14a25f_3f245598-ee54-4ac0-b7da-81113b62a1b1/lemo-opuscar/skills/lemo-opuscar/scripts/setup.sh"`. Hasil yang benar: baris terakhir `LIB=<path>`, tanpa `✗`.
- [ ] **Step 2: Baca** `$LIB/AGENTS.md` (bagian Start, Treatment, "my styles"), `$LIB/DIRECTOR.md` §11, dan `STYLE.md` dari `shadow-puppetry` dan `1930s-rubber-hose` (lihat slug di `$LIB/styles/README.md`).
- [ ] **Step 3: Tulis `docs/format-notes.md`** berisi tiga butir di atas, dengan kutipan judul bagian apa adanya. Hasil yang benar: ketiga butir terisi, tidak ada "TBD".
- [ ] **Step 4: Jika library ternyata tidak punya cara memuat style dari luar,** tulis itu di notes dan hentikan, lalu tanyakan ke pengguna sebelum lanjut. Rancangan bergantung pada hal ini.

### Task 2: Kerangka plugin dan skrip cek

**Files:**
- Create: `.claude-plugin/plugin.json`, `skills/dongeng-lucu/SKILL.md`, `check.py`
- Test: `check.py` (dijalankan sendiri)

**Interfaces:**
- Consumes: judul bagian dari `docs/format-notes.md`.
- Produces: `check.py`, perintah `python check.py` mencetak `OK <jumlah> styles` dengan exit 0, atau `MISSING <slug>: <bagian>` dengan exit 1. Konstanta `REQUIRED: list[str]` (judul dari Task 1 + "Ritme lelucon" + "Suara narator") dan fungsi `missing(slug: str) -> list[str]`. Memeriksa juga bahwa `plugin.json` valid JSON dan `SKILL.md` punya frontmatter `name: dongeng-lucu` dan `description`.

- [ ] **Step 1: Tulis `check.py` lebih dulu.** Test sendiri di dalamnya: `assert missing("tidak-ada")` tidak kosong (folder tak ada dianggap gagal).
- [ ] **Step 2: Jalankan** `python check.py` tanpa style apa pun. Hasil yang benar: exit 1, pesan folder `styles/` kosong atau hilang.
- [ ] **Step 3: Tulis `plugin.json`** (name `dongeng-lucu`, version `0.1.0`, deskripsi Indonesia) dan `SKILL.md`: (1) jalankan `setup.sh` lemo-opuscar jika belum ada, laporkan tool yang kurang, (2) daftarkan `styles/` plugin ini sebagai style kustom sesuai notes Task 1, (3) alur: tanya sekali (cerita apa, style, durasi, vertikal atau 16:9), tulis cerita 3 babak dengan punchline, lalu serahkan ke alur lemo-opuscar, (4) catatan nada sensitif dari Review Focus. `description` memuat pemicu: video cerita rakyat, dongeng, animasi lucu berseri.
- [ ] **Step 4: Jalankan** `python check.py`. Hasil yang benar: hanya gagal karena belum ada style (bukan karena plugin.json atau SKILL.md).
- [ ] **Step 5: Commit** (jika folder sudah git; jika belum, jalankan `git init` dulu dengan persetujuan pengguna).

### Task 3: Style `wayang-bayangan-lucu` + film uji

**Files:**
- Create: `styles/wayang-bayangan-lucu/STYLE.md`

**Interfaces:**
- Consumes: `REQUIRED` dari `check.py`.
- Produces: contoh style acuan untuk Task 4–8 (nada, kedalaman, panjang kira-kira).

- [ ] **Step 1: Jalankan** `python check.py`. Hasil yang benar: `MISSING wayang-bayangan-lucu` (style belum ada).
- [ ] **Step 2: Tulis STYLE.md.** Isi pokok: siluet kulit di layar kelir terang berlampu blencong, gerak patah-patah bertali, dalang yang nyeletuk dan memecah "dinding keempat", gunungan sebagai pemisah adegan, gamelan sebagai palet suara, humor ala punakawan (Semar, Gareng, Petruk, Bagong). Semua bagian wajib terisi.
- [ ] **Step 3: Jalankan** `python check.py`. Hasil yang benar: `OK 1 styles`.
- [ ] **Step 4: Film uji 30 detik.** Dengan skill terpasang, minta "buat film 30 detik Si Kancil dan buaya dengan style wayang-bayangan-lucu". Hasil yang benar: file MP4 di folder proyek, bisa diputar, durasi 25–35 detik, 1080x1920 (cek dengan `ffprobe`). Jika gagal, perbaiki STYLE.md atau SKILL.md, bukan menambah mesin.
- [ ] **Step 5: Commit.**

### Task 4: Style `kertas-gunting-nusantara`

**Files:** Create: `styles/kertas-gunting-nusantara/STYLE.md`

- [ ] **Step 1: Jalankan** `python check.py`; hasil yang benar: style ini `MISSING`.
- [ ] **Step 2: Tulis STYLE.md** mengikuti Task 3. Isi pokok: karakter dari kertas warna dengan tepi bergerigi tipis dan bayangan jatuh, gerak stop-motion 8–12 fps, tekstur kertas, latar berlapis (paralaks), humor visual dari bagian tubuh yang lepas dan jatuh.
- [ ] **Step 3: Jalankan** `python check.py`; hasil yang benar: tidak ada `MISSING` untuk style ini. Commit.

### Task 5: Style `buku-cerita-krayon`

**Files:** Create: `styles/buku-cerita-krayon/STYLE.md`

- [ ] **Step 1: Jalankan** `python check.py`; hasil yang benar: `MISSING` untuk style ini.
- [ ] **Step 2: Tulis STYLE.md.** Isi pokok: gambar krayon dan pensil warna anak, halaman dibalik per adegan, narator hangat ala orang tua mendongeng, teks besar tulisan tangan, humor lembut. Sebut jebakan: jangan terlalu rapi.
- [ ] **Step 3: Jalankan** `python check.py`; hasil yang benar: tidak ada `MISSING`. Commit.

### Task 6: Style `komik-panel-bergerak`

**Files:** Create: `styles/komik-panel-bergerak/STYLE.md`

- [ ] **Step 1: Jalankan** `python check.py`; hasil yang benar: `MISSING` untuk style ini.
- [ ] **Step 2: Tulis STYLE.md.** Isi pokok: panel komik yang muncul bergantian, balon kata, onomatope besar ("DUAAR!", "BRUKK!"), efek getar dan zoom ke ekspresi, tata ritme punchline di panel terakhir.
- [ ] **Step 3: Jalankan** `python check.py`; hasil yang benar: tidak ada `MISSING`. Commit.

### Task 7: Style `stick-figure-doodle`

**Files:** Create: `styles/stick-figure-doodle/STYLE.md`

- [ ] **Step 1: Jalankan** `python check.py`; hasil yang benar: `MISSING` untuk style ini.
- [ ] **Step 2: Tulis STYLE.md.** Isi pokok: orang-lidi di kertas putih, garis spidol, gerak cepat dan absurd, narator deadpan, punchline di detik terakhir, putus ritme dengan cut tajam. Catat bedanya dengan style Stick-figure Explainer bawaan lemo (ini untuk cerita, bukan penjelasan).
- [ ] **Step 3: Jalankan** `python check.py`; hasil yang benar: tidak ada `MISSING`. Commit.

### Task 8: Style `batik-relief-candi`

**Files:** Create: `styles/batik-relief-candi/STYLE.md`

- [ ] **Step 1: Jalankan** `python check.py`; hasil yang benar: `MISSING` untuk style ini.
- [ ] **Step 2: Tulis STYLE.md.** Isi pokok: motif batik (parang, kawung, mega mendung) dan panel relief candi yang bergerak, palet sogan (cokelat, krem, indigo), narasi lebih khidmat, humor kering dan halus. Cocok untuk legenda asal-usul.
- [ ] **Step 3: Jalankan** `python check.py`; hasil yang benar: tidak ada `MISSING`. Commit.

### Task 9: Style `acodaily` (DIBLOKIR sampai referensi ada)

**Files:** Create: `styles/acodaily/STYLE.md`

- [ ] **Step 1: Pastikan referensi ada:** `ref/` berisi minimal 4 gambar, atau pengguna sudah mendeskripsikan gayanya. Jika tidak, berhenti dan minta ke pengguna. Jangan menebak.
- [ ] **Step 2: Baca semua gambar di `ref/`** lalu tulis STYLE.md dari yang terlihat: bentuk dan garis karakter, palet warna, latar, gerak, gaya teks, jenis humor, tempo. Sebut isi gambar yang jadi dasar tiap klaim.
- [ ] **Step 3: Jalankan** `python check.py`; hasil yang benar: `OK 7 styles`.
- [ ] **Step 4: Film uji 20 detik** dengan style ini. Hasil yang benar: MP4 bisa diputar, dan pengguna menilai "mirip" referensi. Jika tidak, ulangi Step 2 dengan koreksi pengguna.
- [ ] **Step 5: Commit.**

### Task 10: Pasang dan dokumentasi singkat

**Files:** Create: `README.md`

- [ ] **Step 1: Tulis README.md** (maks. 30 baris): apa ini, daftar 7 style satu baris tiap style, cara pasang (`claude plugin marketplace add` dari path lokal atau repo), contoh perintah "buat video cerita Malin Kundang pakai style wayang-bayangan-lucu".
- [ ] **Step 2: Pasang lokal dan verifikasi.** Jalankan `claude plugin install` dengan path folder ini. Hasil yang benar: skill `dongeng-lucu` muncul di daftar skill sesi baru.
- [ ] **Step 3: Jalankan** `python check.py` terakhir; hasil yang benar: `OK 7 styles`.

---

## Self-review

- **Cakupan spec:** 7 style (Task 3–9), SKILL.md dan alur (Task 2), format library (Task 1), film uji sebagai bukti jadi (Task 3, 9), tahap C ditunda (Global Constraints). Tidak ada celah.
- **Konsistensi:** `check.py`, `REQUIRED`, `missing()`, dan slug sama di semua task.
- **Risiko terbesar:** Task 1 Step 4. Jika library tidak bisa memuat style dari luar, rancangan perlu diubah; itu sengaja dijadikan titik berhenti.
