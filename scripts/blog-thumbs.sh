#!/usr/bin/env bash
# Smaller copies of blog feature images for srcset (cards and post headers show them at 300-600 CSS px, and browsers
# blur a 1920 px image shrunk that far). Writes name-640w.webp, name-960w.webp, name-1280w.webp beside each original.
# Usage: scripts/blog-thumbs.sh public/blog/<post>/<feature>.webp [...]   Needs ImageMagick (brew install imagemagick).
# The widths must match BLOG_THUMB_WIDTHS in src/lib/blog.ts.
set -euo pipefail
for src in "$@"; do
  for w in 640 960 1280; do
    magick "$src" -filter Lanczos -resize "${w}x" -quality 86 -define webp:method=6 "${src%.webp}-${w}w.webp"
  done
done
