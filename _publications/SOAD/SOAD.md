---
title: "State-observation augmented diffusion model for nonlinear assimilation with unknown dynamics"
collection: publications
permalink: /publication/SOAD
date: 2025-07-15
venue: 'Journal of Computational Physics'
venue_short: 'JCP'
venue_type: journal
journalurl: 'https://doi.org/10.1016/j.jcp.2025.114240'
preprinturl: 'https://arxiv.org/abs/2407.21314'
figures:
  - /publications/SOAD/SOADarchitecture.jpg
citation: '<b>Li, Z.</b>, Dong, B., & Zhang, P. (2025). State-observation augmented diffusion model for nonlinear assimilation with unknown dynamics. <i>Journal of Computational Physics</i>, 539, 114240.'
bibtex: |
  @article{li2025state,
    title   = {State-observation augmented diffusion model for nonlinear assimilation with unknown dynamics},
    author  = {Li, Zhuoyuan and Dong, Bin and Zhang, Pingwen},
    journal = {Journal of Computational Physics},
    volume  = {539},
    pages   = {114240},
    year    = {2025},
    doi     = {10.1016/j.jcp.2025.114240}
  }
---

Data assimilation has become a crucial technique aiming to combine physical models with observational data to estimate state variables. Traditional assimilation algorithms often face challenges of high nonlinearity brought by both the physical and observational models. In this work, we propose a novel data-driven assimilation algorithm based on generative models to address such concerns. Our State-Observation Augmented Diffusion (SOAD) model is designed to handle nonlinear physical and observational models more effectively. The marginal posterior associated with SOAD has been derived and then proved to match the real posterior under mild assumptions, which shows theoretical superiority over previous score-based assimilation works. Experimental results also indicate that our SOAD model may offer improved accuracy over existing data-driven methods.
