#!/bin/sh
# Naskah -> film: sh build.sh          (hasil: film.mp4)      LIB=/lokasi/lemo-opuscar bila tidak di folder rumah
set -e
HERE=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd); LIB=${LIB:-$HOME/lemo-opuscar}; SITKOM_SUARA=${SITKOM_SUARA:-$HOME/.sitkom-suara}
# Git Bash di Windows: Python dan Node butuh jalur C:/...
if command -v cygpath >/dev/null 2>&1; then HERE=$(cygpath -m "$HERE"); LIB=$(cygpath -m "$LIB"); SITKOM_SUARA=$(cygpath -m "$SITKOM_SUARA"); fi
export LIB SITKOM_SUARA PYTHONIOENCODING=utf8
exec </dev/null                                            # ffmpeg jangan menunggu ketikan saat build berjalan di latar belakang
TAHAP="persiapan"
trap 'k=$?; [ $k -eq 0 ] || echo "BUILD BERHENTI saat $TAHAP. Sebabnya ada di pesan di atas; film.mp4 tidak dibuat." >&2' EXIT
trap 'exit 130' INT; trap 'exit 143' TERM
henti() { echo "$*" >&2; exit 1; }
py() { if [ -x "$1/Scripts/python.exe" ]; then echo "$1/Scripts/python.exe"; else echo "$1/bin/python"; fi; }

# jangan sampai film lama dikira hasil baru
rm -f "$HERE/film.mp4" "$HERE/out/film.mp4" || henti "film.mp4 yang lama tidak bisa dihapus. Tutup dulu pemutar videonya, lalu ulangi"
[ -f "$LIB/core/render/video.mjs" ] || henti "lemo-opuscar tidak ditemukan di $LIB. Pasang dulu, atau tulis lokasinya: LIB=/lokasi/lemo-opuscar sh build.sh"
command -v ffmpeg >/dev/null 2>&1 && command -v ffprobe >/dev/null 2>&1 || henti "ffmpeg dan ffprobe belum terpasang (perlu versi 7 atau lebih baru)"
V=$(ffmpeg -version 2>/dev/null | sed -n '1s/^ffmpeg version n\{0,1\}\([0-9][0-9]*\)\..*/\1/p')
[ -z "$V" ] || [ "$V" -ge 7 ] || henti "ffmpeg Anda versi $V; perlu versi 7 atau lebih baru"
command -v node >/dev/null 2>&1 || henti "Node belum terpasang (perlu versi 20 atau lebih baru)"
V=$(node -p 'process.versions.node.split(".")[0]'); [ "$V" -ge 20 ] || henti "Node Anda versi $V; perlu versi 20 atau lebih baru"
[ -d "$LIB/node_modules" ] && "$(py "$LIB/.venv")" -c 'import numpy, scipy, soundfile' >/dev/null 2>&1 ||
  henti "lemo-opuscar belum lengkap. Jalankan: cd \"$LIB\" && sh plugin/skills/lemo-opuscar/scripts/setup.sh deps"

# sekali saja: mesin suara offline Piper + suara bahasa Indonesia (sekitar 63 MB)
TAHAP="menyiapkan mesin suara (perlu internet; aman diulang)"
if ! "$(py "$SITKOM_SUARA/venv")" -c 'import numpy, piper_tts' >/dev/null 2>&1; then
  echo "Menyiapkan mesin suara di $SITKOM_SUARA (sekali saja)..."; mkdir -p "$SITKOM_SUARA"; "$(py "$LIB/.venv")" -m venv --clear "$SITKOM_SUARA/venv"
  "$(py "$SITKOM_SUARA/venv")" -m pip install -q --disable-pip-version-check piper-tts==1.9.2 numpy
fi
if [ ! -f "$SITKOM_SUARA/siap" ] || [ ! -f "$SITKOM_SUARA/id.onnx" ] || [ ! -f "$SITKOM_SUARA/id.onnx.json" ]; then   # "siap" ditulis terakhir: unduhan yang terputus diulang
  command -v curl >/dev/null 2>&1 || henti "curl belum terpasang (dipakai untuk mengunduh suara)"
  echo "Mengunduh suara bahasa Indonesia (63 MB, sekali saja)..."; rm -f "$SITKOM_SUARA/siap"
  U=https://huggingface.co/rhasspy/piper-voices/resolve/main/id/id_ID/news_tts/medium/id_ID-news_tts-medium.onnx
  curl -fsSL "$U" -o "$SITKOM_SUARA/id.onnx"; curl -fsSL "$U.json" -o "$SITKOM_SUARA/id.onnx.json"; touch "$SITKOM_SUARA/siap"
fi

# sekali saja, hanya kalau naskah memakai suara tokoh ("pakai"): VoxCPM2, sekitar 14 GB
VOX="$SITKOM_SUARA/vox"
if grep -q '"pakai"' "$HERE/naskah.json" && [ ! -f "$VOX/siap" ]; then
  TAHAP="memasang suara tokoh (perlu internet; aman diulang)"; mkdir -p "$VOX"; REV=7936080b41163874f38610f46f438e2c0757f9fd
  if [ ! -f "$VOX/model/model.safetensors" ]; then
    [ "$(df -Pk "$VOX" | awk 'NR==2{print int($4/1048576)}')" -ge 16 ] || henti "Suara tokoh butuh ruang kosong 16 GB di $SITKOM_SUARA. Kosongkan dulu, atau pindahkan foldernya ke drive lain lalu isi SITKOM_SUARA=/lokasi/baru"
  fi
  if command -v nvidia-smi >/dev/null 2>&1; then INDEKS="--extra-index-url https://download.pytorch.org/whl/cu128"; T=+cu128
  else INDEKS=; T=; echo "Tidak ada kartu grafis NVIDIA: suara tokoh tetap bisa dibuat, tetapi jauh lebih lama."; fi
  echo "Memasang suara tokoh di $VOX (sekali saja, sekitar 14 GB; bisa 10-30 menit)..."
  "$(py "$VOX/venv")" -c '' >/dev/null 2>&1 || "$(py "$LIB/.venv")" -m venv --clear "$VOX/venv"
  "$(py "$VOX/venv")" -m pip install -q --no-cache-dir --disable-pip-version-check "torch==2.8.0$T" "torchaudio==2.8.0$T" $INDEKS
  "$(py "$VOX/venv")" -m pip install -q --no-cache-dir --disable-pip-version-check voxcpm==2.0.3
  "$(py "$VOX/venv")" -c "import sys; from huggingface_hub import snapshot_download as d; d('openbmb/VoxCPM2', revision=sys.argv[1], local_dir=sys.argv[2])" "$REV" "$VOX/model"
  "$(py "$VOX/venv")" -c 'import voxcpm' >/dev/null; touch "$VOX/siap"
fi

mkdir -p "$HERE/out"
TAHAP="membaca naskah dan membuat suara";  "$(py "$SITKOM_SUARA/venv")" "$HERE/suara.py"
TAHAP="memeriksa naskah dan tata letak";   node "$HERE/periksa.mjs"          # sebelum render, supaya cepat ketahuan
TAHAP="mencampur suara";                   "$(py "$LIB/.venv")" "$HERE/mix.py"
TAHAP="menggambar film (render)";          (cd "$LIB" && node core/render/video.mjs "$HERE" --fps 30 --size 1080x1920 --workers "${WORKERS:-4}" --out "$HERE/out/video.mp4")
TAHAP="menggabungkan gambar dan suara";    (cd "$LIB" && sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/out/film.mp4" 30 0)
TAHAP="memeriksa film jadi (film yang bermasalah ada di out/film.mp4)"; node "$HERE/periksa.mjs" "$HERE/out/film.mp4"
mv -f "$HERE/out/film.mp4" "$HERE/film.mp4"; echo "Film jadi: $HERE/film.mp4"
