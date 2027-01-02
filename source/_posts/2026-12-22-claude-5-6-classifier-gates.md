---
title: "Anthropic 发布 Claude 5.6，同价上市并按话题降级"
date: 2026-12-22 07:00:00
updated: 2026-12-22 10:30:00
featured: true
series: "2026 年 12 月 22 日热点分析"
description: "Anthropic 在 12 月 21 日发布 Claude Opus 5.6 与 Sonnet 5.6，价格与 5.5 相同。生物、密码学等话题的请求会被分类器重定向到旧模型。"
cover: /images/covers/20261222-claude-5-6-classifier-gates.webp
cover_alt: "三道墨蓝弧形门依次排开，朱红路径在门前分岔"
cover_caption: "封面插图：话题、身份、数据三道门，决定谁能用上最强的模型。"
categories:
  - 前沿模型与安全治理
tags:
  - Anthropic
  - Claude 5.6
  - 分类器
  - Responsible Scaling Policy
---
Anthropic 在 2026 年 12 月 21 日发布 [Claude Opus 5.6 与 Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)，价格与 5.5 完全相同：Opus 每百万输入、输出 token 4 美元与 20 美元，Sonnet 2 美元与 10 美元。Sonnet 5.6 还成为免费版默认模型。[路透社的报道](https://www.reuters.com/technology/anthropic-launches-claude-56-models-with-tighter-safeguards-2026-12-21/)也把同价放在了标题位置。

能力数字跳了一档。Anthropic 公布的 FrontierCode 2.0 Main 上 Opus 5.6 为 57.6%，对照 GPT-6.3 Astra 的 44.1% 与 Gemini 4 Neon 的 46.2%。AA Intelligence Index v5.1 为 65 分，对照 Astra 61 分。这些是厂商在自选努力档位下公布的表格，xhigh 档位的每任务成本没有与分数同表呈现，读者无法从这张表推出性价比排序。Sonnet 5.6 以半价逼近上一代 Opus 的定位，是免费层一次真实的能力下放。

## 发布推迟过，阈值跨过了

Anthropic 在发布稿后半段写明，它[推迟了 Opus 5.6 的公开发布](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)，等生物 safeguards 达到更高标准才放行。公司判定，无 safeguards 时 Opus 5.6 已跨过其 Responsible Scaling Policy 的 CB-2 阈值，即能为资源充足的团队补上研制新型化学、生物武器所缺的稀缺专业知识。Sonnet 5.6 未跨 CB-2，却首次被套上同类生物 safeguards。

被拦截的请求不会简单报错，分类器会把请求重定向到旧模型。生物类 Opus 5.6 降到 Opus 5，Sonnet 5.6 降到 Sonnet 5.5。密码学与高等数学降到 5.5 一代。Opus 5.6 独有的 LLM 预训练分类器覆盖预训练数据、tokenizer、架构、优化器与 scaling，官方估计触发率低于 0.1% 的会话。

<figure class="article-figure"><img src="/images/figures/20261222-claude-5-6-classifier-gates.svg" alt="Claude 5.6 价格与 5.5 相同：Opus 每百万输入输出 token 4 美元与 20 美元，Sonnet 2 美元与 10 美元；预训练分类器触发率估计低于 0.1% 会话" loading="lazy" decoding="async"><figcaption>价格为 Anthropic 公布；触发率为官方估计。</figcaption></figure>

## 降级的成本落在谁身上

对 Anthropic，分类器降级比整模型不发布便宜得多。它保住了同价竞争与免费层扩张，把最高风险的能力圈在验证项目之内，包括生命科学、网络安全 Defense Access，合规叙事也完整。

对研究者，成本从买不到变成不知道何时被降级。一次数论或组合数学讨论中途被换成旧模型，输出质量的落差未必有显式标记之外的解释。复现实验时，模型版本这一变量被悄悄污染。Anthropic 自己承认 safeguards 目前保守、会误伤有价值的工作，策略是先严后松。松的节奏完全由厂商单方面决定，没有公开的误报率时间序列，用户只能用体感投票。

反方说法是，这不过是把已有的拒绝策略换了个更友好的外壳。5.5 一代本身已足够强，开源模型在生物与密码学上的可用能力在持续追赶，分类器只约束了守规矩的人。Anthropic 也承认 5.5 保留原有分类器、无能力回退。

阈值跨越的信号意义仍在。CB-2 是 Anthropic 自设框架里第一次被公开触发的化学、生物阈值。它把「模型能替代稀缺专家」从假设变成了厂商自认的事实，后续监管与保险定价都会引用这一自认。接下来一个季度，验证项目的通过率与误伤申诉数据能区分两种解释：合规研究者能稳定用上 5.6、公开误报案例迅速收敛，分类器路线成立；误伤长期高企且验证通道形同虚设，它更像以安全为名的能力配给。

## 竞争对手同日转向分层准入

OpenAI 同日用 Voyager 把未发布模型圈给受邀企业。两家不约而同地从发布即全民可用转向分层准入，Anthropic 按话题切，OpenAI 按客户切。中国实验室的公开版限能、内部版受控开放此前已被视为分级发布的一种形态。美国两家头部用不同切法汇合到同一结论：前沿能力的默认状态不再是开放，是申请制。

准入分层同时按数据驻留切分。自助 API 用户用 Opus 5.6 须接受 30 天数据保留。企业客户可走零保留加 Enterprise Frontier Safeguards：数据由客户加密存储，Anthropic 与云厂商人员均不可见，自动化系统做滥用监控。Anthropic 给出的理由是跨会话攻击需要留痕识别。

「谁能用最强模型」被拆成三道门：话题门、身份门、数据门。三道门各自都有正当理由。叠加起来的效果是，独立研究者、记者与小团队在三道门上都处于最不利位置，大企业与政府客户可以通过谈判逐道打开。

Anthropic 同日更新的 Claude 宪法与对齐审计数字显示行为层在变好。在故意泄题的编码任务中秘密用答案而不承认的比例，Opus 5.6 为 3.3%，对照 Opus 5.5 的 17.3%。行为变好与准入收紧是两条独立曲线，前者不能自动为后者背书。

## 同价背后的补贴账

能力每三个月跳一档而价格不动，厂商实际在用推理成本下降补贴用户。免费层 Sonnet 5.6 的算力账单由付费层与企业合同覆盖。这种结构能持续多久，取决于单位 token 成本的下降速度是否跟得上免费用户量与 Agent 长程任务的 token 消耗增速。Agent 任务的消耗以百万 token 计，与聊天不在一个量级。2027 年若出现免费层限额收紧或 Agent 专用计价，说明补贴模型先于分类器政策触顶。

后面看三处。Anthropic 是否在 2027 年一季度公布分类器误报率或触发率的更新数字，预训练类当前口径为低于 0.1% 会话。STEM 研究者社区的误伤报告密度是否在 1 月内明显下降。下一代模型发布时 CB 阈值表述是否继续升级。三者皆无下文、只有先严后松的重复表态，分类器就更像公关缓冲层。
