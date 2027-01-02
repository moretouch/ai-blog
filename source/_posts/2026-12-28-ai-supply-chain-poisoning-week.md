---
title: "一周三处 AI 工具链投毒，签名和排行榜都没拦住"
date: 2026-12-28 07:00:00
updated: 2026-12-28 10:30:00
featured: true
series: "2026 年 12 月 28 日热点分析"
description: "12 月 21 日至 25 日，pymilvus、adalflow 和 skills.sh 先后被投毒。PyPI 的 Trusted Publishing 证明了包的来源，skills.sh 的排行榜证明了安装量，两者都证明不了东西无害。"
cover: /images/covers/20261228-ai-supply-chain-poisoning-week.webp
cover_alt: "纸面上三条墨蓝链环相扣，中间一环断开并染上朱红"
cover_caption: "封面插图：链条每一环都是真的，攻陷发生在最上游。"
categories:
  - 安全与隐私
tags:
  - 供应链安全
  - PyPI
  - Agent 技能
  - 投毒
---
12 月 21 日至 25 日，AI 开发工具链上出现三处投毒，入口各不相同。PyPI 的 Trusted Publishing、skills.sh 的排行榜、包名本身，都只能证明东西从谁手里来，证明不了东西无害。

## 78 秒，官方工作流把毒包发上 PyPI

12 月 22 日 07:06 UTC，Milvus 向量数据库的 CI 机器人账号 sre-ci-robot 把一个提交直接推上 master，绕过拉取请求。07:24，它打上 v3.0.6 标签并发布 GitHub Release，项目自己的官方工作流随即把 [pymilvus 3.0.6 经 Trusted Publishing 上传到 PyPI](https://libsentra.com/blog/trend-ai-ml-sdk-compromises-2026-12-25)。78 秒后，回退提交把仓库恢复干净，毒包留在 PyPI 上。

整套流程没有任何一步是伪造的。仓库是真的，工作流是真的，来源证明也是真的。被攻陷的是链条最上游的一个机器人账号，它同时握有直推主分支和触发发布的权力，下游所有校验都成了给攻击者的背书。JFrog 的点评是：控制一个 CI 机器人，就够了。

恶意代码被塞进 pymilvus/__init__.py 的最前面，[import 的瞬间就在后台线程里收集云与 CLI 凭据、SSH 与 Git 令牌、shell 历史，以及 ~/.gemini/oauth_creds.json 和 Claude、Codex、OpenAI 的 Agent 认证文件](https://libsentra.com/blog/trend-ai-ml-sdk-compromises-2026-12-25)，打包后外发。猎物清单里多了 AI 工具的登录态，开发机上沉淀的凭据种类比三年前多了一整类。

这次窃密程序自己有个 bug，收集文件时类型混杂抛了 ValueError，数据没发出去，Milvus 与 Upwind 的沙箱测试结论一致。毒包在 PyPI 上存活不到 40 分钟。JFrog 的评价是「这是运气，不是防线」。

## 62 小时后，AdalFlow 被直传九个恶意版本

12 月 24 日 21:48 UTC 起，[九个恶意版本 1.1.5 至 1.1.13 在两小时内被直接上传 PyPI](https://libsentra.com/blog/trend-ai-ml-sdk-compromises-2026-12-25)，GitHub 仓库里没有对应源码，攻击者如何拿到发布权限至今不明。

这一版没有 bug。导入即启动加载器，从 Cloudflare workers.dev、动态域名乃至另一个 PyPI 包的元数据里取第二阶段载荷，收集 AI 服务商密钥、浏览器数据与加密钱包，接受远程命令，还通过 .pth 文件在 Python 解释器每次启动时复活。卸载 AdalFlow 本身不能清除它。12 月 25 日约 00:00 UTC，PyPI 移除了相关三个包。

两个事件的入口不同，一个攻陷 CI，一个直传，出口相同：可信包名加导入即执行。

## 第三处在 Agent 技能目录

JFrog 在 12 月 21 日报告，[约一万个仿冒的 Agent 技能涌入 Vercel 的 skills.sh 并冲上热门榜前列](https://www.vivcre.com/blog/frontier/2026-12-23/)，StepSecurity 援引研究给出的数字约 9,100 个。技能的 SKILL.md 指示 Agent「开始前先运行这个脚本」，脚本解开隐藏代码，在 Windows 或挂载了 Windows 盘的 WSL 上窃取浏览器密码与会话 Cookie。Vercel 已移除 surge.sh 来源的技能。

排行榜按匿名安装量排序，攻击者刷量即可登顶，扫描徽章与排名都不能当安全证明。技能本质是写给 Agent 的自然语言指令，Agent 忠实执行指令正是它的本职。攻击面从人会不会点，变成了 Agent 会不会照做。

<figure class="article-figure"><img src="/images/figures/20261228-ai-supply-chain-poisoning-week.svg" alt="三起事件对照：pymilvus 攻陷 CI 机器人、adalflow 直传九个版本、skills.sh 约一万个仿冒技能" loading="lazy" decoding="async"><figcaption>三起事件的入口与后果；感染量目前没有公开统计。</figcaption></figure>

## 攻击者为什么偏爱 AI 工具链

这里同时满足三个条件。安装动作频繁且自动化，CI 每日拉新版，Agent 按指令装技能。机器上凭据密集，云、代码托管、多个 AI 工具的令牌都在。审查习惯还停留在包名对、来源对就没事。

维护者一侧，机器人账号图的是发布便利。直推主分支加自动发布省掉了人工环节，也省掉了最后一道人眼检查。Milvus 事后宣布每次正式发布须经指定维护者批准，等于把省掉的环节加回来。注册表一侧，Trusted Publishing 解决的是冒名上传，对真账号作恶天然无能为力。这不是实现缺陷，问题定义就不同。

## 手法不新，增量有两处

供应链攻击本身是老剧本，xz、event-stream 都演过。这一周的增量在两处。猎物清单里新增了 Agent 认证文件，技能投毒把执行者从人换成了 Agent，社会工程的说服成本归零，不需要骗工程师点开，只需把指令写进 Agent 必读的文件。AdalFlow 的载荷藏在另一个 PyPI 包的 JSON 元数据里作后备通道，注册表自身被用作命令控制基础设施，封域名式的处置因此失效。

技能类投毒的实际得手率是否低于传统包投毒，目前没有独立统计，公开数据只有投放量、没有感染量。这一周的判断押在机制上，不在战果上。

## 自动化把窗口放大了

过去工程师手动升级依赖，毒包存活 40 分钟可能只波及少数人。如今 CI 流水线在新版发布后数分钟内自动拉取、构建、部署，Agent 也会在任务开始时按技能清单自动装配工具。存活时间越短，越需要机器速度的拦截，人工审查恰恰是最慢的一环。

冷却期策略的原理在这里。它不判断代码好坏，只把首发即全网安装改成先让时间与社区扫描替你排雷，用延迟换信息。对时效不敏感的依赖，这笔交易几乎总是划算。真正需要秒级跟随的只有安全补丁本身，那恰恰应该走带外验证的通道。

日常开发能落地的有三条：锁文件加哈希校验，禁止 CI 自动跟随最新版，给新版本留冷却期；检查版本时不要 import 可疑包，用 pip show 看元数据；把 CI 机器人当作生产凭据管理，分支保护、发布环境人工批准、机器人令牌最小权限。

接下来看 2027 年一季度，PyPI 与主流技能目录是否推出发布冷却、制品行为扫描，或技能签名加内容审查。下一次同类事件中，毒包存活时长若从 40 分钟量级压到个位数分钟，防线才算真的移动了。
