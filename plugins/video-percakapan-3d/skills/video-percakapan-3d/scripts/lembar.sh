#!/usr/bin/env bash
# Lembar kontak dari prev/*.png -> sheet.png (6 kolom). Pakai: lembar.sh [folder=prev] [out=sheet.png]
set -euo pipefail
P="${1:-prev}"; O="${2:-sheet.png}"; Q="$P/seq"; rm -rf "$Q"; mkdir -p "$Q"; i=0
for f in $(ls "$P"/t*.png | sort); do cp "$f" "$Q/$(printf '%03d' $i).png"; i=$((i+1)); done
R=$(( (i + 5) / 6 )); ffmpeg -v error -y -i "$Q/%03d.png" -vf "scale=270:-1,tile=6x${R}:color=black" -frames:v 1 "$O"
rm -rf "$Q"; echo "$O: $i gambar"
