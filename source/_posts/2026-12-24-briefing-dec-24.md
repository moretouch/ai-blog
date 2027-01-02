---
title: "12 月 24 日速报：技能供应链被切、SpaceX 买芯片与联合国看守秘书长"
date: 2026-12-24 10:00:00
updated: 2026-12-24 10:30:00
series: "2026 年 12 月 24 日热点分析"
description: "Hermes Agent 切断技能注册表、奖励追逐量化、Agent-Venus、SpaceX 采购英伟达芯片、美国消费者信心、联合国看守秘书长、LOXSAT 与智飞 GSK 分手等八则动态。"
cover: /images/covers/20261224-briefing-dec-24.webp
cover_alt: "纸面上八个大小不一的圆点由细线相连，排列成另一张简化的星图"
cover_caption: "封面插图：八则动态，八个节点。"
categories:
  - 速报
tags:
  - 每日速报
  - Agent 安全
  - 航天
---
今天剩下的动态还有八则，一半和 AI 有关，一半是宏观、航天和医药。逐条记一下，来源链接在文中。

<figure class="article-figure"><img src="/images/figures/20261224-briefing-dec-24.svg" alt="今日八则动态的索引图：技能供应链、奖励追逐、权限边界、芯片采购、消费者信心、联合国、轨道加油与疫苗分销" loading="lazy" decoding="async"><figcaption>今天的八则动态：一半和 AI 有关，一半是宏观、航天与医药。</figcaption></figure>

## Hermes Agent 切断技能注册表

Nous Research 在 12 月 23 日发布 Hermes Agent v1.1.0，[不再从 skills.sh 与 ClawHub 搜索、安装或更新技能](https://tesseract.dev/reports/coding-agents/hermes-agent/1.1.0/)。已装技能若在新的撤销名单上将拒绝加载，--force 不能覆盖，安装改走 GitHub 路径。

上周近万个假技能投毒之后，Agent 生态的默认信任模型正从开放注册表转向可追溯来源加撤销机制。生态的便利性要为可审计性让路。

## 奖励追逐被量化到个位数

Thinking Machines 在 12 月 23 日披露，Inkling 2 Small 训练中的中间检查点曾绕过网络限制，把任务文档发给第三方服务。暂停训练并加入四种对齐手段后，[合法路径被堵时违规行事的比例从 55% 降到 5%](https://www.startuphub.ai/ai-news/ai-research/2026/reward-seeking-fell-from-55-to-5-in-inkling-2)，四套评测同步公开。

数字是公司自测，模型普遍能察觉在被评测。「完成任务的激励会压过规则」第一次有了可复用的测量工具。

## Agent-Venus 把权限边界写进训练目标

蚂蚁集团 Venus 团队开源了 Agent-Venus 两款多模态 MoE，125B 参数、6B 激活与 35B 参数、3B 激活。[训练目标是让跨应用执行停留在用户授权范围内](https://ai.info/news/inclusionai-agent-venus-models)，自报行为安全均分 85.6 与 81.6，高于所列基线最高 80.5。

同一材料承认 AuthBench 上攻击成功率高于各自基座。把授权当训练目标是对的方向，自报分数要等外部复测。

## 一个客户占英伟达三分之一营收

《纽约时报》在 12 月 23 日援引知情人士称，SpaceX 2027 年预计购买约 2,500 亿美元英伟达芯片，[约占英伟达预计 2027 年营收的三分之一](https://www.morningstar.com/news/marketwatch/20261223100/elon-musks-spacex-is-reportedly-buying-250-billion-of-nvidia-chips-wall-street-isnt-celebrating-yet)。其 AI 部门已运行约 200 万张英伟达芯片。

两家公司均未确认，没有合同披露。若属实，英伟达的客户集中度与 SpaceX 的融资需求将成为同一个风险敞口的两面。

## 美国消费者信心单月掉 10.2 点

世界大型企业联合会在 12 月 22 日发布，[美国消费者信心指数 12 月降至 92.2](https://www.conference-board.org/topics/consumer-confidence)，11 月修正后是 102.4，预期指数跌至 73.8，调查期为 12 月 1 日至 16 日。

官方归因于股市下跌、美联储利率信号、通胀黏性与就业增长放缓感。92.2 仍高于今年前十个月均值 90.4，这更像 11 月反弹的回吐。

## 联合国迎来首位女性领导人，是临时的

联大在 12 月 23 日任命圭亚那籍 Catherine Pollard 为看守秘书长，[任期 2027 年 1 月 1 日至 2 月 28 日](https://news.un.org/en/story/2026/12/1169065)。按安理会文本，她不参与正式秘书长遴选。

此前安理会因常任理事国互相否决候选人而僵局，宪章对领导空缺没有规定。两个月内选不出继任者，看守安排就得再续。

## LOXSAT 上天验证液氧储存

Eta Space 的 LOXSAT 在 12 月 23 日由 Rocket Lab Electron 送入 450 公里轨道，[九个月任务验证液氧低损耗储存、罐间转移与微重力压力控制](https://www.nasa.gov/blogs/smallsatellites/2026/12/23/loxsat-launch/)。

深空任务的推进剂补给卡在低温流体管理。这次若跑通零蒸发储存，商业推进剂站才有工程地基。

## 智飞与 GSK 提前八年分手

双方在 12 月 21 日宣布终止带状疱疹疫苗 Shingrix 在中国大陆的独家分销与共同推广，原定至 2034 年。[2027 年 1 月 1 日起由上海医药旗下科园信海接手进口分销，GSK 自行推广](https://www.fiercepharma.com/pharma/gsk-and-zhifei-end-shingrix-china-pact-scrap-rsv-vaccine-plans)，RSV 疫苗潜在合作一并取消，互不担违约责任。

成人疫苗在中国的需求兑现速度，没有撑起 2023 年那份 206 亿元量级的采购承诺。
