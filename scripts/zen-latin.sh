#!/usr/bin/env bash
# Cut public/fonts/zen-latin.woff2 from the Zen variable face @hanzo/font ships:
# the same outlines and features, only the Latin characters this site sets.
# 70 KB -> 32 KB, and the font is the largest thing a first paint waits for.
# Run again whenever @hanzo/font is upgraded. Needs: pip install fonttools brotli
set -euo pipefail
cd "$(dirname "$0")/.."
RANGE='U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2190-21FF,U+2212,U+2215,U+FEFF,U+FFFD'
pyftsubset node_modules/@hanzo/font/dist/fonts/zen-sans/Zen-Variable.woff2 \
  --unicodes="$RANGE" --layout-features='*' --flavor=woff2 \
  --output-file=public/fonts/zen-latin.woff2
echo "public/fonts/zen-latin.woff2 — unicode-range in src/styles/globals.css must match: $RANGE"
