---
title: "OpenAI 自研芯片 Jalapeño 的 17.1 倍领先只出现在 4.4 秒延迟处"
date: 2026-12-16 08:00:00
updated: 2026-12-16 10:30:00
series: "2026 年 12 月 16 日热点分析"
description: "SemiAnalysis 在 12 月 14 日公布 AgentX 结果：Meta 的 Muse Spark 1.3/Open 816B 模型、FP4 精度下，Jalapeño 在约 4.4 秒 P90 延迟时每兆瓦吞吐领先 Vera Rubin NVL72 达 17.1 倍。延迟放宽到约 8 秒领先收窄到 3.21 倍，约 13 秒时剩 1.41 倍。"
cover: /images/covers/20261216-jalapeno-low-latency-efficiency.webp
cover_alt: "纸面上墨蓝色的曲线陡峭上升后趋于平缓，朱红的点标在曲线最陡处"
cover_caption: "封面插图：最陡的那一点，和整条曲线不是一回事。"
categories:
  - 芯片与算力
tags:
  - OpenAI
  - Jalapeño
  - 推理芯片
  - 英伟达
---
SemiAnalysis 在 12 月 14 日公布了 AgentX 的测试结果。头条数字来自 [InferenceX 的结果页](https://inferencex.semianalysis.com/news/2026-12-14-agentx-jalapeno-muse-spark)：在 Meta 的 Muse Spark 1.3/Open 816B 模型、FP4 精度下，OpenAI 自研芯片 Jalapeño 在 4.36 秒 P90 端到端延迟时，交付每兆瓦预配供电 2210 万 token 每秒。英伟达 Vera Rubin NVL72 在 4.39 秒时为 129 万。两者比值是 17.1。

同一批数据里，延迟放宽到约 8 秒，领先收窄到 3.21 倍。延迟约 13 秒时只剩 1.41 倍。完全不设延迟上限、只拼峰值吞吐，两者都在每兆瓦约 5600 万 token 附近，Jalapeño 用约 13 秒到达，Rubin 需要约 19 秒。

<figure class="article-figure"><img src="/images/figures/20261216-jalapeno-low-latency-efficiency.svg" alt="Jalapeño 相对 Vera Rubin NVL72 的每兆瓦吞吐领先：约 4.4 秒延迟时 17.1 倍，约 8 秒时 3.21 倍，约 13 秒时 1.41 倍" loading="lazy" decoding="async"><figcaption>数据来自 InferenceX 的 AgentX 结果，模型为 Muse Spark 1.3/Open 816B，FP4 精度。</figcaption></figure>

## Agent 负载看重延迟

AgentX 回放的是真实编码 Agent 会话：长上下文、多轮、共享前缀、子 Agent 并行，大部分请求靠 KV 缓存命中。Agent 每轮等 4 秒还是 13 秒，决定它一小时能走多少步、试多少条路。延迟在这里是生产率指标。

英伟达的 Rubin 是通用加速器，同时服务训练与大批量推理，设计点在高吞吐区。Jalapeño 只为一件事优化，在严格延迟约束下每瓦挤出多少 token。专用化换来的曲线外推是真实的工程成就，购买的是一个工作区间的优势，区间之外的表现就是 13 秒处的 1.41 倍和峰值处的打平。

机制在批处理与缓存的权衡。通用加速器靠大批量并发摊薄权重读取成本，延迟约束一收紧，批量被迫缩小，每 token 的固定开销占比上升。Agent 会话又有长上下文、每轮只新增少量 token 的特点，KV 缓存的读写带宽成为瓶颈。为这种负载设计的芯片可以把片上存储、缓存组织和调度策略对准小批量、长上下文、快响应。延迟放宽到 13 秒，通用芯片的批量重新变大，摊薄效应恢复，差距随之收窄。

## 口径里有三处要留意

分母是预配供电功率，不是实测功耗。InferenceX 按数据中心规划模型把 CPU、网络、散热都摊进每颗加速器的预配功率。比较因此更接近运营商的真实约束，机房能供多少电。比值对双方的系统配置假设也更敏感。

这是 OpenAI 自己提交的官方预览结果，SemiAnalysis 注明进一步验证后数字可能变化。模型也是 OpenAI 选的，特意选 Meta 的开源模型，意在证明芯片不是只跑自家模型的专用件。提交方选工作负载，读数时值得打折。

成本账没有随能效账一起赢。InferenceX 的[对比页](https://inferencex.semianalysis.com/compare/muse-spark-open-jalapeno-vs-vr200)在若干交互速度工作点上给出每百万 token 成本，Jalapeño 0.011 美元对 Rubin 0.010 美元，0.023 对 0.017，0.058 对 0.033。这些点上 Rubin 的单位 token 成本反而更低，因为单芯片吞吐量 Rubin 高得多，98,989 对 33,366 token 每秒每芯片。能效决定一座电厂能养多少 Agent，成本决定每个 token 卖多少钱，两者通过芯片价格、良率、利用率换算，这些数字目前都不公开。

与谷歌 TPU7x 的对照可以校准量级。InferenceX 的[每美元性能对比](https://inferencex.semianalysis.com/compare-per-dollar/muse-spark-open-jalapeno-vs-tpuv7)显示，Jalapeño 在多个交互速度点上每百万 token 成本低约 23% 到 30%，例如 326 token 每秒每用户时 0.010 对 0.013 美元。TPU 本就是专用推理芯片，Jalapeño 对它仍有成本优势，量级是两三成。

## 部署还在后面

OpenAI 与博通合作开发 Jalapeño，计划年底前开始在自有算力中部署。博通 CEO 陈福阳称量产要到 2027 年。17.1 倍现在是一个工程样品的曲线，不是产能。它的作用先于物理交付：给英伟达的定价权标一个上限，给云厂商和投资人一个推理成本将由专用芯片重定价的预期。

Rubin 的软件栈还在快速优化，低延迟区间的差距可能随推理框架成熟而收窄。英伟达也可以推出自己的低延迟专用型号回应。交互式编码 Agent、实时语音与电脑操作这类等不起的工作负载是 Jalapeño 的主场，离线批量推理、长文档处理这类等得起的负载，Rubin 的规模经济仍然占优。数据中心运营商最终会按负载分层采购。

后面看三件事。InferenceX 是否公布 Jalapeño 在其他模型和其他延迟点的完整曲线。OpenAI 年底前开始部署的实际量级，是几千颗的试点还是十万颗级的产能。英伟达 2027 年产品线是否出现面向 Agent 低延迟推理的专用型号。
