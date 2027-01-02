---
title: "12 月 27 日动态：马斯克称 20 天训完 3.6T 循环模型、Agent 基准评分器被审计"
date: 2026-12-27 10:00:00
updated: 2026-12-27 10:30:00
featured: false
series: "2026 年 12 月 27 日热点分析"
description: "马斯克称 SpaceX 用 22 万块 GB300 在约 20 天内训练 3.6 万亿参数循环模型、Agent 基准评分器审计、DeepSeek 搜索 API 加图片搜索、阿里 HappyShrimp 2.0 等八则动态。"
cover: /images/covers/20261227-briefing-dec-27.webp
cover_alt: "纸面上八条长短不一的墨线横排，一条以朱红收尾"
cover_caption: "封面插图：八则动态，八条长短不一的线。"
categories:
  - 动态
tags:
  - 每日动态
  - Agent
  - 宏观
---
12 月 27 日的动态有八则，一半和 AI 有关，一半是战争、产业政策、能源和防务。逐条记在下面，来源链接在文中。

<figure class="article-figure"><img src="/images/figures/20261227-briefing-dec-27.svg" alt="12 月 27 日八则动态的索引：循环模型、评分器审计、搜索 API、音乐模型、基辅遇袭、产能调控、海底地热与核潜艇" loading="lazy" decoding="async"><figcaption>八则动态的索引，条目顺序与正文一致。</figcaption></figure>

## 马斯克称 20 天训完 3.6T 循环模型

马斯克在 12 月 25 至 26 日于 X 称，SpaceX 用 22 万块 GB300、约 130T token，在约 20 天内训练 3.6 万亿参数循环（k=2）模型，Grok 4.8 改用 1.8T 循环版并已进入强化学习。[Chip Dispatch 梳理其帖文](https://chipdispatch.com/articles/spacex-trains-3-6t-parameter-looped-model-in-20-days-on-220k-gb300s)指出，无技术报告与独立核查。卡数本身已解释大部分提速，自研 C/C++ 栈的增量贡献要等可复现数据。

## Agent 基准评分器被审计

Fidian 团队 12 月 23 日预印本用约 5 万次 rollout 审计 20 个前沿 Agent 基准，官方评分器误拒 31% 正确解，20% 通过解实为错误，仅 5 个基准达标。[arXiv:2612.39507 摘要](https://arxiv.org/abs/2612.39507)称 Best-of-32 能把 12% 真准确率刷成 97% 官方分。作者卖验证产品，Oracle 约 94% 准确率为自估。排行榜先报评分器误差，应成惯例。

## DeepSeek 搜索 API 加图片搜索

DeepSeek 在 12 月 25 日更新 Search API，新增以文搜图、以图搜图与区域查询，与文本同价，每千次成功请求 5 元，共享 100 QPS 上限。[Pandaily 引官方变更日志报道](https://pandaily.com/deepseek-search-api-image-search-text-image-region-queries)。搜索正从模型附属功能变成可单独采购的 Agent 基础设施，价格战先于质量战。

## 阿里 HappyShrimp 2.0 做 10 分钟长曲

阿里在 12 月 26 日发布音乐模型快乐虾米 2.0，支持人声模仿、双音色对唱、局部精修与最长 10 分钟生成，并开放 API。[乐阅热点当日汇总](https://hot.leread.cn/2026-12-26-ai%e5%85%a8%e7%90%83%e8%a6%97%e8%a6%81%e9%97%bb%e6%97%a5%e6%8a%a5/)收录了这条。长曲与局部编辑打的是制作工作流，版权与歌手授权口径仍是未答题。

## 圣诞停火到期后基辅再遭袭

48 小时圣诞停火在 12 月 25 日晚到期约一小时后，俄军以 11 枚弹道导弹与 73 架无人机袭击基辅能源与供水设施，乌方称 1 死 13 伤、约 3000 栋公寓楼断暖。[CNN 12 月 26 日报道](https://www.cnn.com/2026/12/25/europe/russia-ukraine-attacks-ceasefire-ends-intl-hnk?cid=external-feeds_iluminar_meta)记录了这次袭击。短暂停火被用作精确到小时的打击排期，12 月 31 日与 1 月 6 日两轮停火的可信度已被标价。

## 工信部把光伏锂电产能调控列入 2027 年任务

12 月 25 至 26 日全国工业和信息化工作会议提出综合整治无序非理性竞争、做好光伏与锂电池产能调控，未公布配额与时间表。[第一财经 12 月 26 日报道](https://www.yicai.com/news/103508167.html)记录了会议内容。方向已定，工具未定，2027 年 1 月 1 日电池出口退税取消是先落地的真约束。

## 海底地热九秒净发电

Endurance Energy 的三吨级 Adélie 机组在 9 月 27 日于俄勒冈外海约 1500 米深的海底火山上实现近九秒净正发电，峰值盈余 16.5 千瓦，公司称系海底地热首次。[《科学美国人》12 月 26 日报道](https://www.scientificamerican.com/article/this-geothermal-power-plant-generated-electricity-a-mile-underwater/)记录了这次试验。九秒证明的是热力学可行，离 2027 年底汤加 2 兆瓦商用目标还差可靠性与结垢两关。

## 韩国称核潜艇已启动建造流程

总统李在明在 12 月 26 日称，韩国已开始核动力潜艇建造流程，正筹措详细设计预算。浓缩铀燃料仍须从美国进口并在谈判程序，首艇计划 2030 年代中期下水。[《韩国中央日报》12 月 26 日报道](https://www.koreajoongangdaily.com/korea/koreas-nuclearpowered-submarine-project-already-underway-lee-says/13040846)记录了这一表态。船体可自研，燃料靠盟友，这条依赖链决定项目真实进度。
