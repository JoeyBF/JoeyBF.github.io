#!/usr/bin/env bash
# Check that the English and French resume PDFs contain exactly the same numbers.
# Prose is translated, so numbers are written twice in resume.typ; this catches drift.
# Usage: resume/check-numbers.sh EN.pdf FR.pdf   (needs pdftotext from poppler)
set -euo pipefail

numbers() {
  # $1 = pdf, $2 = sed script that strips thousands separators and normalizes decimals
  pdftotext "$1" - | sed -E 's/\xc2\xa0|\xe2\x80\xaf/ /g' | sed -E "$2" \
    | grep -oE '[0-9]+(\.[0-9]+)?' | sort
}

en=$(numbers "$1" ':a; s/([0-9]),([0-9]{3})/\1\2/; ta')
fr=$(numbers "$2" ':a; s/([0-9]) ([0-9]{3})/\1\2/; ta; s/([0-9]),([0-9])/\1.\2/g')

if ! diff <(echo "$en") <(echo "$fr") > /dev/null; then
  echo "resume: numbers differ between English (<) and French (>):" >&2
  diff <(echo "$en") <(echo "$fr") >&2 || true
  exit 1
fi
echo "resume: English and French have the same $(echo "$en" | wc -l) numbers"
