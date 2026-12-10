#!/usr/bin/env bash
# Build the whole site into public/: Zola for the pages, Typst for the resume PDFs.
# CI runs this too, so a local run produces exactly what gets deployed.
set -euo pipefail
cd "$(dirname "$0")"

zola build "$@"

mkdir -p public/uploads
typst compile resume/resume.typ public/uploads/Resume_joeybf.pdf
typst compile --input lang=fr resume/resume.typ public/uploads/CV_joeybf.pdf

if command -v pdftotext > /dev/null; then
  resume/check-numbers.sh public/uploads/Resume_joeybf.pdf public/uploads/CV_joeybf.pdf
else
  echo "resume: pdftotext not found, skipping the English/French number check" >&2
fi
