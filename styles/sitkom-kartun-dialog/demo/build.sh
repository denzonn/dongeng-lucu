#!/bin/sh
# Naskah -> film: sh build.sh          (hasil: film.mp4)      LIB=/lokasi/lemo-opuscar bila tidak di folder rumah
set -e
HERE=$(cd "$(dirname "$0")" && pwd); LIB=${LIB:-$HOME/lemo-opuscar}; SITKOM_SUARA=${SITKOM_SUARA:-$HOME/.sitkom-suara}
# Git Bash di Windows: Python dan Node butuh jalur C:/...
if command -v cygpath >/dev/null 2>&1; then HERE=$(cygpath -m "$HERE"); LIB=$(cygpath -m "$LIB"); SITKOM_SUARA=$(cygpath -m "$SITKOM_SUARA"); fi
export LIB SITKOM_SUARA PYTHONIOENCODING=utf8
[ -f "$LIB/core/render/video.mjs" ] || { echo "lemo-opuscar tidak ditemukan di $LIB (atur LIB=...)"; exit 1; }
command -v ffmpeg >/dev/null 2>&1 && command -v ffprobe >/dev/null 2>&1 || { echo "ffmpeg dan ffprobe belum terpasang (perlu versi 7 atau lebih baru)"; exit 1; }
rm -f "$HERE/film.mp4"                                     # jangan sampai film lama dikira hasil baru
py() { if [ -x "$1/Scripts/python.exe" ]; then echo "$1/Scripts/python.exe"; else echo "$1/bin/python"; fi; }
[ -d "$LIB/node_modules" ] && [ -x "$(py "$LIB/.venv")" ] || { echo "lemo-opuscar belum lengkap. Jalankan setup.sh miliknya dengan kata deps: sh <plugin lemo-opuscar>/scripts/setup.sh deps"; exit 1; }
# sekali saja: mesin suara offline Piper + suara bahasa Indonesia (sekitar 63 MB)
if [ ! -f "$SITKOM_SUARA/siap" ] || [ ! -f "$SITKOM_SUARA/id.onnx" ] || [ ! -x "$(py "$SITKOM_SUARA/venv")" ]; then
  echo "Menyiapkan suara di $SITKOM_SUARA (sekali saja)..."; mkdir -p "$SITKOM_SUARA"; "$(py "$LIB/.venv")" -m venv "$SITKOM_SUARA/venv"
  "$(py "$SITKOM_SUARA/venv")" -m pip install -q --disable-pip-version-check piper-tts==1.9.2 numpy
  U=https://huggingface.co/rhasspy/piper-voices/resolve/main/id/id_ID/news_tts/medium/id_ID-news_tts-medium.onnx
  curl -fsSL "$U" -o "$SITKOM_SUARA/id.onnx"; curl -fsSL "$U.json" -o "$SITKOM_SUARA/id.onnx.json"; touch "$SITKOM_SUARA/siap"
fi
mkdir -p "$HERE/out"
"$(py "$SITKOM_SUARA/venv")" "$HERE/suara.py"
node "$HERE/periksa.mjs"                                   # naskah & tata letak dulu, sebelum render
"$(py "$LIB/.venv")" "$HERE/mix.py" & MIX=$!            # bersamaan dengan render gambar
(cd "$LIB" && node core/render/video.mjs "$HERE" --fps 30 --size 1080x1920 --workers "${WORKERS:-4}" --out "$HERE/out/video.mp4")
wait $MIX
(cd "$LIB" && sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/film.mp4" 30 0)
node "$HERE/periksa.mjs" "$HERE/film.mp4"
