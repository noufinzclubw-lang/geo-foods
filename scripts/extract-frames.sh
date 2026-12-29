#!/usr/bin/env bash
# assets/video/<name>.mp4 -> public/frames/<name>/{d,m}/0001.webp ... plus public/frames/manifest.json
# Usage: npm run frames        Needs ffmpeg on PATH (or FFMPEG=/path/to/ffmpeg).
set -euo pipefail
cd "$(dirname "$0")/.."
FF="${FFMPEG:-ffmpeg}"
command -v "$FF" >/dev/null || { echo "ffmpeg not found. Install it, or set FFMPEG=/path/to/ffmpeg"; exit 1; }
size_kb() { du -sk "$1" | cut -f1; }

# extract <in> <outdir> <filter> <frames> <start quality> <budget KB>: lowers quality, never frame count
extract() {
  local q=$5
  while :; do
    rm -rf "$2"; mkdir -p "$2"
    "$FF" -nostdin -loglevel error -i "$1" -vf "$3" -frames:v "$4" -c:v libwebp -quality "$q" "$2/%04d.webp"
    if [ "$(size_kb "$2")" -le "$6" ] || [ "$q" -le 35 ]; then break; fi
    q=$((q - 8))
  done
  echo "$2: quality $q, $(size_kb "$2") KB"
}

shopt -s nullglob
for f in assets/video/*.mp4; do
  n="$(basename "$f" .mp4)"
  extract "$f" "public/frames/$n/d" "fps=18,scale=1600:-2" 144 72 9216 &
  extract "$f" "public/frames/$n/m" "fps=9,crop=ih*9/16:ih,scale=720:-2" 72 68 3072 &
  wait
done

{
  echo "{"; sep=""
  for d in public/frames/*/; do
    n="$(basename "$d")"; a=("$d"d/*.webp); b=("$d"m/*.webp)
    [ ${#a[@]} -gt 0 ] && [ ${#b[@]} -gt 0 ] || continue
    printf '%s  "%s": { "d": %d, "m": %d }' "$sep" "$n" "${#a[@]}" "${#b[@]}"; sep=$',\n'
  done
  echo; echo "}"
} > public/frames/manifest.json
cat public/frames/manifest.json
