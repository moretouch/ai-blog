---
title: "Zcash 的 Orchard 缺陷已修复，暂停网络的决定权还没有写清"
date: 2026-12-14 08:00:00
updated: 2026-12-14 10:30:00
series: "2026 年 12 月 14 日热点分析"
description: "审计人员在 5 月发现 Zcash 的 Orchard 证明电路有可伪造币的缺陷，生态随后暂停 Orchard、硬分叉修复，并上线 Ironwood 迁移资金。12 月 8 日的投票以 99.9% 权重支持必要时暂停 Ironwood，执行团队说投票本身不构成事故响应授权。"
cover: /images/covers/20261214-zcash-orchard-ironwood-pause.webp
cover_alt: "墨蓝色的同心圆环在纸面上层层收拢，一道朱红的缺口把环切开"
cover_caption: "封面插图：屏蔽池的环，迁移要从缺口一处过。"
categories:
  - 安全与隐私
tags:
  - Zcash
  - 零知识证明
  - AI 审计
  - 治理
---
Zcash 的 Orchard 屏蔽池在今年经历了一次完整的紧急处置。受 Shielded Labs 委托审计的 Taylor Hornby 在 5 月 29 日发现 Orchard 证明电路有可靠性缺陷，并向 ZODL 披露。Decrypt 在 12 月 12 日的报道中说，他在发现与验证过程中使用了 Claude Opus 4.8 辅助。

生态在 6 月 2 日至 3 日先以软分叉暂停 Orchard 约 24 小时，再以 NU6.2 硬分叉更换修正后的证明电路。Ironwood 屏蔽池在 7 月 28 日上线，旧 Orchard 只出不进，资金须经 turnstile 迁出，目的是限制伪造币进入新池。

12 月 8 日，Zakura 的统计显示，1,629,756 ZEC 支持「若有可信证据表明 Ironwood 密码学可被利用则临时暂停」，占投出权重的 99.9%。[CryptoSlate 12 月 11 日的报道](https://cryptoslate.com/zcashs-emergency-vote-exposes-a-divide-over-who-controls-its-network-during-a-crisis/)记录了这次投票和随后的分歧。

<figure class="article-figure"><img src="/images/figures/20261214-zcash-orchard-ironwood-pause.svg" alt="Orchard 事件时间线：5 月 29 日发现缺陷，6 月 2 日至 3 日暂停并硬分叉，7 月 28 日 Ironwood 上线，12 月 8 日投票支持率 99.9%" loading="lazy" decoding="async"><figcaption>时间线按 ZODL、Shielded Labs 与 Zakura 的公开记录绘制。</figcaption></figure>

## 缺陷出在电路约束上

[ZODL 在 6 月 2 日的事后报告](https://zodl.com/orchard-vulnerability-successfully-remediated/)里说明了技术根源。椭圆曲线数学本身没有被攻破，出问题的是 Halo2 电路约束：它没有把不完整 double-and-add 循环中的基点绑定到真实基点，证明者可以引入自由常数，让输出偏离应有的标量乘法。测试中这个缺陷能用来伪造 ZEC。ZODL 称没有发现漏洞被利用、隐私受损或总供应变化的证据。

[Shielded Labs 在 Ironwood 的激活说明](https://shieldedlabs.net/ironwood/)中强调了另一面：Orchard 的隐私设计使外部用户无法仅凭历史链数据自行证明从未发生伪造。Ironwood 的作用是把信任判断换成可核查的池间余额边界。修复前是否有人利用过缺陷，现有的说法是无证据且判断可能性低，这和数学上证明从未发生是两回事。

Claude Opus 4.8 的具体作用主要来自 Decrypt 的复盘。ZODL 的官方报告只概括说新一代 AI 辅助工具显著降低了漏洞发现成本，没有把发现归功于模型独立完成。AI 在这件事里的位置，是把专家审计的搜索与概念验证构建压缩到数小时。真正决定损失上限的，是预先存在的披露渠道、矿工与交易所协调，以及能快速部署的共识变更。

## 投票支持停机，命令链还没定

ZODL 在 12 月 6 日表示支持必要时暂停的实质措施，同时说持币者情绪不是事故响应或密码学决策的授权，矿工和交易所应遵循实施团队的协调公告。双方同意的都是停机本身，分歧在触发标准、证据评估者和命令链。

Ironwood 再出现疑似缺陷时，99.9% 的投票权重替代不了可信证据的定义，也不能自动让节点运行新规则。工程团队如果以专业判断为由拒绝公开透明标准，社区对中心化的质疑同样会上升。把证据门槛、暂停范围、恢复条件与多方签署流程预先写明，再用形式化验证和 AI 审计降低触发概率，是目前讨论中更稳健的方案。

后续几个节点值得记录：Project Tachyon 对 Ironwood 的形式化验证结果，Zcash 是否把紧急暂停流程写成正式 ZIP，Orchard 资金迁移的完成度，以及 NU8 后量子签名与 Sapling 存款关闭的推进情况。
