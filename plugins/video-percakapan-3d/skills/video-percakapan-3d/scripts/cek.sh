#!/usr/bin/env bash
# Cek hasil MP4. Pakai: cek.sh <video.mp4> <DUR>
set -uo pipefail
V="$1"; DUR="$2"; FR=$((DUR*30)); BAD=0
chk(){ if [ "$2" = "$3" ]; then echo "  ok   $1: $2"; else echo "  BEDA $1: $2 (harusnya $3)"; BAD=1; fi; }
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V"); chk "durasi" "$(printf '%.3f' "$d")" "$(printf '%.3f' "$DUR")"
n=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$V"); chk "frame" "$n" "$FR"
chk "fps" "$(ffprobe -v error -select_streams v:0 -show_entries stream=avg_frame_rate -of csv=p=0 "$V")" "30/1"
chk "codec video" "$(ffprobe -v error -select_streams v:0 -show_entries stream=codec_name -of csv=p=0 "$V")" "h264"
chk "ukuran" "$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=s=x:p=0 "$V")" "1080x1920"
chk "codec audio" "$(ffprobe -v error -select_streams a:0 -show_entries stream=codec_name -of csv=p=0 "$V")" "aac"
echo "== frame hitam (kosong = aman) =="; ffmpeg -v info -i "$V" -vf blackdetect=d=0.5 -an -f null - 2>&1 | grep -o "black_start.*" || true
echo "== frame beku > 1.5 dtk =="; ffmpeg -v info -i "$V" -vf freezedetect=d=1.5 -an -f null - 2>&1 | grep -oE "freeze_(start|end).*" || true
echo "== hening > 0.5 dtk =="; ffmpeg -i "$V" -af silencedetect=d=0.5 -vn -f null - 2>&1 | grep -oE "silence_(start|end): [0-9.]+" || true
echo "== volume =="; ffmpeg -i "$V" -af volumedetect -vn -f null - 2>&1 | grep -oE "(mean|max)_volume.*"
ffmpeg -v error -y -i "$V" -vf "fps=1/4,scale=216:-1,tile=8x4" -frames:v 1 cek_sheet.png && echo "Lembar kontak: cek_sheet.png (buka dan lihat)"
[ $BAD -eq 0 ] && echo "SEMUA OK" || echo "ADA YANG BEDA"
