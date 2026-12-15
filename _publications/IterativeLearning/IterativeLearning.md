---
title: "Spend Wisely: Maximizing Post-Training Gains in Iterative Synthetic Data Bootstrapping"
collection: publications
permalink: /publication/IterativeLearning
date: 2025-09-18
venue: 'Advances in Neural Information Processing Systems'
venue_short: 'NeurIPS'
venue_type: conference
conferenceurl: 'https://neurips.cc/virtual/2025/loc/san-diego/poster/117235'
preprinturl: 'https://arxiv.org/pdf/2501.18962'
figures:
  - /publications/IterativeLearning/Iterative.drawio.png
citation: 'Yang, P., Feng, Y., Chen, Z., Wu, Y., & <b>Li, Z.</b> (2025). Spend Wisely: Maximizing Post-Training Gains in Iterative Synthetic Data Bootstrapping. in <i>Advances in Neural Information Processing Systems</i>, <b>38</b>.'
bibtex: |
  @inproceedings{yang2025spend,
    title     = {Spend Wisely: Maximizing Post-Training Gains in Iterative Synthetic Data Bootstrapping},
    author    = {Yang, Pu and Feng, Yunzhen and Chen, Ziyuan and Wu, Yuhang and Li, Zhuoyuan},
    booktitle = {Advances in Neural Information Processing Systems},
    volume    = {38},
    pages     = {158602--158639},
    year      = {2025},
    doi       = {10.52202/085713-5299}
  }
---

Modern foundation models often undergo iterative "bootstrapping" in their post-training phase: a model generates synthetic data, an external verifier filters out low-quality samples, and the high-quality subset is used for further fine-tuning. Over multiple iterations, the model's performance improves—raising a crucial question: how should the total budget on generation and training be allocated across iterations to maximize final performance? In this work, we develop a theoretical framework to analyze budget allocation strategies. Specifically, we show that constant policies fail to converge with high probability, while increasing policies—particularly exponential growth policies—exhibit significant theoretical advantages. Experiments on image denoising with diffusion probabilistic models and math reasoning with large language models show that both exponential and polynomial growth policies consistently outperform constant approaches, with exponential policies often providing more stable performance.

