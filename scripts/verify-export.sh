#!/usr/bin/env bash
set -euo pipefail
FILE="${1:-out/accountability-matrix.mp4}"
test -f "$FILE" || { echo "Export missing: $FILE"; exit 1; }
command -v ffprobe >/dev/null || { echo "ffprobe required"; exit 1; }
command -v ffmpeg >/dev/null || { echo "ffmpeg required"; exit 1; }
ffprobe -v error -show_entries format=duration,size -show_entries stream=index,codec_name,pix_fmt,width,height -of default=noprint_wrappers=1 "$FILE"
ffmpeg -v error -xerror -i "$FILE" -f null -
echo "PASS: Export decodes without reported errors"
