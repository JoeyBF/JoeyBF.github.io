#import "template.typ": *

// Québec typography: ~ is a non-breaking space, used inside numbers (1~048~576) and before units. No space before : ; ! ?

#let name = "Joey Beauvais-Feisthauer, Ph.\u{a0}D."
#let pronouns = "il/lui"
#let location = "Québec (Québec)"
#let email = "joey@joeybf.phd"
#let github = "github.com/JoeyBF"
#let personal-site = "joeybf.phd"
#let phone = "+1 (819) 712-2654"

#show: resume.with(
  author: name,
  pronouns: pronouns,
  location: location,
  email: email,
  github: github,
  personal-site: personal-site,
  phone: phone,
  accent-color: "#3c4fa0",
  font: "New Computer Modern",
  paper: "us-letter",
  author-position: left,
  personal-info-position: left,
  author-font-size: 15pt,
  lang: "fr",
)

== Formation

#edu(
  institution: "Wayne State University",
  location: "Detroit (Michigan)",
  dates: dates-helper(start-date: "2020", end-date: "2025"),
  degree: "Ph.\u{a0}D. en mathématiques",
  consistent: true,
)
- Thèse: *Automated Inference in the Adams spectral sequence* -- Deux nouveaux algorithmes de déduction automatique des différentielles dans les suites spectrales: un algorithme local fondé sur une comptabilité minutieuse d’espaces affines, et un algorithme global qui reformule le problème en instance de satisfaisabilité booléenne (SAT).

#edu(
  institution: "Western University (UWO)",
  location: "London (Ontario)",
  dates: dates-helper(start-date: "2018", end-date: "2019"),
  degree: "M.\u{a0}Sc. en mathématiques",
  consistent: true,
)

#edu(
  institution: "Université d’Ottawa",
  location: "Ottawa (Ontario)",
  dates: dates-helper(start-date: "2012", end-date: "2018"),
  degree: "B.\u{a0}Sc. spécialisé en mathématiques (magna cum laude)",
  consistent: true,
)

== Recherche et expérience professionnelle

#project(
  name: [Page $E_2$ d’Adams jusqu’à la tige 400, répartie sur des GPU en Rust + CUDA (#link("https://youtu.be/5b8YDziWjAo")[exposé])],
  dates: "2026",
  role: "Responsable",
  url: "",
)
- Prolongement jusqu’à la tige 400 du plus grand calcul de mon domaine: 37~jours, environ 25~000~heures-GPU, jusqu’à 45~GPU (H200, L40S, V100, A30) sur un cluster Slurm partagé; tolérant aux pannes, mis à jour à chaud une vingtaine de fois. Accord complet avec des résultats indépendants.
- Élimination de Gauss sur $FF_2$, construite sur le produit matriciel GPU ci-dessous: une matrice de 1~048~576 $times$ 1~048~576 (137~Go) en 12~min sur un seul H200, contre environ 35~h (extrapolées) pour le meilleur code CPU; résultats de production vérifiés par des tests de Freivalds.
- Charge de référence: 205,5~h sur un nœud $arrow$ 28,3~h sur 23~GPU. Noyaux de multiplication de Milnor: environ 37$times$ plus rapides grâce à des réécritures. Recalcul plutôt que stockage: disque projeté de 12~Po $arrow$ environ 100~Go, mémoire de pointe de 700~Go $arrow$ 45~Go.

#project(
  name: "Projet SpectralSequences",
  dates: dates-helper(start-date: "2023", end-date: "aujourd’hui"),
  role: "Développeur principal",
  url: "github.com/SpectralSequences/sseq"
)
- Écriture d’un noyau de produit matriciel sur $FF_2$ pour les cœurs tensoriels 1~bit de Hopper (PTX `wgmma.b1`; chargements TMA avec swizzle 128B, pipeline spécialisé par warp, noyaux persistants avec rastérisation groupée): 10~031~TOPS binaires sur un seul H200, 14,5$times$ la meilleure solution GPU et 331$times$ le meilleur code CPU à taille égale.
- Écriture d’un GEMM sur $FF_2$ pour CPU qui dépasse 1~TOPS binaire sur un seul cœur grâce à un micronoyau AVX-512 écrit à la main.
- Conception d’une bibliothèque de corps finis à typage sûr et accélérée par SIMD (nombres premiers jusqu’à $2^31 – 1$, puissances de premiers par logarithmes de Zech).
- Structures de données atomiques sans attente (wait-free), à écriture unique, adossées à un trie et indexées par des tuples arbitraires d’entiers.
- Plus de 400 tests par propriétés (`proptest`) et tests `loom`/`miri` contre les comportements indéfinis et les erreurs d’ordre mémoire atomique. Instrumentation avec `tracing`, qui a révélé une inversion de priorité; la corriger a donné une accélération de 2$times$.

#project(
  name: "SeqSee: visualiseur de suites spectrales",
  dates: dates-helper(start-date: "2024", end-date: "aujourd’hui"),
  role: "Auteur",
  url: "github.com/JoeyBF/SeqSee",
)
- Transforme des données JSON en graphiques HTML interactifs et autonomes, à héberger soi-même, utilisés par des chercheurs de premier plan du domaine. Ajout d’un moteur de rendu WebGL2 qui fait tenir le graphique complet jusqu’à la tige 400 (1,1~million de nœuds et d’arêtes) dans un fichier de 1,4~Mo décodé en environ 130~ms.
- Collections de plusieurs pages, KaTeX, panoramique et zoom, thèmes personnalisables, schéma JSON adossé à `pydantic`. En Python, avec un environnement Nix flake, `uv`, `ruff` et `pyright`; publié sur PyPI.

#work(
  company: "Wayne State University",
  title: "Chargé de cours",
  location: "Detroit (Michigan)",
  dates: "2020–2023",
)
Cours: College Algebra (x2), Calculus I (x1); en misant sur la compréhension en profondeur plutôt que sur le par cœur.

== Publications

- *The $E_2$ Page of the 2-Primary Adams Spectral Sequence in a Large Range* (Zenodo 2023, avec Dexter Chua et Hood Chatham) -- doi:~#link("https://doi.org/10.5281/zenodo.8021736")[10.5281/zenodo.8021736] --- Calcul distribué de plus de 5~300~jours-CPU avec Slurm sur la HPC Grid de Wayne State (19~nœuds de 64~cœurs), qui a produit 22,9~To de données compressées. À la fine pointe lors de sa publication; utilisé par des chercheurs de premier plan du domaine.
- *Milnor–Moore theorems for bialgebras in characteristic zero* (J. Algebra 2023, avec Yatin Patel et Andrew Salch) -- doi:~#link("https://doi.org/10.1016/j.jalgebra.2023.02.020")[10.1016/j.jalgebra.2023.02.020] --- Extension du théorème de Milnor–Moore à certaines bigèbres sans antipode.

== Renseignements complémentaires

- *Langages de programmation*: Rust (5~ans, principal), CUDA/PTX, Python (15~ans, de façon intermittente), #box[C/C++], assembleur x86-64, C\#, Java, WGSL | Bash, HTML/CSS, JavaScript, JSON, YAML | Typst, KaTeX, SVG | Glucose, CryptoMiniSat, Lean, Rocq
- *Outils de développement*: VSCode, Neovim | écosystème cargo (Rust), cudarc, NVRTC, uv, ruff, pyright (Python) | NixOS, Nix flakes, direnv | Slurm, Redis, Celery, GitHub Actions
- *Tests et performance*: proptest, Miri, Loom, Criterion, perf, flamegraph, tracing, Nsight
- *Langues*: français (langue maternelle), anglais (quasi natif), allemand et russe (B1+)
- *Intérêts*: mots croisés (grilles du jeudi du NYT, en route vers celles du samedi), échecs (1500 en rapide sur Chess.com), cuisine, cinéma
