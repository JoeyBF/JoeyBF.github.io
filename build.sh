#!/usr/bin/env bash
# Build the whole site into public/: Zola for the pages, Typst for the resume PDFs.
# CI runs this too, so a local run produces exactly what gets deployed.
set -euo pipefail
cd "$(dirname "$0")"

zola build "$@"

mkdir -p public/uploads
typst compile resume/resume.en.typ public/uploads/Resume_joeybf.pdf
if [ -f resume/resume.fr.typ ]; then
  typst compile resume/resume.fr.typ public/uploads/CV_joeybf.pdf
fi
