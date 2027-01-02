---
title: "DeepSeek 把 Flash 的检查点换成 1214 版，调用名和价格都不变"
date: 2026-12-15 08:00:00
updated: 2026-12-15 10:30:00
series: "2026 年 12 月 15 日热点分析"
description: "DeepSeek 在 12 月 14 日把 deepseek-flash 背后的检查点换成 V4.1-Flash-1214，网页、App 与 API 同步上线，价格不变，权重以 MIT 许可开源。官方自报 Terminal-Bench 4.1 从 39.2 升到 61.1，尚无独立复测。"
cover: /images/covers/20261215-deepseek-flash-1214-checkpoint.webp
cover_alt: "纸面上墨蓝色的河流改道，旧河床留白，新河道里朱红的光点顺流而下"
cover_caption: "封面插图：名字没变，水已经换了一条道。"
categories:
  - 模型与开源
tags:
  - DeepSeek
  - Agent
  - 开放权重
  - API
---
DeepSeek 在 12 月 14 日更换了 deepseek-flash 背后的检查点，新版本是 V4.1-Flash-1214。[DeepSeek 官方 API 变更日志](https://api-docs.deepseek.com/updates/)写明，新检查点已在网页、App 与 API 同步上线，调用方式仍是 deepseek-flash，价格不变。权重以 MIT 许可开源，已上架 Hugging Face 与 ModelScope。

官方说这个模型由英伟达 GPU 与华为昇腾 950DT 联合训练，两者分工比例没有披露。价格维持非高峰输入每百万 token 0.15 美元、输出 0.60 美元，高峰时段翻倍，上下文 100 万 token。[TomAI 12 月 14 日的整理](https://tomai.uk/zh/articles/deepseek-v4-1-flash-1214-agent-update-2026)记录了发布与价格细节。

## 变化集中在执行层

并行工具调用是第一项变化。模型可以在一轮内同时发出多个独立请求，总输出长度与前代相近，等待工具结果的往返变少，端到端时间随之缩短。

电脑操作从 1214 版起成为受支持配置。在 DeepSeek Harness、Codex、Claude Code、OpenCode 等框架下，模型经授权后可以在后台读屏并连续操作。前代 1017 与 V4-Pro 被标注为不推荐用于这一用途。

官方公布的分数跳升明显。Terminal-Bench 4.1 为 61.1，前代 39.2。Terminal-Bench Science 0.1 为 46.5，前代 11.3。SWE-sweep 为 13.1，前代 4.9。OSWorld V2.1 为 83.3，前代 74.9。

<figure class="article-figure"><img src="/images/figures/20261215-deepseek-flash-1214-checkpoint.svg" alt="官方自报分数对比：Terminal-Bench 4.1 从 39.2 到 61.1，Terminal-Bench Science 0.1 从 11.3 到 46.5，SWE-sweep 从 4.9 到 13.1，OSWorld V2.1 从 74.9 到 83.3" loading="lazy" decoding="async"><figcaption>分数为官方自报，编码类在 Claude Code 框架内测得，尚无独立复测。</figcaption></figure>

## 分数还没有独立复测

全部基准分数都是厂商自报。编码类分数在 Claude Code 框架内测得，换框架结果会变，官方已注明。OSWorld 用的是 82 个无网任务的离线子集。THU-ResearchMath 是 65 题私有集，外界无法复跑。目前没有独立复测。

权重公开改变了这组数字的性质。闭源实验室的榜单只能等别人转述，这里的分数任何人都可以拿权重去验。换了检查点是已经发生的事实，强了多少还要等复测。

## 同名替换把版本成本转给调用方

同名静默替换让所有调用方立刻拿到改进，代价是行为漂移不可见。提示词效果、工具往返次数、失败模式都可能在一夜之间改变，账单与接口没有任何提示。把 Flash 当执行层的流程，昨天的回归结论在 12 月 14 日之后自动过期。

昇腾 950DT 出现在训练硬件名单里，说明国产算力已经进入前沿模型的训练回路。比例没有披露，替代程度还判断不了。

调用 deepseek-flash 的团队可以把检查点变更日当作重新跑回归集的触发点，并记录每次运行的日期，因为模型名已经不再标识行为。第三方在相同框架下的 Terminal-Bench 与 OSWorld 复测、电脑操作的权限与审计设计、DeepSeek 是否提供可锁定的带日期版本名，是后面可以观察的三件事。
