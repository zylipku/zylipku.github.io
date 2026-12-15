---
title: "In-context learning as a retraining-free paradigm for constitutive modeling"
collection: publications
permalink: /publication/InContext
date: 2026-10-30
venue: 'Proceedings of the National Academy of Sciences'
venue_short: 'PNAS'
venue_type: journal
journalurl: 'https://doi.org/10.1073/pnas.2620983123'
preprinturl: 'https://arxiv.org/pdf/2604.23098'
figures:
  - /publications/InContext/Figure1a.png
citation: 'Li, L., <b>Li, Z.</b>, Li, S., Zhan, K., Gao, H., Chen, C., & Yang, L. (2026). In-context learning as a retraining-free paradigm for constitutive modeling. <i>Proceedings of the National Academy of Sciences</i> 123 (44) e2620983123.'
bibtex: |
  @article{li2026incontext,
    title   = {In-context learning as a retraining-free paradigm for constitutive modeling},
    author  = {Li, Lingfeng and Li, Zhuoyuan and Li, Shun and Zhan, Kaixin and Gao, Huajian and Chen, Changqing and Yang, Liu},
    journal = {Proceedings of the National Academy of Sciences},
    volume  = {123},
    number  = {44},
    pages   = {e2620983123},
    year    = {2026},
    doi     = {10.1073/pnas.2620983123}
  }
---

Constitutive modeling is fundamental to computational solid mechanics, yet most existing approaches remain material-specific and require retraining or recalibration when materials change. Here we introduce In-Context Modeling (ICM), a retraining-free paradigm for constitutive modeling that infers constitutive behavior from physical context rather than material-specific optimization. Using hyperelasticity as a testbed, we demonstrate that ICM can be trained once on equilibrium deformation fields spanning diverse materials, geometries, and boundary conditions, enforcing physical equilibrium without stress labels. After training, the same model can be directly deployed on previously unseen hyperelastic materials without retraining. At inference, ICM treats a small set of nonuniform strain fields as physical context to generate constitutive response in a single forward pass. Numerical benchmarks and experimental validation demonstrate accurate stress prediction across out-of-distribution materials and boundary-value problems, together with substantial reductions in deployment cost compared with per-material learning approaches. These results establish in-context learning as a retraining-free paradigm for constitutive modeling, particularly valuable for heterogeneous biological tissues such as the brain, and suggest a pathway toward foundation models for computational mechanics.

