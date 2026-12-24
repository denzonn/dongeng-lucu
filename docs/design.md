# Rancangan

Satu skill, satu style: sitkom dialog kartun, dibuat dengan kode, dari satu berkas naskah.

- **Kenapa satu style**: versi awal punya 8 style berupa panduan tertulis saja. Agen harus menulis animasi dari nol setiap kali, hasilnya tidak konsisten dan banyak bug. Style lama masih ada di riwayat git (sebelum 2026-12-24).
- **Kenapa ada mesin**: karakter, mulut, kamera, caption, dan suara ditulis sekali di `styles/sitkom-kartun-dialog/demo/`. Agen hanya menulis `naskah.json`.
- **Pemeriksa bug** (`periksa.mjs`) berjalan sebelum dan sesudah render, dan menggagalkan build.
- **Belum ada**: pose duduk, tampak samping, latar selain warung dan teras.
