#!/usr/bin/env bash
# Render all three reels on the local machine.
# Deps: node 22+ (pacman -S nodejs-lts-jod), ffmpeg (pacman -S ffmpeg)
# Usage: ./render.sh [concurrency]   (default 6 for i5-1200)
set -e
cd "$(dirname "$0")"
C="${1:-6}"
mkdir -p reels
npx remotion render ReelA reels/reel-a-tour.mp4 --concurrency="$C"
npx remotion render ReelB reels/reel-b-question.mp4 --concurrency="$C"
npx remotion render ReelC reels/reel-c-examday.mp4 --concurrency="$C"
npx remotion render ReelL reels/reel-l-landscape.mp4 --concurrency="$C"
echo "Done -> reels/"
ffprobe -v error -show_entries stream=width,height,duration -of csv reels/reel-a-tour.mp4 reels/reel-b-question.mp4 reels/reel-c-examday.mp4 reels/reel-l-landscape.mp4 2>/dev/null || true
