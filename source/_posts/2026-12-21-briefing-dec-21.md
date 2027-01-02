---
title: "12 月 21 日简讯：Anthropic 设研究天花板、DeepSeek 缓存系统、美国净迁移转负"
date: 2026-12-21 10:00:00
updated: 2026-12-21 10:30:00
featured: false
series: "2026 年 12 月 21 日热点分析"
description: "Anthropic 宣布对公开模型拦截预训练研究并发布 270 条生物学猜想，DeepSeek 把推理缓存做成存储系统，美国净国际迁移转负，MMX 在深空拍到火星。"
cover: /images/covers/20261221-briefing-dec-21.webp
cover_alt: "纸面上横向排布着长短不一的墨线，几处朱红标记落在行间"
cover_caption: "封面插图：一天的消息排成行，标记落在各自的位置上。"
categories:
  - 每日简讯
tags:
  - Anthropic
  - DeepSeek
  - Dragonfly
  - MMX
---
## Anthropic 给公开模型设研究天花板

Anthropic 在 12 月 18 日宣布，下一代 Opus 起将对所有用户可见地拦截大模型预训练数据、分词器、架构、优化器与缩放研究，并回退到旧模型。内部研究模型不受限。

[报道汇总了公告细节](https://theloop.techdani.cc/posts/anthropic-blocks-claude-pretraining-research-opus-exempts-internal-december-18)。安全理由与竞争护城河在这里同向。误伤率和回退计费将决定开发者是否买账。

## 270 条生物学猜想被明码标价

Anthropic 在 12 月 17 日发布 [Claude Conjectures](https://www.anthropic.com/conjectures)。公司称 Agent 从约 230 万条线索筛出 270 条待实验验证的生物学主张，并提供最高 1 亿美元资助，每项 12 万美元现金加 10 万美元 Claude 额度。

四条已有初步实验室支持，尚无活体确认。命中率是这套假设工厂的真实成绩，也决定外部实验室愿不愿为其筛选结果投入湿实验产能。

## Gemini 对话标题曾可免登录实时订阅

研究者 Paul Koeck 在 12 月 19 日披露，Google 的 Punctual 通知把用户级事件误设为公开。去掉用户过滤后，未登录客户端也能收到他人对话标题、会话标识与稳定假名标识。完整提示词和回复未暴露。

Google 已于 11 月 19 日修复并支付 31,337 美元赏金。问题出在元数据权限，[披露报道](https://agentwire.news/a/2026-12-20-google-fixed-a-gemini-flaw-that-sent-chat-titles-to-signed-out-strangers)记录了细节。

## DeepSeek 把推理缓存做成存储系统

DeepSeek 在 12 月 18 日将 3FS 默认分支切到 vnext 并发布 15 页系统论文。公司自报日均服务超过 100 万亿 token、集群约 1 EiB 数据、100 PiB 推理缓存，V4-Pro 一周平均缓存命中率 97.6%。

数字未经独立复现。[系统论文报道](https://chinaaiwire.com/news/deepseek-3fs-vnext-system-paper-1-eib-storage)指出，它把长上下文成本的战场从显存推向 SSD 与分布式文件系统，缓存留存时间随之从小时级拉长到天级。

<figure class="article-figure"><img src="/images/figures/20261221-briefing-dec-21.svg" alt="DeepSeek 自报日均服务超过 100 万亿 token，推理缓存 100 PiB，V4-Pro 一周平均缓存命中率 97.6%" loading="lazy" decoding="async"><figcaption>数字为公司自报，未经独立复现。</figcaption></figure>

## Dragonfly 的光谱仪装上机身

NASA 在 12 月 18 日更新称，土卫六旋翼机 Dragonfly 已在 11 月下旬集成 DraGNS 伽马射线与中子光谱仪。任务计划 2028 年 7 月发射、2034 年末抵达。放射性中子源要到 2027 年春才安装。

[NASA 公告](https://science.nasa.gov/directorates/smd/nasas-dragonfly-gears-up-to-probe-titan-element-by-element/)说明仪器先行集成降低了后期接口风险。整机仍有三套科学载荷待交付，发射窗口前的集成测试才是真正的进度表。

## 欧洲央行放弃用可持续报告卡抵押品

欧洲央行在 12 月 18 日公布，理事会已于 11 月 27 日决定不再把企业债券与信贷债权的可抵押性同欧盟《企业可持续发展报告指令》合规挂钩。理由是 Omnibus 改革把适用范围收窄到千人以上且年净营业额逾 4.5 亿欧元的企业。

气候风险估值折扣仍保留。[决定报道](https://nrb.bg/en/european-central-bank-drops-sustainability-rule-for-loans/)把界限划清楚了：退场的是报告门槛，风险定价还在。

## 美国净国际迁移转负

美国人口普查局在 12 月 17 日发布的 Vintage 2026 估计显示，2025 年 7 月 1 日至 2026 年 6 月 30 日净国际迁移为负 2.8 万人，2024 年则为正 270 万人。总人口增长放缓至 0.15%，约 3.423 亿人。

负号本身接近估计误差。[普查局说明](https://www.census.gov/library/stories/2026/12/historic-net-international-migration.html)给出的可靠信号是两年内约 276 万人的摆动。它会直接压低劳动力与住房需求的增量。

## MMX 在 1.7 亿公里外拍到火星

JAXA 在 12 月 16 日公布火星卫星探测器 MMX 的首批超高清相机图像。11 月 26 日拍摄时距地球约 960 万公里、距火星约 1.7 亿公里，火星只是一个红点，图像未经杂散光与畸变校正。

[JAXA 公告](https://jaxa.eu.org/press/2026/12/20261216-1_e.html)说明，价值不在画面，在证明 8K、4K 相机熬过发射并完成深空回传。火卫一采样与样本返回要等到 2031 年。
