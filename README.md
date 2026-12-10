# joeybf.phd

Personal site, built with [Zola](https://www.getzola.org/) and [Typst](https://typst.app/) and deployed to GitHub Pages by `.github/workflows/pages.yml`.

- `templates/index.html`: the page. English and French copy sit side by side as `{% if lang == "fr" %}…{% else %}…{% endif %}`.
- `content/_index.md`, `content/_index.fr.md`: title and description for `/` and `/fr/`.
- `static/`: served as is (`css/`, `js/site.js`, images, charts, the talk deck, `CNAME`).
- `resume/`: the resume in Typst. `template.typ` is the layout; `resume.typ` is the content in both languages (`#tr[English][français]`), built to `/uploads/Resume_joeybf.pdf` and, with `--input lang=fr`, `/uploads/CV_joeybf.pdf`. `check-numbers.sh` checks both PDFs contain the same numbers. The PDFs are built, not committed.

Build everything into `public/`: `./build.sh` (needs `zola` and `typst`; CI pins both versions).
Preview the pages: `zola serve`. It doesn't build the PDFs; for those, `typst watch resume/resume.typ` (add `--input lang=fr` for French).
