#!/usr/bin/env bash
# Satukan frame PNG + voiceover jadi MP4 (H.264 yuv420p 30 fps + AAC 48 kHz), tepat DUR x 30 frame.
# Suara mulai di detik ke-1. Pakai: ekspor.sh <folder-frames> <voiceover> <output.mp4> <DUR-detik-bulat>
set -euo pipefail
FR="$1"; VO="$2"; OUT="$3"; DUR="$4"; FRAMES=$((DUR*30))
ADA=$(find "$FR" -maxdepth 1 -name '[0-9][0-9][0-9][0-9][0-9].png' | wc -l | tr -d ' ')
[ "$ADA" -eq "$FRAMES" ] || { echo "Jumlah frame $ADA, seharusnya $FRAMES. Render dulu yang kurang." >&2; exit 2; }
ffmpeg -y -v error -framerate 30 -i "$FR/%05d.png" -i "$VO" \
  -filter_complex "[1:a]aresample=48000,adelay=1000|1000,apad,atrim=0:${DUR}[a]" \
  -map 0:v -map "[a]" -frames:v "$FRAMES" -r 30 -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p \
  -c:a aac -b:a 192k -ar 48000 -t "$DUR" -movflags +faststart "$OUT"
echo "Selesai: $OUT ($DUR detik, $FRAMES frame)"
