---
title: "Instrumental Transfer Learning for Solution Operators"
collection: publications
permalink: /publication/TransferLearning
# excerpt: 'This paper is about the number 1. The number 2 is left for future work.'
date: 2026-10-30
# venue: 'Journal 1'
venue: 'arXiv'
venue_short: 'arXiv'
preprinturl: 'https://arxiv.org/pdf/2610.41262'
citation: 'Li, T., <b>Li, Z.</b>, & Tan, R. (2026). Instrumental Transfer Learning for Solution Operators. arXiv preprint arXiv:2610.41262.'
# citation: 'Your Name, You. (2009). &quot;Paper Title Number 1.&quot; <i>Journal 1</i>. 1(1).'
---

Data-driven learning for the solution operator of a differential equation has broad scientific importance, but observations from a target system are often scarce and costly to collect. Related source systems may provide abundant observations under similar physical conditions, whereas even small changes in the governing equation can induce complex changes in the solution operator, making naive data pooling ineffective. We propose a structured transfer learning method that accounts for unknown sparse differences in the governing equations from a known library of candidate terms. Using the resolvent identity and a whitened instrumental variable approach, we construct unbiased source estimating equations for the target operator. Building on these equations, we develop a three-stage estimator that consists of a target-only ridge pilot, source-wise sparse calibration, and a projected refit designed to remove the leading calibration error inherited from the pilot. An iterative recalibration scheme further reduces the remaining error. We establish non-asymptotic prediction bounds showing when transfer achieves the pooled all-source rate, together with minimax lower bounds that characterize both rate optimality and fundamental identifiability limits under common shifts. Simulations and an electronic band-pass filter application demonstrate clear gains over target-only learning, naive pooling and existing transfer methods.
<!-- Recommended citation: Your Name, You. (2009). "Paper Title Number 1." <i>Journal 1</i>. 1(1). -->