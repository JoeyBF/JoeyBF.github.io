# joeybf.phd

Personal site, built with [Zola](https://www.getzola.org/) and [Typst](https://typst.app/) and deployed to GitHub Pages by `.github/workflows/pages.yml`.

- `templates/index.html`: the page. English and French copy sit side by side as `{% if lang == "fr" %}…{% else %}…{% endif %}`.
- `content/_index.md`, `content/_index.fr.md`: title and description for `/` and `/fr/`.
- `static/`: served as is (`css/`, `js/site.js`, images, charts, the talk deck, `CNAME`).
- `resume/`: the resume in Typst. `template.typ` is the shared layout; `resume.en.typ` becomes `/uploads/Resume_joeybf.pdf` and `resume.fr.typ` becomes `/uploads/CV_joeybf.pdf`. The PDFs are built, not committed.

Build everything into `public/`: `./build.sh` (needs `zola` and `typst`; CI pins both versions).
Preview the pages: `zola serve`. It doesn't build the PDFs; for those, `typst watch resume/resume.en.typ`.
