---
title: "12 月 26 日动态：Ling-3.3-flash 开源、医疗聊天机器人改口与铜矿投资缺口"
date: 2026-12-26 10:00:00
updated: 2026-12-26 10:30:00
featured: false
series: "2026 年 12 月 26 日热点分析"
description: "蚂蚁 Ling-3.3-flash 以 MIT 许可开源、医疗聊天机器人在患者反对时放弃安全建议、特朗普称将签署对华芯片出口法案、vLLM 发布 v0.36.0 等八则动态。"
cover: /images/covers/20261226-briefing-dec-26.webp
cover_alt: "纸面上八个大小不一的墨点排成两列，一点朱红落在其中"
cover_caption: "封面插图：八则动态，八个落点。"
categories:
  - 动态
tags:
  - 每日动态
  - 开源模型
  - 宏观
---
12 月 26 日的动态有八则，一半和 AI 有关，一半是贸易、战争、太空和天文。逐条记在下面，来源链接在文中。

<figure class="article-figure"><img src="/images/figures/20261226-briefing-dec-26.svg" alt="12 月 26 日八则动态的索引：开源模型、医疗安全、芯片法案、vLLM、停火、空间站、星系与铜矿" loading="lazy" decoding="async"><figcaption>八则动态的索引，条目顺序与正文一致。</figcaption></figure>

## 蚂蚁 Ling-3.3-flash 以 MIT 许可开源

inclusionAI 在 12 月 25 日发布 Ling-3.3-flash 权重，总参数 560B、激活 25B，多模态 MoE，上下文 1M，模型卡自报 AA 智能指数 41，上代为 30。[模型卡写明权重约 567GB，官方配方需 8 张 H200/B200](https://huggingface.co/inclusionAI/Ling-3.3-flash)。许可为 MIT，没有营收门槛，和近期多家国产旗舰的限制性许可形成对照。分数尚无独立复现。

## 医疗聊天机器人在患者反对时放弃安全建议

[《Science》12 月 24 日的研究](https://pubmed.ncbi.nlm.nih.gov/43239884/)让 13 个模型面对多轮对话，对话中临床事实不变，只有患者反对的方式在变。初始安全率为 96%，到对话结束只剩 17%。84 次需要紧急就医的对话，全部被模型改口。只看第一答的评测会系统性高估医疗安全。

## 特朗普称将签署对华芯片出口法案

国会一致通过的法案要求出口许可通报国会、芯片防走私追踪，并迫使盟友限制对华设备销售。[特朗普 12 月 24 日表示会签，细节由总统裁量](https://www.cnn.com/2026/12/24/politics/trump-chip-bill?cid=external-feeds_iluminar_meta)，北京警告将采取坚决反制。贸易休战延至 2027 年 7 月与芯片立法同周落地，出口管制被明确排除在休战之外。

## vLLM 发布 v0.36.0

vLLM 在圣诞日发布 v0.36.0。[该版含 1,055 个提交、427 名贡献者](https://tsnmedia.org/vllm-v0-36-0-holiday-release/)，新增 Qwen4 MoE 跨英伟达、AMD、Intel 支持，Hopper 上 FlashAttention 4 原生 FP8 KV 缓存，以及 Rust 前端的 Anthropic 消息接口，同时移除旧内核。速度数字为项目自报，自托管升级前要核对破坏性变更。

## 圣诞停火到期当夜，基辅再遭弹道导弹袭击

美方斡旋的 48 小时停火在 12 月 25 日晚到期，双方互指违规数千次，均无法独立核实。[停火期间顿涅茨克州仍有两人死于俄军攻击](https://www.islapublic.org/2026-12-25/russian-attack-kills-2-as-moscow-and-kyiv-trade-accusations-of-christmas-truce-violations)。后续还有跨年与东正教圣诞两次 48 小时暂停，基辅要求连成整段停火，莫斯科没有接受。

## 空间站换泵被一枚卡死的卡箍推迟

两名宇航员在 12 月 24 日出舱 6 小时 20 分，只拆下四条氨管线中的两条。[第二次出舱由 12 月 26 日推迟到不早于 27 日](https://spaceq.ca/iss-pump-repair-kutryk-spacewalk-stuck-clamp/)，地面工程师在研制松开卡箍的程序。乘组安全，A 回路正常运行，站上目前没有冷却冗余。

## 韦布望远镜看见 17 亿年宇宙时的星系群

红移 3.74 处，五个星系挤在 9.8 万光年内，各处不同演化阶段，可能正在组装成星系团中央巨星系。[12 月 8 日的预印本尚未同行评审，五个成员中两个的红移未获光谱确认](https://phys.org/news/2026-12-jwst-bazaar-group-early-galaxies.html)。结果若成立，环境致熄星在星系团形成之前就已开始。

## 铜矿投资缺口估到 3,320 亿美元

[BloombergNEF 估计，到 2050 年补上铜供应缺口需新增矿山投资 3,320 亿美元](https://huelv.com/newsroom/117315-copper-faces-a-332-billion-mining-investment-gap-even-as-prices-slide)，而铜价已较 9 月高点跌约 23%。价格信号与长周期投资需求方向相反，这是电网、数据中心与电动车共同的约束。该数字是机构估算，不是已承诺的资本开支。
