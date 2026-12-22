# French terminology audit

Audit of the technical terms in the French CV (`resume/resume.typ`) and French
page (`templates/index.html`), December 2026. Each term was checked against:

- **GDT**: Grand dictionnaire terminologique, Office québécois de la langue française
  (vitrinelinguistique.oqlf.gouv.qc.ca)
- **TERMIUM**: TERMIUM Plus, Government of Canada termbank (btb.termiumplus.gc.ca)
- **Alliance**: the French user docs of the Digital Research Alliance of Canada /
  Calcul Québec (docs.alliancecan.ca/wiki/Running_jobs/fr), as real Québec HPC usage
- French Wikipedia, French theses and papers where the termbanks have nothing

Legend: ✅ confirmed · ✏️ change recommended · ❓ no source settles it; ask a reviewer

## Changes recommended

Applied in December 2026, except *demandes de fusion*: "pull request" stays, as the
universal term (Joey's call). The French CV went to 9.8pt to stay on one page.

| Term now | Where | Recommended | Evidence |
|---|---|---|---|
| cluster (HPC) | site ×7, CV ×2 | **grappe** (de calcul) | GDT: *grappe de serveurs* is the privileged term for "cluster". Alliance FR docs: "grappe" 15 times, "cluster" 0. Keep "clusters" in *multidiffusion TMA entre clusters*: that is NVIDIA's name for thread-block clusters. |
| wait-free | CV (bare), site (in parentheses after *sans attente*) | **sans attente** | No termbank entry. French CS literature uses *sans attente* (wait-free) next to *sans verrou* (lock-free): Fejoz & Merz, AFADL 2007; Inria HAL inria-00577736 keywords; a 2016 Bordeaux thesis on *objets concurrents sans attente*. "libre d'attente": no attestation found. |
| cœurs tensoriels (CV), cœurs tenseurs (site) | both | **cœurs Tensor** (same on both) | Not in GDT or TERMIUM. NVIDIA's own French pages say *cœurs Tensor*; it is a product name. The two documents currently disagree. |
| 54 pull requests en amont | site stats | **54 demandes de fusion en amont** | GDT: *demande de fusion* (pull request), informatique. |
| Moteur WebGL2 | CV | **Moteur de rendu WebGL2** | GDT: *moteur de rendu* (renderer). The site already says *moteur de rendu*. Costs 9 characters on a full line. |
| tests par propriétés (CV), tests basés sur les propriétés (site) | both | pick one; **tests basés sur les propriétés** is the form found in French usage | No termbank entry. The two documents currently disagree. |
| h-GPU (CV), heures-GPU (site) | both | **heures-GPU** if it fits | Consistency with *jours-CPU*. |

## Confirmed

| Term | Source |
|---|---|
| ordonnanceur / ordonnancés (scheduler) | GDT, TERMIUM |
| coordonnateur | GDT (Québec form; *coordinateur* is the France form) |
| sans état (stateless) | GDT |
| tolérance aux pannes | GDT, TERMIUM |
| points de reprise (checkpoints) | GDT lists *point de reprise* and *point de contrôle* as privileged; Alliance uses *point de contrôle*. Either is fine. |
| goulot d'étranglement | GDT (informatique), TERMIUM |
| charge de travail | GDT, TERMIUM |
| fil d'exécution (thread) | GDT; also recommended in France |
| rastérisation | GDT: *tramage* and *rastérisation* are both privileged |
| multidiffusion (multicast) | TERMIUM |
| panoramique (panning) | GDT |
| table de hachage | TERMIUM |
| élimination de Gauss | TERMIUM; French Wikipedia |
| corps finis | TERMIUM (*corps de Galois* also listed) |
| trie | French Wikipedia (*un trie*, or *arbre préfixe*) |
| inversion de priorité | French Wikipedia |
| comportement indéfini | Standard in French C/C++ teaching material; not in the termbanks |
| génériques const | French tech press (next.ink, Rust 1.50 coverage) |
| en amont (upstream) | GDT has it in other fields; standard in French git usage |
| mise à jour à chaud | GDT has *remplacement à chaud* (hot swap); *à chaud* is the usual pattern |
| chargé de cours (instructor of record) | GDT: *chargé de cours* = university lecturer without professorial status |
| à la fine pointe (state of the art) | TERMIUM |
| suite spectrale d'Adams | Douady, *La suite spectrale d'Adams*, Séminaire Henri Cartan 11 (1958–59) |
| bigèbre | Loday (several papers); French Wikipedia (*bialgèbre ou bigèbre*) |
| groupes d'homotopie stables des sphères | French Wikipedia (*Groupes d'homotopie des sphères*) |
| résolution minimale | Standard (e.g. Comptes Rendus papers on the Steenrod algebra) |

## For a reviewer

These have no source either way. A French-speaking topologist or HPC person can settle
them in a few minutes.

1. **degré** for stem. Chosen by Joey; no modern French text on Adams charts was found
   using either *degré* or *tige*. Ask: "Would you say *jusqu'au degré 400* for t − s?"
2. **travailleurs** for workers (site). GDT only has the person sense. Alternatives:
   *processus de travail*, *nœuds de travail*, or keep *travailleurs*.
3. **micronoyau** for the AVX-512 microkernel. GDT and TERMIUM only have the
   operating-system sense. In BLAS jargon, French speakers may just say *micro-kernel*.
4. **charge de référence** for the benchmark workload. GDT gives *test de performance*
   for benchmark; *charge de test* is another option.
5. **intrinsèques SIMD**, **swizzle**, **warp**, **GEMM**, **TMA**: left as jargon, which is
   normal in French GPU writing. Worth a glance only.
6. **bidegré**, **page E₂**, **2-primaire**, **homotopie motivique**: standard calques;
   worth a glance only.

## Sources

- GDT, *grappe de serveurs*: https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/8367963/grappe-de-serveurs
- Alliance, *Exécuter des tâches*: https://docs.alliancecan.ca/wiki/Running_jobs/fr
- NVIDIA, *Cœurs Tensor NVIDIA*: https://www.nvidia.com/fr-fr/data-center/tensorcore/
- Inria, *On the Implementation of Concurrent Objects*: https://hal.archives-ouvertes.fr/inria-00577736
- Bordeaux thesis record: https://oskar-bordeaux.fr/handle/20.500.12278/5463
- Fejoz & Merz, AFADL 2007 (lock-free/wait-free in French): https://core.ac.uk/download/50371303.pdf
- Douady, Séminaire Henri Cartan: https://www.numdam.org/item/SHC_1958-1959__11_2_A9_0.pdf
- Loday, bigèbres généralisées: https://arxiv.org/pdf/math/0611885
- French Wikipedia: *Bialgèbre*, *Rastérisation*, *Inversion de priorité*, *Trie (informatique)*,
  *Élimination de Gauss-Jordan*, *Groupes d'homotopie des sphères*
- next.ink on Rust 1.50 and const generics: https://next.ink/brief-article/rust-passe-en-version-1-50-0-et-poursuit-sa-route-vers-des-const-stables/
