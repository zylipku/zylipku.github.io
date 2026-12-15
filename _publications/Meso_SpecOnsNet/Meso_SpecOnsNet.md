---
title: "Hypothesis-driven construction of mesoscopic dynamics"
collection: publications
permalink: /publication/Meso_SpecOnsNet
date: 2026-05-15
venue: 'arXiv'
venue_short: 'arXiv'
preprinturl: 'https://arxiv.org/pdf/2605.16211'
figures:
  - /publications/Meso_SpecOnsNet/Intro.png
citation: '<b>Li, Z.</b>, Zhu, A., & Li, Q. (2026). Hypothesis-driven construction of mesoscopic dynamics. arXiv preprint arXiv:2605.16211.'
bibtex: |
  @article{li2026hypothesis,
    title   = {Hypothesis-driven construction of mesoscopic dynamics},
    author  = {Li, Zhuoyuan and Zhu, Aiqing and Li, Qianxiao},
    journal = {arXiv preprint arXiv:2605.16211},
    year    = {2026},
    url     = {https://arxiv.org/abs/2605.16211}
  }
---

Traditional scientific modeling typically begins with fixed, instance-wise effective equations and then carries out equation-specific analysis and computation, a procedure that becomes exceptionally challenging in complex applications such as multiscale systems. We propose an alternative paradigm by learning mesoscopic dynamics within a mathematically constrained hypothesis class. Building upon a generalized Onsager principle, we introduce a unified framework encompassing both dissipative and conservative mesoscopic dynamics. We establish uniform and a priori theoretical guarantees, including global well-posedness, asymptotic stability, unique factorization identifiability, and discrete energy dissipation, applicable to all spatio-temporal evolution equations within this hypothesis class prior to all learning stages. Data from each problem instance is then used to guide the identification of members within our hypothesis class, giving rise to accurate, robust and interpretable dynamical models. We empirically validate this framework on both data from continuum PDE models as a check, and on data arising from microscopic chain models for which exact meso-scale models are unknown. The proposed approach not only acts as an effective dynamics learner, but also offers vital interpretable diagnostics of the underlying physics.

