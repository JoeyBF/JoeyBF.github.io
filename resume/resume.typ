#import "template.typ": *

// One source, two PDFs:
//   typst compile resume.typ                  -> English
//   typst compile --input lang=fr resume.typ  -> Québec French
// Dates, URLs, DOIs, names and contact details are written once; prose is a
// #tr[English][français] pair, so both versions stay side by side for review.
// French typography: no space before : ; ! ? and ~ (non-breaking space)
// inside numbers (1~048~576) and before units.

#let lang = sys.inputs.at("lang", default: "en")
#let tr(en, fr) = if lang == "fr" { fr } else { en }
#let present = tr("present", "aujourd’hui")

#show: resume.with(
  author: tr("Joey Beauvais-Feisthauer, PhD", "Joey Beauvais-Feisthauer, Ph.\u{a0}D."),
  pronouns: tr("he/him", "il/lui"),
  location: tr("Québec City, QC", "Québec (Québec)"),
  email: "joey@joeybf.phd",
  github: "github.com/JoeyBF",
  personal-site: "joeybf.phd",
  phone: "+1 (819) 712-2654",
  accent-color: "#3c4fa0",
  font: "New Computer Modern",
  paper: "us-letter",
  author-position: left,
  personal-info-position: left,
  author-font-size: 15pt,
  lang: lang,
)

#let detroit = tr("Detroit, MI", "Detroit (Michigan)")
#let wsu = "Wayne State University"

== #tr[Education][Formation]

#edu(
  institution: wsu,
  location: detroit,
  dates: dates-helper(start-date: "2020", end-date: "2025"),
  degree: tr("PhD in Mathematics", "Ph.\u{a0}D. en mathématiques"),
  consistent: true,
)
- #tr[Thesis][Thèse]: *Automated Inference in the Adams spectral sequence* -- #tr[
    Introduces two novel algorithms for automated differential deduction in spectral sequences: a local algorithm based on a careful bookkeeping of affine spaces, and a global algorithm that rephrases the problem as an instance of the boolean satisfiability (SAT) problem.
  ][
    Deux nouveaux algorithmes de déduction automatique des différentielles dans les suites spectrales: un algorithme local fondé sur une comptabilité minutieuse d’espaces affines, et un algorithme global qui reformule le problème en instance de satisfaisabilité booléenne (SAT).
  ]

#edu(
  institution: "Western University (UWO)",
  location: tr("London, ON", "London (Ontario)"),
  dates: dates-helper(start-date: "2018", end-date: "2019"),
  degree: tr("MSc in Mathematics", "M.\u{a0}Sc. en mathématiques"),
  consistent: true,
)

#edu(
  institution: tr("University of Ottawa", "Université d’Ottawa"),
  location: tr("Ottawa, ON", "Ottawa (Ontario)"),
  dates: dates-helper(start-date: "2012", end-date: "2018"),
  degree: tr("Honors BSc in Mathematics (magna cum laude)", "B.\u{a0}Sc. spécialisé en mathématiques (magna cum laude)"),
  consistent: true,
)

== #tr[Research & Work experience][Recherche et expérience professionnelle]

#project(
  name: tr(
    [Adams $E_2$ page through stem 400, distributed over GPUs in Rust + CUDA (#link("https://youtu.be/5b8YDziWjAo")[talk])],
    [Page $E_2$ d’Adams jusqu’à la tige 400, répartie sur des GPU en Rust + CUDA (#link("https://youtu.be/5b8YDziWjAo")[exposé])],
  ),
  dates: "2026",
  role: tr("Lead", "Responsable"),
  url: "",
)
- #tr[
    Extended the largest computation in my field to stem 400: a 37-day, \~25,000 GPU-hour run on up to 45 GPUs (H200, L40S, V100, A30) on a shared Slurm cluster; fault-tolerant, upgraded live \~20 times. Complete agreement with independent results.
  ][
    Prolongement jusqu’à la tige 400 du plus grand calcul de mon domaine: 37~jours, environ 25~000~heures-GPU, jusqu’à 45~GPU (H200, L40S, V100, A30) sur un cluster Slurm partagé; tolérant aux pannes, mis à jour à chaud environ 20~fois. Accord complet avec des résultats indépendants.
  ]
- #tr[
    Row reduction over $FF_2$ built on the GPU GEMM below: a 1,048,576 $times$ 1,048,576 matrix (137 GB) in 12 min on one H200, against \~35 h extrapolated for the best CPU code; production results Freivalds-verified.
  ][
    Élimination de Gauss sur $FF_2$, construite sur le produit matriciel GPU ci-dessous: une matrice de 1~048~576 $times$ 1~048~576 (137~Go) en 12~min sur un seul H200, contre environ 35~h (extrapolées) pour le meilleur code CPU; résultats de production vérifiés par des tests de Freivalds.
  ]
- #tr[
    A benchmark workload went from 205.5 h on one node to 28.3 h on 23 GPUs. Milnor-multiplication kernels: \~37$times$ via rewrites. Traded storage for recompute: projected disk 12 PB $arrow$ \~100 GB, peak memory 700 GB $arrow$ 45 GB.
  ][
    Charge de référence: 205,5~h sur un nœud $arrow$ 28,3~h sur 23~GPU. Noyaux de multiplication de Milnor: environ 37$times$ plus rapides grâce à des réécritures. Recalcul plutôt que stockage: disque projeté de 12~Po $arrow$ environ 100~Go, mémoire de pointe de 700~Go $arrow$ 45~Go.
  ]

#project(
  name: tr("SpectralSequences Project", "Projet SpectralSequences"),
  dates: dates-helper(start-date: "2023", end-date: present),
  role: tr("Lead Developer", "Développeur principal"),
  url: "github.com/SpectralSequences/sseq"
)
- #tr[
    Wrote an $FF_2$ matrix-multiply kernel for Hopper's 1-bit tensor cores (`wgmma.b1` PTX; TMA 128B-swizzled loads, warp-specialized pipelining, persistent kernels with grouped rasterization): 10,031 binary TOPS on one H200, 14.5$times$ the best GPU alternative and 331$times$ the best CPU code at the same size.
  ][
    Écriture d’un noyau de produit matriciel sur $FF_2$ pour les cœurs tensoriels 1~bit de Hopper (PTX `wgmma.b1`; chargements TMA avec swizzle 128B, pipeline spécialisé par warp, noyaux persistants avec rastérisation groupée): 10~031~TOPS binaires sur un seul H200, 14,5$times$ la meilleure solution GPU et 331$times$ le meilleur code CPU à taille égale.
  ]
- #tr[
    Wrote a CPU-based $FF_2$-GEMM achieving over 1 binary TOPS on a single core using a handwritten AVX-512 microkernel.
  ][
    Écriture d’un GEMM sur $FF_2$ pour CPU qui dépasse 1~TOPS binaire sur un seul cœur grâce à un micronoyau AVX-512 écrit à la main.
  ]
- #tr[
    Architected a type-safe, SIMD-accelerated finite field library (primes up to $2^31 – 1$, prime powers via Zech logarithms).
  ][
    Conception d’une bibliothèque de corps finis à typage sûr et accélérée par SIMD (nombres premiers jusqu’à $2^31 – 1$, puissances de premiers par logarithmes de Zech).
  ]
- #tr[
    Developed wait-free, write-once, trie-backed atomic data structures indexed by arbitrary tuples of integers.
  ][
    Structures de données atomiques sans attente (wait-free), à écriture unique, adossées à un trie et indexées par des tuples arbitraires d’entiers.
  ]
- #tr[
    Put in place 400+ property-based tests (`proptest`) and `loom`/`miri` tests against UB and atomic memory ordering issues. Instrumented with `tracing`, which found a priority inversion; fixing it gave a 2$times$ speedup.
  ][
    Plus de 400 tests par propriétés (`proptest`) et tests `loom`/`miri` contre les comportements indéfinis et les erreurs d’ordre mémoire atomique. Instrumentation avec `tracing`, qui a révélé une inversion de priorité; la corriger a donné une accélération de 2$times$.
  ]

#project(
  name: tr("SeqSee: Spectral Sequence Visualizer", "SeqSee: visualiseur de suites spectrales"),
  dates: dates-helper(start-date: "2024", end-date: present),
  role: tr("Author", "Auteur"),
  url: "github.com/JoeyBF/SeqSee",
)
- #tr[
    Converts JSON data into self-contained interactive HTML charts for self-hosting, used by top researchers in the field. Added a WebGL2 renderer that fits the full stem-400 chart (1.1M nodes and edges) into a 1.4 MB file that decodes in \~130 ms.
  ][
    Transforme des données JSON en graphiques HTML interactifs et autonomes, à héberger soi-même, utilisés par des chercheurs de premier plan du domaine. Ajout d’un moteur de rendu WebGL2 qui fait tenir le graphique complet jusqu’à la tige 400 (1,1~million de nœuds et d’arêtes) dans un fichier de 1,4~Mo décodé en environ 130~ms.
  ]
- #tr[
    Supports multi-page collections, KaTeX, pan/zoom, custom theming, with a `pydantic`-backed JSON schema. Built in Python with a Nix-flake development shell, `uv`, `ruff`, `pyright`, and published on PyPI.
  ][
    Collections de plusieurs pages, KaTeX, panoramique et zoom, thèmes personnalisables, schéma JSON adossé à `pydantic`. En Python, avec un environnement Nix flake, `uv`, `ruff` et `pyright`; publié sur PyPI.
  ]

#work(
  company: wsu,
  title: tr("Instructor of Record", "Chargé de cours"),
  location: detroit,
  dates: "2020–2023",
)
#tr[
  Courses: College Algebra (x2), Calculus I (x1); emphasized deep understanding over rote.
][
  Cours: College Algebra (x2), Calculus I (x1); en misant sur la compréhension en profondeur plutôt que sur le par cœur.
]

== Publications

#let with = tr("with", "avec")
#let zenodo-doi = [doi:~#link("https://doi.org/10.5281/zenodo.8021736")[10.5281/zenodo.8021736]]
#let jalg-doi = [doi:~#link("https://doi.org/10.1016/j.jalgebra.2023.02.020")[10.1016/j.jalgebra.2023.02.020]]

- *The $E_2$ Page of the 2-Primary Adams Spectral Sequence in a Large Range* (Zenodo 2023, #with Dexter Chua #tr[and][et] Hood Chatham) -- #zenodo-doi --- #tr[
    Used Slurm on the Wayne State HPC Grid to run a 5300+ CPU-day distributed computation on 19 64-core nodes, outputting 22.9 TB of compressed data. State of the art at release; used by leading researchers in the field.
  ][
    Calcul distribué de plus de 5300~jours-CPU avec Slurm sur la HPC Grid de Wayne State (19~nœuds de 64~cœurs), qui a produit 22,9~To de données compressées. À la fine pointe lors de sa publication; utilisé par des chercheurs de premier plan du domaine.
  ]
- *Milnor–Moore theorems for bialgebras in characteristic zero* (J. Algebra 2023, #with Yatin Patel #tr[and][et] Andrew Salch) -- #jalg-doi --- #tr[
    Extended the Milnor–Moore theorem to certain bialgebras without antipodes.
  ][
    Extension du théorème de Milnor–Moore à certaines bigèbres sans antipode.
  ]

== #tr[Additional Information][Renseignements complémentaires]

- #tr[
    *Programming Languages*: Rust (5 years, primary), CUDA/PTX, Python (15 years, intermittent), C/C++, x86-64 ASM, C\#, Java, WGSL
  ][
    *Langages de programmation*: Rust (5~ans, principal), CUDA/PTX, Python (15~ans, de façon intermittente), #box[C/C++], assembleur x86-64, C\#, Java, WGSL
  ] | Bash, HTML/CSS, JavaScript, JSON, YAML | Typst, KaTeX, SVG | Glucose, CryptoMiniSat, Lean, Rocq
- #tr[*Development Tools*][*Outils de développement*]: VSCode, Neovim | #tr[cargo ecosystem][écosystème cargo] (Rust), cudarc, NVRTC, uv, ruff, pyright (Python) | NixOS, Nix flakes, direnv | Slurm, Redis, Celery, GitHub Actions
- #tr[*Testing & Performance*][*Tests et performance*]: proptest, Miri, Loom, Criterion, perf, flamegraph, tracing, Nsight
- #tr[
    *Human Languages*: French (native), English (functionally native), German/Russian (B1+)
  ][
    *Langues*: français (langue maternelle), anglais (quasi natif), allemand et russe (B1+)
  ]
- #tr[
    *Interests*: Crosswords (NYT Thursday solver, aiming for Saturday), chess (Chess.com 1500 Rapid), cooking, cinema
  ][
    *Intérêts*: mots croisés (grilles du jeudi du NYT, en route vers celles du samedi), échecs (1500 en rapide sur Chess.com), cuisine, cinéma
  ]
