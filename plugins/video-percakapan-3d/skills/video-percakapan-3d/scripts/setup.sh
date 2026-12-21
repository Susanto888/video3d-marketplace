#!/usr/bin/env bash
# Siapkan alat render sekali saja: ffmpeg, ffprobe, playwright-core.
# Lokasi default: ~/.claude/video3d-tools (di luar folder plugin, jadi tidak hilang saat plugin di-update).
# Pakai: bash setup.sh        (aman diulang; kalau sudah lengkap langsung selesai)
set -euo pipefail
T="${VIDEO3D_TOOLS:-$HOME/.claude/video3d-tools}"
EXE=""; case "$(uname -s)" in MINGW*|MSYS*|CYGWIN*) EXE=".exe";; esac
if [ -x "$T/bin/ffmpeg$EXE" ] && [ -x "$T/bin/ffprobe$EXE" ] && [ -f "$T/node_modules/playwright-core/index.mjs" ]; then
  echo "Alat sudah siap di $T"; exit 0; fi
command -v npm >/dev/null || { echo "npm tidak ada. Install Node.js dulu (https://nodejs.org)." >&2; exit 2; }
mkdir -p "$T/bin"; cd "$T"
[ -f package.json ] || echo '{"name":"video3d-tools","private":true}' > package.json
echo "Mengunduh ffmpeg, ffprobe, playwright-core (±100 MB, sekali saja)..."
npm install --no-audit --no-fund playwright-core@1 ffmpeg-static ffprobe-static >/dev/null
cp "$(node -p "require('ffmpeg-static')")" "bin/ffmpeg$EXE"
cp "$(node -p "require('ffprobe-static').path")" "bin/ffprobe$EXE"
chmod +x bin/* 2>/dev/null || true
"bin/ffmpeg$EXE" -version | head -1
echo "Alat siap di $T"
