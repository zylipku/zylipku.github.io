---
title: "Training-free hydrostatic adjustment and limiters allow stable multi-year rollouts of AI weather models"
collection: publications
permalink: /publication/HADRIAN
redirect_from:
  - /publication/HYDRIAN
date: 2026-11-28
venue: 'arXiv'
venue_short: 'arXiv'
preprinturl: 'https://arxiv.org/pdf/2611.38793'
figures:
  - /publications/HADRIAN/hadrian.png
citation: 'Wang, X., Zhang, Z., Yang, J., <b>Li, Z.</b>, Yang, Y., Dong, C., Adie, J., See, S., & Mengaldo, G. (2026). Training-free hydrostatic adjustment and limiters allow stable multi-year rollouts of AI weather models. arXiv preprint arXiv:2611.38793.'
bibtex: |
  @article{wang2026training,
    title   = {Training-free hydrostatic adjustment and limiters allow stable multi-year rollouts of {AI} weather models},
    author  = {Wang, Xin and Zhang, Zinuo and Yang, Juntao and Li, Zhuoyuan and Yang, Yuxuan and Dong, Chenyu and Adie, Jeff and See, Simon and Mengaldo, Gianmarco},
    journal = {arXiv preprint arXiv:2611.38793},
    year    = {2026},
    url     = {https://arxiv.org/abs/2611.38793}
  }
---

Artificial intelligence (AI) weather models now match or exceed state-of-the-art numerical weather prediction at medium range. Rolling these models out over months or years would extend their use to subseasonal-to-seasonal and climate prediction, but several become unstable during long rollouts. Here we show that in FourCastNet 3 (FCN3) hydrostatic imbalance among the model's own predicted variables, largest in the tropical lower stratosphere, precedes rollout failure. We use this information to activate HADRIAN, a training-free physical corrector that leaves the model weights and its medium-range forecasts unchanged. HADRIAN passes predictions through untouched until the hydrostatic residual exceeds a fixed threshold, then restores hydrostatic balance and applies targeted corrections to the tropical stratospheric wind and near-surface temperature before each state is fed back. All 40 corrected FCN3 members initialized in 2021 and 2023 remain stable for two years, whereas all 40 of their uncorrected controls fail before the end of the second year. Over the two years, the corrected rollouts are on average 0.14K (2021 initializations) and 0.44K (2023 initializations) colder than ERA5 in global-mean 2-m temperature and retain 93--97% of its storm-track variance. In preliminary adaptations to five other models, each tested in a single rollout with targeted corrections matched to it, HADRIAN restores polar temperature cycles in GraphCast and, for about 20 months, in GenCast, reduces the cold biases of Aurora and suppresses the late Antarctic warming of AIFS, but does not stabilize FuXi. In released AI weather models, long-rollout failures that originate in hydrostatic imbalance can thus be anticipated from the models' own predictions and contained at inference time.

