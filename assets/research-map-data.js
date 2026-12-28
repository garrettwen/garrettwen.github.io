// Public research records, keyed by map node. Each bilingual field uses English|Chinese.
export default {
  "topics": [
    {
      "color": "#2259a2",
      "name": "AI Theory & High-Dimensional Probability|AI 理论与高维概率",
      "q": "Why does AI theory need high-dimensional probability?|为什么研究 AI 理论需要高维概率？",
      "txt": "Modern AI systems are intrinsically high-dimensional. In practice, model size, sample size and training time often grow together. How do their relative rates of growth affect what a model learns?\n\nI use high-dimensional probability and statistics to study learning mechanisms that we can miss if we hold the dimension fixed or take the infinite-width limit first.|现代 AI 系统本身就是高维的。在实际训练中，模型规模、样本量和训练时间往往一起增长。它们的相对增长速度如何影响模型学到的内容？\n\n我用高维概率和高维统计研究在固定维数或先取无限宽极限时可能被忽略的学习机制。",
      "ids": [
        "transfer",
        "iclr",
        "hild",
        "spins",
        "features",
        "ellipsoids",
        "feedback"
      ],
      "brief": "Modern AI systems are intrinsically high-dimensional. In practice, model size, sample size and training time often grow together. How do their relative rates of growth affect what a model learns?|现代 AI 系统本身就是高维的。在实际训练中，模型规模、样本量和训练时间往往一起增长。它们的相对增长速度如何影响模型学到的内容？"
    },
    {
      "color": "#ac4532",
      "name": "AI Safety|AI 安全",
      "q": "How can we tell where a text came from?|我们如何判断文本的来源？",
      "txt": "As AI systems become more capable, it gets harder to tell who or what wrote a passage. In science and education, how can we establish the provenance of a text without limiting the variety of responses a language model can give?\n\nWhat can we reliably infer about the role of AI in a document, especially when people and AI write together? OpenAI uses our watermark, textGrain, for eligible ChatGPT and Codex text outputs in the EU.|随着 AI 能力的提升，一段文字出自谁手变得更难判断。在科研和教育中，我们如何在不限制语言模型回答多样性的前提下，追溯文本来源？\n\n我们能从一篇文档中可靠地推断出 AI 参与创作的哪些信息，尤其是在人与 AI 共同写作时？我们研发的 textGrain 已由 OpenAI 用于欧盟范围内符合条件的 ChatGPT 和 Codex 文本输出。",
      "ids": [
        "grain",
        "collisions",
        "hybrid"
      ],
      "brief": "As AI systems become more capable, it gets harder to tell who or what wrote a passage. In science and education, how can we establish the provenance of a text without limiting the variety of responses a language model can give?|随着 AI 能力的提升，一段文字出自谁手变得更难判断。在科研和教育中，我们如何在不限制语言模型回答多样性的前提下，追溯文本来源？"
    },
    {
      "color": "#926018",
      "name": "Mechanism Design & Human–AI Collaboration|机制设计与人机协作",
      "q": "How should we choose research questions and evaluate the answers?|我们如何选择研究问题、评价研究成果？",
      "txt": "As AI makes it easier to solve difficult problems, deciding which questions are worth asking becomes more important. And as the number of papers grows, how can peer review keep up?\n\nI study how people and AI can develop research questions together, and how to design peer review mechanisms that encourage authors to report their own assessments honestly.|当 AI 让求解难题变得更容易，判断哪些问题值得研究就更重要了。与此同时，论文数量不断增长，同行评审如何跟上？\n\n我研究人和 AI 如何共同提出并改进研究问题，以及如何设计评审机制，鼓励作者如实报告自己对所做工作的判断。",
      "ids": [
        "prize",
        "rank",
        "after"
      ],
      "brief": "As AI makes it easier to solve difficult problems, deciding which questions are worth asking becomes more important. And as the number of papers grows, how can peer review keep up?|当 AI 让求解难题变得更容易，判断哪些问题值得研究就更重要了。与此同时，论文数量不断增长，同行评审如何跟上？"
    },
    {
      "name": "Earlier work: Data Structures|早期工作：数据结构",
      "color": "#526679",
      "ids": [
        "periodic",
        "bloom"
      ],
      "txt": "My early work studied how to spot periodic events and answer membership queries without keeping a full record of the stream.|早期工作研究怎样在不保存全部数据的条件下发现周期性事件，并判断某个元素是否出现过。"
    }
  ],
  "works": {
    "transfer": {
      "ref": "P6",
      "title": "On fast hyperparameter transfer across width and training horizon",
      "link": "https://arxiv.org/abs/2612.01449",
      "authors": "G. G. Wen, A. Bietti, N. Ghosh, T. Misiakiewicz, D. Wu.",
      "more": [
        [
          "ICLR 2027",
          "ICLR 2027",
          "https://openreview.net/forum?id=Evc3M1OkuC"
        ],
        [
          "HiLD 2026",
          "HiLD 2026",
          "https://openreview.net/forum?id=WMHm9bkItE"
        ]
      ],
      "g": 0,
      "id": "transfer",
      "name": "Foundations of Hyperparameter Transfer|超参数迁移的理论基础",
      "q": "When does tuning a smaller model save compute?|在小模型上调参，什么时候能省算力？",
      "txt": "At a fixed number of training steps, we prove a second-order Tensor Program theorem. For fully connected polynomial networks in μP, both loss and optimal hyperparameters fluctuate on the scale 1/√n at width n. A wider model need not have a lower tuned loss.\n\nWe therefore let width and training time grow together in a power-law random features model. For population GD, we give necessary and sufficient spectral conditions under which transfer gives a faster rate of convergence than direct grid search at the same compute budget.\n\nFor online SGD, we study the loss of a single run. With noiseless labels, we show when rescaled loss curves at different widths coincide in the limit. With noisy labels and a fixed batch size, a constant learning rate can leave large fluctuations even at its optimum. We identify a regime where polynomial decay restores fast transfer. The optimal peak shrinks with the training horizon, but its normalized value transfers.|训练步数固定时，我们证明了二阶 Tensor Program 定理。对采用 μP 参数化、激活函数为多项式的全连接网络，损失和最优超参数的波动量级为 1/√n，其中 n 是宽度。较宽的模型调参后，损失未必更低。\n\n为此，我们在幂律随机特征模型中让宽度与训练步数共同增长。对总体梯度下降（GD），我们给出了充要谱条件，刻画在相同计算预算下，迁移何时比直接网格搜索取得更快的收敛速率。\n\n对在线 SGD，我们分析单次训练的损失。标签无噪声时，不同规模的损失曲线经适当缩放可收敛到同一条曲线。有标签噪声且批量大小固定时，即使选取最优的常数学习率，损失的相对波动也可能不消失。我们证明，在一定条件下，多项式衰减能恢复快速迁移：先在小模型上调峰值，再按更长的训练步数换算，而不是照搬原值。",
      "tag": "Full preprint · 2026|完整预印本 · 2026",
      "brief": "We study when tuning a smaller model saves compute for GD and online SGD. With noisy labels, the normalized peak learning rate can transfer even when the peak itself changes.|我们研究 GD 和在线 SGD 在小模型上调参何时能省算力。对有标签噪声的 SGD，即使最优峰值学习率发生变化，归一化后的峰值仍可能快速迁移。"
    },
    "features": {
      "ref": "P2",
      "title": "When does Gaussian equivalence fail and how to fix it: Non-universal behavior of random features with quadratic scaling",
      "link": "https://arxiv.org/abs/2512.03325",
      "authors": "G. G. Wen, H. Hu, Y. M. Lu, Z. Fan, T. Misiakiewicz.",
      "g": 0,
      "id": "features",
      "name": "Non-universality of ERM|ERM 的非普适性",
      "q": "When does Gaussian equivalence fail for empirical risk minimization?|经验风险最小化中的高斯等价何时失效？",
      "txt": "When the sample size and number of random features both grow quadratically with dimension, empirical risk minimization (ERM) can exploit information about a low-dimensional target that the usual Gaussian replacement discards. We construct a conditional Gaussian equivalent that retains a low-dimensional non-Gaussian component and derive the limiting training and test errors.|当样本数和随机特征数都按维数的平方增长时，经验风险最小化（ERM）能利用低维目标函数的部分信息，而通常的高斯替换会丢掉这些信息。我们保留一个低维非高斯成分，构造条件高斯等价模型，推导出训练和测试误差的极限。",
      "tag": "Submitted to Mathematical Statistics and Learning|已投稿至 Mathematical Statistics and Learning",
      "brief": "When fitting random features, empirical risk minimization (ERM) can use information a Gaussian approximation discards. Retaining a low-dimensional non-Gaussian component recovers the limiting errors.|拟合随机特征模型时，经验风险最小化（ERM）能利用高斯近似丢掉的信息。保留一个低维非高斯成分，就能恢复训练和测试误差的正确极限。"
    },
    "ellipsoids": {
      "ref": "P4",
      "title": "The sharp SAT/UNSAT phase transition in random ellipsoid fitting",
      "link": "https://arxiv.org/abs/2608.10184",
      "authors": "T. Misiakiewicz, G. G. Wen.",
      "g": 0,
      "id": "ellipsoids",
      "name": "Ellipsoid Fitting|椭球拟合",
      "q": "How many random points fit on one ellipsoid?|同一个椭球面能穿过多少个随机点？",
      "txt": "We prove the conjecture of Saunderson, Parrilo and Willsky for n independent standard Gaussian points in d dimensions. If n/d² stays bounded away from 1/4 on the lower side, a well-conditioned ellipsoid centered at the origin passes through all the points with high probability. Above 1/4 by a fixed margin, even an unrestricted positive semidefinite fit fails with high probability.|我们证明了 Saunderson、Parrilo 和 Willsky 的猜想。给定 n 个 d 维独立标准高斯点，若 n/d² 比 1/4 至少小一个正常数，则以高概率存在条件数有界、中心在原点的椭球面穿过所有点。若比 1/4 至少大一个正常数，则即使允许任意半正定矩阵，以高概率也无法精确拟合。",
      "tag": "Submitted to The Annals of Probability|已投稿至 The Annals of Probability",
      "brief": "We prove the conjectured threshold of d²/4 for fitting a centered ellipsoid through independent Gaussian points in d dimensions.|对 d 维独立标准高斯点，我们证明了中心在原点的椭球面精确拟合的阈值猜想：n/d² 的临界值为 1/4。"
    },
    "spins": {
      "ref": "P3",
      "title": "Dynamical mean-field limit and replica-symmetric free energy for the orthogonally-invariant SK model",
      "link": "https://arxiv.org/abs/2607.10102",
      "authors": "Z. Fan, T. Misiakiewicz, L. Wang, G. G. Wen.",
      "g": 0,
      "id": "spins",
      "name": "Dynamical Mean-Field Theory|动力学平均场理论",
      "q": "How do spin dynamics determine the free energy?|怎样从自旋动力学得到自由能？",
      "txt": "For diffusions coupled through a matrix with Haar-distributed eigenvectors, we prove that the empirical distribution of trajectories converges to the law of a generalized Langevin equation. The spectrum determines how past states enter the equation through its free cumulants. For the orthogonally invariant SK model, we use the long-time dynamics to derive the replica-symmetric free energy under an explicit high-temperature condition.|当相互作用矩阵的特征向量服从 Haar 分布时，我们证明耦合扩散过程的轨迹经验分布收敛到一个广义朗之万方程的解的分布。谱分布的自由累积量通过记忆项影响动力学。对正交不变 SK 模型，我们分析长时间动力学，在明确的高温条件下得到副本对称自由能。",
      "tag": "Submitted to The Annals of Probability|已投稿至 The Annals of Probability",
      "brief": "For the orthogonally invariant SK model, we derive the limiting dynamics of a single coordinate and use them to obtain the replica-symmetric free energy at high temperature.|对正交不变 SK 模型，我们推导单个坐标的极限动力学，并由此得到高温下的副本对称自由能。"
    },
    "grain": {
      "ref": "P7",
      "title": "textGrain: Entropy-Calibrated Watermarking for Language Model Text",
      "link": "https://arxiv.org/abs/2612.12290",
      "authors": "X. Li, G. Wen, X. Chen, Q. Long, J. Bai, A. Jain, F. Joly, M. Lam, V. Snyder-Graf, Q. Song, M. Zhu, W. Su.",
      "more": [
        [
          "OpenAI deployment",
          "OpenAI 部署公告",
          "https://openai.com/index/eu-text-provenance/"
        ],
        [
          "Code",
          "代码",
          "https://github.com/openai/textgrain"
        ],
        [
          "OpenAI report",
          "OpenAI 早期报告",
          "https://cdn.openai.com/pdf/e9508624-d767-41b6-a26d-e34ca798ada6/textgrain-entropy-calibrated-watermarking-for-language-model-text.pdf"
        ]
      ],
      "g": 1,
      "id": "grain",
      "name": "textGrain: OpenAI’s Text Watermark|textGrain：OpenAI 文本水印",
      "q": "How does OpenAI watermark text while preserving diversity?|OpenAI 如何给文本加水印，同时保留生成多样性？",
      "txt": "OpenAI uses textGrain to watermark eligible ChatGPT and Codex text outputs in the European Union. API customers worldwide can opt in for select models.\n\nHow much randomness should we use to make a watermark detectable? We set a budget at each position as a fraction of the model’s next-token entropy. Using entropy-regularized optimal transport, we couple the token to keyed randomness while preserving its distribution averaged over keys. Varying the budget lets us trade detection power against diversity across generations.|在欧盟，OpenAI 已用 textGrain 为符合条件的 ChatGPT 和 Codex 文本输出添加水印。全球 API 客户也可以在部分模型上选择启用。\n\n为了让水印可被检出，采样时需要牺牲多少随机性？我们按每个位置原有的下一词元分布的熵，设定允许减少的比例。通过熵正则化最优传输，我们把词元与密钥产生的随机量耦合，同时保持对密钥取平均后的词元分布不变。调节这一比例，就可以在检出能力和多次生成的多样性之间取舍。",
      "tag": "arXiv · 2026",
      "brief": "OpenAI uses textGrain to watermark eligible ChatGPT and Codex text outputs in the EU. We use an entropy budget to balance detection power and diversity.|在欧盟，OpenAI 已用 textGrain 为符合条件的 ChatGPT 和 Codex 文本输出添加水印。我们用熵预算平衡水印检出能力和生成多样性。"
    },
    "collisions": {
      "ref": "P1",
      "title": "Optimal Detection for Language Watermarks with Pseudorandom Collision",
      "link": "https://arxiv.org/abs/2510.22007",
      "authors": "T. Tony Cai, X. Li, Q. Long, W. J. Su, G. G. Wen.",
      "g": 1,
      "id": "collisions",
      "name": "Watermark Detection with Repetition|重复语境下的水印检测",
      "q": "Does a repeated phrase count as fresh evidence?|重复出现的句子，能算多份独立证据吗？",
      "txt": "A repeated context can make several watermark statistics depend on the same random draw. We identify the smallest groups that can be treated as independent and account for dependence within each group. For Gumbel-max and inverse-transform watermarks, we derive closed-form minimax detection rules and explain when dropping repeats improves detection power at a controlled false positive rate.|语境重复时，多个水印统计量可能依赖同一次伪随机抽样。我们把统计量划分为彼此独立的最小单元，保留单元内的依赖。对 Gumbel-max 和逆变换水印，我们给出极小极大最优检测规则的显式表达，解释在控制误报率时，去掉重复统计量为何常能提高检出能力。",
      "tag": "arXiv · 2025",
      "brief": "Repeated contexts can reuse the same pseudorandom values. We derive optimal detection rules for two watermarks when this happens.|重复语境可能复用同一组伪随机数。我们针对两类水印推导了这种情形下的最优检测规则。"
    },
    "hybrid": {
      "ref": "P5",
      "title": "Optimal Estimation of Watermark Proportions in Hybrid AI-Human Texts",
      "link": "https://arxiv.org/abs/2506.22343",
      "authors": "X. Li, G. Wen, W. He, J. Wu, Q. Long, W. J. Su.",
      "g": 1,
      "id": "hybrid",
      "name": "Watermark Proportion Estimation|水印占比估计",
      "q": "How much of a mixed document is watermarked?|一篇混合文档中，有多少内容带水印？",
      "txt": "For some watermarking schemes, two different proportions yield the same distribution of detection statistics. For schemes with continuous pivotal statistics, we prove identifiability under mild conditions and construct estimators that attain the minimax rate among estimators based on these statistics.|对某些水印方案，两个不同的水印比例可以产生相同的检测统计量分布。对使用连续枢轴统计量的另一类方案，我们在温和条件下证明比例可识别，并构造估计量，在所有基于这些统计量的估计方法中达到极小极大最优速率。",
      "tag": "JASA · Minor revision|JASA · 小修",
      "brief": "In a mix of human writing and watermarked AI text, can we estimate the watermarked share? We show when this is possible and how accurately it can be done.|人写的内容和带水印的 AI 文本混在一起时，能否估计其中带水印的比例？我们给出可识别的条件和最优估计速率。"
    },
    "after": {
      "ref": "P8",
      "title": "Can AI Propose Interesting Research Questions?",
      "link": "https://after42.org/research/can-ai-propose-interesting-research-questions/",
      "authors": "Core team: Fan Nie, Zihao Wang, Kaiyue Wen, Garrett Wen, Zhaozi Wang, Hai-Yang Wang, Denny Wu, Theodor Misiakiewicz, Joan Bruna, James Zou, Andrea Montanari, Percy Liang.",
      "more": [
        [
          "After42",
          "After42",
          "https://after42.org/"
        ]
      ],
      "g": 2,
      "id": "after",
      "name": "AI-Generated Research Questions|AI 生成研究问题",
      "q": "Can AI propose interesting research questions?|AI 能提出有意思的研究问题吗？",
      "txt": "As part of the After42 core team, I studied whether AI can propose questions worth pursuing. Given a broad goal, our system refines its questions by trying to solve them. Across mathematics, statistics, theoretical computer science and physics, 29 experts judged 45 of the 135 final questions interesting. Results varied widely across subfields.|作为 After42 核心团队的一员，我参与研究 AI 能否提出值得探索的问题。系统从一个宽泛目标出发，尝试解题，再据此修改问题。数学、统计学、理论计算机科学和物理学的 29 位专家评估了最终的 135 个问题，认为其中 45 个有意思。不同子领域的结果差异很大。",
      "tag": "After42 · Research blog · 2026|After42 · 研究博客 · 2026",
      "brief": "In After42, 29 experts judged 45 of 135 AI-generated research questions interesting. The results varied widely by subfield.|在 After42 中，29 位专家评估了 AI 提出的 135 个研究问题，认为其中 45 个有意思。不同子领域的结果差异很大。",
      "contributors": "Shuangping Li, Puheng Li, Rui Sun, Renyuan Ma, Sheng Xu, Yiran Zhang, Hugo Latourelle-Vigeant, Ruixiao Wang, Linjun Zhang, Yijun Dong, Mingwei Yang, Alberto Bietti, Anupam Gupta, Tianhao Wang, Theo McKenzie, Shuzhe Zeng, Yanbei Chen, Alexander Philippov, Elias Roland Most, Xiang Li, Juno Kim."
    },
    "rank": {
      "ref": "J2",
      "title": "Self-rankings as a predictor of scientific impact beyond peer review",
      "link": "https://doi.org/10.1038/s43588-026-01039-0",
      "authors": "B. Su, N. Collina, G. Wen, D. Li, K. Cho, J. Fan, B. Zhao, W. Su.",
      "g": 2,
      "id": "rank",
      "name": "Author Rankings & Citations|作者排序与论文引用",
      "q": "Do authors’ rankings predict citations beyond peer review?|已知评审分数，作者排序还能帮助预测引用次数吗？",
      "txt": "Before review, 1,342 researchers ranked their own submissions to ICML 2023. The rankings covered 2,592 papers. Authors’ top-ranked papers received about twice as many citations as their bottom-ranked papers. We observed this pattern among both accepted and rejected submissions. Self-rankings added predictive information beyond review scores.|ICML 2023 评审开始前，1,342 名研究者给自己的投稿排序，涉及 2,592 篇论文。作者排在首位的论文，后续引用次数约为末位的两倍。在录用和拒稿的论文中都能看到这一现象。即使已知评审分数，作者排序仍能为预测引用次数提供额外信息。",
      "tag": "Nature Computational Science · 2026",
      "brief": "At ICML 2023, authors’ rankings of their own submissions predicted later citation counts better than peer-review scores did.|在 ICML 2023，作者给自己投稿的排序比评审分数更能预测后续引用次数。"
    },
    "prize": {
      "ref": "J3",
      "title": "Recommending Best Paper Awards for ML/AI Conferences via the Isotonic Mechanism",
      "link": "https://www.jmlr.org/papers/v27/26-0182.html",
      "authors": "G. G. Wen, B. Su, N. Collina, Z. Deng, W. Su.",
      "g": 2,
      "id": "prize",
      "name": "Peer Review for Best Paper Awards|最佳论文评选机制",
      "q": "Can authors help identify the best papers without an incentive to misrank their work?|怎样让作者参与最佳论文评选，又没有动机歪曲自己的排序？",
      "txt": "We ask authors to rank their own submissions. The Isotonic Mechanism adjusts review scores to respect these rankings, and we use the adjusted scores to recommend papers for awards. Under exchangeable review noise, when each author has one nomination, truthful ranking maximizes expected utility for any nondecreasing utility of the top adjusted score. Convexity is not required.|我们请作者给自己的投稿排序，利用保序机制校正评审分数，使分数符合作者报告的次序，再据此推荐获奖候选论文。若评审噪声可交换，每位作者只有一个提名名额，则只要效用随最高校正分数非递减，如实排序就能最大化期望效用，无须假设效用函数为凸。",
      "tag": "JMLR 27(265), 1–42 · 2026",
      "brief": "We use authors’ rankings to adjust review scores. With one award nomination per author, truthful ranking can be optimal even without convex utility.|我们用作者自排序校正评审分数。每位作者只有一个提名名额时，即使效用函数不凸，如实排序也可以是最优策略。",
      "more": [
        [
          "arXiv",
          "arXiv",
          "https://arxiv.org/abs/2601.15249"
        ]
      ]
    },
    "feedback": {
      "ref": "P9",
      "title": "Inference under Performativity: From Policy Feedback to Self-Evolving Systems",
      "link": "https://arxiv.org/abs/2611.00438",
      "authors": "T. Gao, G. G. Wen, H. Zhong, L. Lei, W. Su, Z. Deng.",
      "g": 0,
      "id": "feedback",
      "name": "Inference under Performativity|反馈下的统计推断",
      "q": "What if a prediction changes the data we see next?|当预测改变了下一批数据，还能怎样做统计推断？",
      "txt": "A policy changes behavior, so the next estimate uses data shaped by the previous one. We derive central limit theorems for repeated risk minimization and gradient descent, enabling confidence intervals under this feedback.|政策影响人的行为，下一轮估计所用的数据也就受上一轮决策影响。我们为反复进行的风险最小化和梯度下降建立中心极限定理，用来构造反馈下的置信区间。",
      "tag": "arXiv · 2026",
      "brief": "When predictions change future data, we show how to construct confidence intervals for models updated from those data.|当预测会改变后续数据时，我们研究如何为利用这些数据反复更新的模型构造置信区间。"
    },
    "bloom": {
      "ref": "J1",
      "title": "On the Evolutionary of Bloom Filter False Positives — An Information Theoretical Approach to Optimizing Bloom Filter Parameters",
      "link": "https://doi.org/10.1109/TKDE.2022.3200045",
      "authors": "G. Wen*, Z. Fan*, Z. Huang, Y. Zhou, Q. Fu, T. Yang, A. X. Liu, B. Cui.",
      "g": 3,
      "id": "bloom",
      "name": "Bloom Filter False Positives|布隆过滤器的误报",
      "q": "How do false positives evolve as a filter fills up?|布隆过滤器逐渐填满时，误报怎样变化？",
      "txt": "A Bloom filter can report that an item is present even if it was never inserted. We use an information-theoretic analysis of these errors to guide the choice of filter parameters.|即使某个元素从未插入，布隆过滤器也可能报告它存在。我们从信息论角度分析误报的变化，用它来选择过滤器的参数。",
      "tag": "IEEE TKDE 35(7), 7316–7327 · 2023",
      "brief": "Why does a Bloom filter sometimes report a match for an item it has never seen? We study how that error evolves as the filter fills up.|一个从未出现过的元素为何会被误报为出现过？我们研究过滤器逐渐填满时，误报如何变化。"
    },
    "periodic": {
      "ref": "C1",
      "title": "PeriodicSketch: Finding Periodic Items in Data Streams",
      "link": "https://doi.org/10.1109/ICDE53745.2022.00012",
      "authors": "Z. Fan, Y. Zhang, T. Yang, M. Yan, G. Wen, Y. Wu, H. Li, B. Cui.",
      "g": 3,
      "id": "periodic",
      "name": "PeriodicSketch: Recurring Events|PeriodicSketch：周期性事件检测",
      "q": "Which items keep coming back on schedule?|哪些元素会周期性地再次出现？",
      "txt": "A frequent item need not be periodic. PeriodicSketch tracks recurring items in a stream using limited memory, looking for regularity in when they return.|出现得多，未必出现得有规律。PeriodicSketch 用有限的内存寻找数据流里反复出现、时间间隔具有规律的元素。",
      "tag": "ICDE · 2022",
      "brief": "Frequent events need not be periodic. PeriodicSketch identifies items that recur at regular intervals in a stream using limited memory.|频繁出现不代表有规律。PeriodicSketch 用有限内存识别数据流中按固定间隔反复出现的元素。"
    },
    "iclr": {
      "ref": "C3",
      "id": "iclr",
      "name": "Hyperparameter Transfer across Training Horizons|超参数迁移与训练时长",
      "g": 0,
      "tag": "ICLR 2027 · Accepted|ICLR 2027 · 已录用",
      "q": "Does training longer change whether hyperparameters transfer?|训练更久会改变超参数的迁移效果吗？",
      "brief": "The ICLR paper separates a fixed number of training steps from a training horizon that grows with width.|ICLR 会议稿区分了两种情形：训练步数固定，以及训练步数随模型宽度增长。",
      "txt": "We ask when a wider model benefits from hyperparameters tuned on a smaller one. A fixed training horizon and one that grows with width lead to different answers. This conference paper covers part of the work in the full preprint.|小模型上调出的超参数在什么条件下能让更宽的模型受益？固定训练步数和让训练步数随宽度增长，会得到不同的答案。这篇会议论文对应完整预印本的部分结果。",
      "title": "On fast hyperparameter transfer under fixed and diverging time horizons",
      "link": "https://openreview.net/forum?id=Evc3M1OkuC",
      "authors": "G. Wen, A. Bietti, N. Ghosh, T. Misiakiewicz, D. Wu.",
      "more": [
        [
          "Full preprint",
          "完整预印本",
          "https://arxiv.org/abs/2612.01449"
        ],
        [
          "HiLD 2026",
          "HiLD 2026",
          "https://openreview.net/forum?id=WMHm9bkItE"
        ]
      ]
    },
    "hild": {
      "ref": "C2",
      "id": "hild",
      "name": "Learning Rate Transfer in Sketched Regression|压缩线性回归中的学习率迁移",
      "g": 0,
      "tag": "ICML HiLD 2026 · Spotlight",
      "q": "When does tuning a learning rate on a smaller sketch save compute?|在更小的压缩模型上调学习率，何时能节省算力？",
      "brief": "The HiLD paper studies when a smaller linear regression model can be used to tune the learning rate for gradient descent.|这篇 HiLD 工作坊论文研究何时能用更小的线性回归模型为梯度下降选择学习率。",
      "txt": "In sketched linear regression we study how the best learning rate for gradient descent changes with the size of the sketch. This is the preliminary workshop paper, distinct from the ICLR paper and the full preprint.|我们在压缩线性回归中研究梯度下降的最优学习率怎样随压缩维度变化。这篇早期工作坊稿与后来的 ICLR 会议论文及完整预印本分别列出。",
      "title": "Fast Learning Rate Transfer for Gradient Descent in Sketched Linear Regression",
      "link": "https://openreview.net/forum?id=WMHm9bkItE",
      "authors": "G. Wen, A. Bietti, N. Ghosh, T. Misiakiewicz, D. Wu.",
      "more": [
        [
          "Full preprint",
          "完整预印本",
          "https://arxiv.org/abs/2612.01449"
        ],
        [
          "ICLR 2027",
          "ICLR 2027",
          "https://openreview.net/forum?id=Evc3M1OkuC"
        ]
      ]
    }
  },
  "selected": [
    "transfer",
    "grain",
    "spins",
    "features",
    "prize"
  ]
};
