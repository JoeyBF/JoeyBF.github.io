# joeybf.phd

Personal site, built with [Zola](https://www.getzola.org/) and deployed to GitHub Pages by `.github/workflows/pages.yml`.

- `templates/index.html`: the page. English and French copy sit side by side as `{% if lang == "fr" %}…{% else %}…{% endif %}`.
- `content/_index.md`, `content/_index.fr.md`: title and description for `/` and `/fr/`.
- `static/`: served as is (`css/`, `js/site.js`, images, charts, the talk deck, the resume, `CNAME`).

Preview: `zola serve` (or `nix shell nixpkgs#zola -c zola serve`).
