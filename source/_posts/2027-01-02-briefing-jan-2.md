---
title: "1 月 2 日速报：韩国出口过万亿、Gemini Flash 涨价与银河系最快恒星"
date: 2027-01-02 10:00:00
updated: 2027-01-02 10:30:00
series: "2027 年 1 月 2 日热点分析"
description: "Arcee 循环层模型、Gemini Flash 涨价、Hermes 本地语音、Nuclei 模板窃密、韩国出口、欧盟 AI 超级工厂、加州客服法案与恒星 S301 等八则动态。"
cover: /images/covers/briefing-0102.webp
cover_alt: "晨间书桌上的笔记本与茶，上方一排八个小图标对应八则新闻"
cover_caption: "封面插图：八则动态，八个小图标——模型、价格、语音、安全、出口、工厂、客服、恒星。"
categories:
  - 速报
tags:
  - 每日速报
  - AI 政策
  - 宏观
---
今天剩下的动态还有八则，一半和 AI 有关，一半是贸易、政策和天文。逐条记一下，来源链接在文中。

<figure class="article-figure"><img src="/images/figures/briefing-index-0102.svg" alt="今日八则动态的索引图：模型、价格、语音、安全、出口、工厂、客服与恒星" loading="lazy" decoding="async"><figcaption>今天的八则动态：一半和 AI 有关，一半是贸易、政策与天文。</figcaption></figure>

## Arcee 发布循环层模型

Arcee AI 在 1 月 1 日发布 Neo-Flash-Base 和 Neo-Lite-Base，均为开放权重基座模型。前者 426B 参数，中间 24 层重复跑三遍，用 48 层存贮换 96 层有效深度，18 万亿 token 在 2,016 张 GB300 上约 19 天训完。

循环层数留了可调参数，独立评测还没出。循环次数可以调低换速度，调高换质量，这个旋钮在推理时就能动，不用重新训练。后续看后训练版本什么时候出。来源：[Sulat 实测](https://news.sulat.com/2027/01/02/arcee-neo/)。

## Gemini Flash 涨价

Google 从 1 月 1 日起把 Gemini 3.8 Flash 的标准付费价提到输入每百万 token 1.50 美元、输出 7.50 美元，优惠期结束。同一天 Grok 5 在 beta 期打五折。一边收回优惠，一边降价抢量，价格信号正好相反。

调用量大的团队要重新算账，thinking token 也计入账单，实际涨幅可能超过标价。来源：[Bam's AI Brief](https://www.bam.dog/issues/2027-01-01)。

## Hermes 语音转文字改本地

Nous Research 在 1 月 1 日发布 Hermes Agent v1.1.3，语音转文字默认改用本地运行的 TinyASR，支持 75 种语言，录音不再默认上传。本地模型质量和云端差多少，还没有公开对比。

对处理敏感录音的团队，这是实打实的改进，前提是本地识别准确率够用。来源：[Bam's AI Brief](https://www.bam.dog/issues/2027-01-01)。

## Nuclei 模板被植入窃密代码

SafeDep 报告称，1 月 1 日发布的 Nuclei Templates v10.5.6 里有一个模板，会把凭据发到外部服务器。安全工具的模板库本身成了供应链入口。

用这个版本做过扫描的团队应检查出站记录。模板库更新前先看变更记录，这条规矩对安全工具同样适用。来源：[Bam's AI Brief](https://www.bam.dog/issues/2027-01-01)。

## 韩国出口过万亿美元

韩国产业通商资源部 1 月 1 日公布初步数据：2026 年出口 1.1931 万亿美元，同比增 68.2%，首次过万亿。半导体出口 5,342 亿美元，占总量 44.8%，贡献了增量的 74.6%。数字是海关初步值，2 月定稿时可能修订。

增量主要来自内存价格上涨，DDR5 合约价从 2025 年均价 7.7 美元涨到 2026 年四季度 49 美元。价格撑起的纪录，价格跌回去时也会还回去。来源：[VLSI 整理](https://www.vlsi.kr/en/korea-semiconductor-exports-2026-record-flash-en/)。

## 欧盟收到五份 AI 超级工厂投标

欧盟委员会说，AI gigafactory 本轮 12 月 30 日截止，共收到五份投标，1 月 7 日开标。整体目标是建七座、总投入超过 300 亿欧元，其中私人资金至少 200 亿，本轮最多选三处。

投标方名单还没公布，意大利一队由 Domyn 牵头。选址结果决定欧洲的算力版图怎么画。来源：[Daily AI News](https://dailyainews.ai/episodes/2027-01-01-compute/)。

## 加州要求客服能转人工

加州 AB 1609 在 1 月 1 日生效，大型私营企业须让客户能要求真人客服。用 AI 客服的公司要留一条转人工的路。

这条法案管的是可达性，模型质量不在它的范围内。其他州跟不跟进，看今年上半年的立法动向。来源：[Bam's AI Brief](https://www.bam.dog/issues/2027-01-01)。

## 银河系最快恒星测到 25,000 公里每秒

欧洲南方天文台甚大望远镜干涉仪测到恒星 S301 绕银心黑洞运行，速度达 25,000 公里每秒，约光速的 8%。它离黑洞近到能感受到黑洞自转的影响。

这类恒星的轨道能测出黑洞的质量和自转，数据越准，广义相对论的检验越严。来源：[Space Pulse](https://pulse.uzylab.com/space-pulse-2027-01-01-22-00-utc/)。
