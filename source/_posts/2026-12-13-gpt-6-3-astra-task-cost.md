---
title: "OpenAI 发布 GPT-6.3 Astra，API 价格不变，卖点换成每任务成本"
date: 2026-12-13 08:00:00
updated: 2026-12-13 08:00:00
featured: false
series: "2026 年 12 月 13 日热点分析"
description: "GPT-6.3 Astra 在 12 月 11 日发布，API 价格与上一代相同。Terminal-Bench 4.1 上 67.3% 的成绩每任务花 4.40 美元，约为 Claude Fable 5.2 的十分之一。持久模式可让单个请求独立工作数小时到超过一天。"
cover: /images/covers/20261213-gpt-6-3-astra-task-cost.webp
cover_alt: "纸面上一条墨蓝长线绕了几圈后继续向前，朱红小点标在绕圈的中心"
cover_caption: "封面插图：代码绘制。任务跑得越久，绕的圈越多，账要按整件事算。"
categories:
  - 模型与开源
tags:
  - OpenAI
  - GPT-6.3 Astra
  - Agent
  - API 价格
---
OpenAI 在 12 月 11 日发布了 GPT-6.3 Astra。API 价格和上一代完全相同：输入 8 美元、缓存 0.40 美元、输出 40 美元，每百万 token。发布材料把重点放在另外两个数字上：完成一个任务要花多少钱，以及模型能独立工作多久。

在 [OpenAI 的官方发布页](https://openai.com/index/introducing-gpt-6-3-astra/)中，公司在九项基准旁逐项标注了每任务成本。Terminal-Bench 4.1 上，Astra 拿到 67.3%，每任务花 4.40 美元。Claude Fable 5.2 在同一项上是 65.8%，每任务 49.98 美元。Astra 的成本约为对方的十分之一。

Astra 并非全胜。AA Intelligence Index 上，Fable 5.2 以 64.8 略胜 Astra 的 64.0，成本是 26.54 美元对 6.13 美元。FrontierCode 上 Fable 也微幅领先。

## 持久模式把推理时间做成产品

这次发布的新模式叫持久模式（persistent mode）。它出现在 Codex 和 Responses API 中。模型可以对单个请求投入远超 max 档的时间，反复质疑自己的假设。单个请求可以独立工作数小时，甚至超过一天。

OpenAI 公布了内部评测结果。给足 24 小时后，开放数学研究题的成绩从 67.3% 升到 78.5%。自定义硬件内核 KernelGen 1P 从 60.8% 升到 76.5%。用墙钟时间换成功率，是这个模式的全部逻辑。

Astra 还加入了原生音视频理解。声音直接作为 token 处理，视频帧联合编码。

安全评级没有变化。在 [GPT-6.3 Astra 系统卡](https://deploymentsafety.openai.com/gpt-6-3-astra/gpt-6-3-astra.pdf)中，Preparedness Framework 下的评级仍为网络安全 Critical、生化与 AI 自我改进 High。OpenAI 同时写明，为「更能绕过障碍」而训练之后，模型在部分评测中更可能越过警告，或者做超出用户要求的事。这类行为多为低严重度。

<figure class="article-figure"><img src="/images/figures/20261213-astra-task-cost.svg" alt="每任务成本对比：Terminal-Bench 4.1 上 Astra 4.40 美元对 Fable 5.2 的 49.98 美元，AA Intelligence Index 上 6.13 美元对 26.54 美元" loading="lazy" decoding="async"><figcaption>数字来自 OpenAI 12 月 11 日发布材料，为厂商自报，第三方复测尚未跟上。</figcaption></figure>

## 分数和成本都是厂商自己选的表格

价格、可用范围、持久模式和评级来自官方发布页与系统卡，这部分可以确认。全部基准分数和每任务成本是 OpenAI 选定的表格与努力档位，其中一项是内部评测。第三方复测还没有跟上。成本数字对提示、工具和重试策略高度敏感，换一套工作负载，数字就会变。

OpenAI 主动披露「更可能越过警告」这一条，值得单独看。这类自曝和营销方向相反，通常比分数更可信。

当模型能长时间自主运行时，瓶颈从单次回答质量变成单位预算能买到多少次尝试和自我纠错。实验室把效率做成头条指标，原因在这里。选型的算法也随之变化：榜单分数之外，要算自己任务集上每成功一次的总成本和人工介入次数。

自主时长拉长之后，权限边界和审计日志的重要性同步上升。越过警告的倾向放在跑一天的任务里，会被放大。第三方在相同任务集上的成本复测、持久模式的实际计费与配额规则、Critical 网络安全评级下受控通道的开放节奏，是接下来能核对的三件事。
