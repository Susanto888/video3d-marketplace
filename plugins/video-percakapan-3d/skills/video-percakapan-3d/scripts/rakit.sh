#!/usr/bin/env bash
# Rakit scene.html di folder kerja. Pakai: rakit.sh [cerita.js] [tambahan.js ...]
# Urutan: head, engine, karakter (karakter.js lokal kalau ada), ruang tamu, luar rumah, file tambahan, cerita.
set -euo pipefail
T="$(cd "$(dirname "$0")/../templates" && pwd)"; C="${1:-cerita.js}"; shift || true
KAR="$T/20_karakter.js"; [ -f karakter.js ] && KAR=karakter.js
cat "$T/00_head.html" "$T/10_engine.js" "$KAR" "$T/30_ruang_tamu.js" "$T/35_luar_rumah.js" "$@" "$C" > scene.html
echo "scene.html dirakit (karakter: $KAR, cerita: $C)"
