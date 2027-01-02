---
title: "200 多名密码学家联名要求开放模型，六周延迟通报只有单一信源"
date: 2026-12-15 07:00:00
updated: 2026-12-15 10:30:00
featured: true
series: "2026 年 12 月 15 日热点分析"
description: "Anthropic 与 OpenAI 在 12 月 5 日联合声明未发布模型发现了互联网加密的数学弱点。200 多名密码与安全研究者在 12 月 11 日联名，要求在防滥用保障下向密码学社区开放最先进模型。行业通报被推迟约六周的说法来自 Axios 的单一信源。"
cover: /images/covers/20261215-cryptographers-letter-delayed-disclosure.webp
cover_alt: "墨蓝色的信纸线条在纸面上排开，朱红的印章点缀在行间，远处一道门半开"
cover_caption: "封面插图：联名信写好了，门开到什么程度还没定。"
categories:
  - 安全与隐私
tags:
  - 密码学
  - Anthropic
  - OpenAI
  - 漏洞披露
---
Anthropic 与 OpenAI 在 12 月 5 日发表联合声明，称各自未发布的模型在测试中发现了互联网广泛使用加密的数学弱点。弱点的技术细节至今没有公开，哪条曲线、弱到什么程度，都在已确认范围之外。

12 月 11 日，200 多名密码与安全研究者发表联名声明，要求两家公司改变路线，在狭窄的防滥用保障下向密码学社区开放最先进模型。签署者包括 Martin Hellman、Dan Boneh、Matthew Green、Bruce Schneier，以及 AES 设计者 Joan Daemen 与 Vincent Rijmen。[联名信原文与签署名单](https://cryptography-letter.ai/)在 12 月 11 日公开。

Axios 在 12 月 14 日援引知情人士报道，美国政府介入使两家公司向行业通报加密发现的时间推迟了约六周。报道称，外部专家直到 11 月 23 日才开始得知，大型科技公司代表 12 月 2 日才在 Anthropic 总部听取通报。

<figure class="article-figure"><img src="/images/figures/20261215-cryptographers-letter-delayed-disclosure.svg" alt="时间线：11 月 23 日外部专家开始得知，12 月 2 日大公司听取通报，12 月 5 日联合声明，12 月 8 日 Anthropic 更新政策，12 月 11 日联名信" loading="lazy" decoding="async"><figcaption>六周延迟为 Axios 单一信源说法，两家公司与政府均未公开确认。</figcaption></figure>

## 限制已经落地，通道没有留

Anthropic 在 12 月 8 日更新了使用政策，新增「不得开发密码攻击」一节。政策禁止用 Claude 开发破解广泛使用密码的新方法，包括遗留与已弃用方案，也禁止解决其安全所依赖的数学问题的新技巧。配套防护已上线 Opus 5.5、Fable 5.2、Mythos 5.2，适用于全部客户，包括已通过 Cyber Verification Program 验证的安全研究者。公司预计影响不到 Opus 会话的 0.006%，同时承认可能误伤新密码设计与数论等相邻数学研究。

OpenAI 在联合声明中表示加强防护。截至 12 月 14 日的核查，它公开的使用政策尚无对应的密码学条款。[Enki 12 月 14 日的核查](https://enkitools.com/news/cryptographers-ask-anthropic-and-openai-to-ease-encryption-fbe62e)整理了联名信与两家政策的文本。

六周延迟目前只有 Axios 引述的一名知情人士，标题口径甚至写成「最多七周」。[NeoTeo 12 月 14 日转述了这篇报道](https://www.neoteo.com/en/report-us-government-involvement-delayed-ai-cryptography-briefings)。两家公司与政府均未公开确认这一时长，银行同意四个月加速迁移等细节同样来自匿名信源。Anthropic 首席执行官在节目中称中国实验室约六个月后也能得到同类发现，这是估计，不是观测。

## 顺序决定谁先动手

通报的顺序是这件事的核心。先通报政府与大公司，后限制全部研究者，已入场者拿到了迁移窗口。学术界与中小防御者在窗口期看不到细节，也用不了同级工具自查。

联名信的论点建立在这个不对称上：对手可以用其他模型找同样的弱点，限制防御者只会放大差距。两家公司把前沿模型当作危险品封存，研究者要求把它当作防御基础设施治理，分歧就在准入名单上。

后面三件事可以观察。两家公司是否回应联名信并给出受监督的访问机制，哪怕是名单制。OpenAI 是否把限制写进公开政策。六周延迟是否得到第二信源或官方文件印证。
