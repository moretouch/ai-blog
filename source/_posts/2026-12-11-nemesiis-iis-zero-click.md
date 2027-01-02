---
title: "微软给 IIS 打上补丁几小时后，攻击者就开始大规模利用这个漏洞"
date: 2026-12-11 07:00:00
updated: 2026-12-11 07:00:00
featured: true
series: "2026 年 12 月 11 日热点分析"
description: "Searchlight Cyber 借助 AI 审查发现 IIS 经典 ASP.NET 的远程代码注入漏洞，12 月 2 日报告微软，12 月 8 日补丁发布，次日 CISA 就把它列入已知被利用目录。Huntress 统计到 3004 台服务器被针对。"
cover: /images/covers/20261211-nemesiis-iis-zero-click.webp
cover_alt: "墨蓝网格上裂开一道朱红色的缝，细线从裂口向外扩散"
cover_caption: "封面插图：代码绘制。一道裂口出现在看似整齐的网格里，扩散的速度比修补快。"
categories:
  - 安全与治理
tags:
  - IIS
  - CVE-2026-142748
  - 漏洞利用
  - AI 辅助审查
---
Searchlight Cyber 的研究者 Adam Kues 在用 AI 辅助审查 IIS 代码时，发现了一个可以远程执行代码的漏洞。他在 12 月 2 日和 OpenAI 一起把问题报告给微软。微软在 12 月 8 日发布修复。补丁发布后几小时，安全厂商就观测到了实际攻击。12 月 9 日，美国网络安全和基础设施安全局（CISA）把这个漏洞列入已知被利用漏洞目录。

这个漏洞编号为 CVE-2026-142748，CVSS 评分 9.8。它影响经典 ASP.NET，也就是跑在 .NET Framework 上的旧式 Web 应用。攻击者发送一个精心构造的 HTTP 请求，就能在应用池账户的权限下执行任意代码。默认安装的服务器就可以被利用，不需要管理员先部署自定义应用。ASP.NET Core 和 .NET 5 以后的版本不受影响。微软这次的修复覆盖 .NET Framework 3.5 以及 4.6.2 到 4.8.1。

## 三处旧缺陷串成一条链

Kues 把这个漏洞描述为一条纯逻辑链。旧式路径规范化、无 Cookie 会话重写、VB.NET 源码生成，这三处缺陷单独看都不致命，串在一起就能让攻击者把代码注入服务器。整条链不依赖内存破坏，所以利用的稳定性比常见的内存类漏洞更高。

在 [Censys 的技术分析](https://censys.com/blog/nemesiis-cve-2026-142748-technical-analysis)中，团队在实验室里对 Windows Server 2012 R2 到 2025 做了端到端复现，确认默认配置可以被打穿。Censys 估计，面向互联网的主机里约有 149 万台运行着带经典 ASP.NET 的 IIS，占它所见 IIS 服务器的约 75%。补丁发布次日，这些主机里显示为已修复版本的比例只有个位数。

[BleepingComputer 在 12 月 9 日的报道](https://www.bleepingcomputer.com/news/security/nemesiis-flaw-exposes-microsoft-iis-servers-to-zero-click-attacks/)记录了利用开始的时间。VulnCheck 和 Bitdefender 在 12 月 9 日观测到攻击。Huntress 统计到 12 月 10 日 14:34（UTC）为止，超过 3004 台服务器、约 2724 个组织被针对。观测到的后续动作包括挖矿程序、Web Shell、机器密钥窃取和 Cobalt Strike 后渗透。

<figure class="article-figure"><img src="/images/figures/20261211-nemesiis-timeline.svg" alt="从 12 月 2 日报告微软到 12 月 10 日 Huntress 统计超过 3004 台服务器被针对的时间线" loading="lazy" decoding="async"><figcaption>时间线按公开报道整理。Huntress 的数字来自单一厂商遥测，不是全球受害总数。</figcaption></figure>

## 微软和研究者的说法对不上

微软在公告中说，利用这个漏洞需要「特定条件」。它的 CVE 记录只列了 Windows Server 2016 及以后的版本，也没有给 2012 和 2012 R2 提供修复。Searchlight、Huntress 和 Censys 的实测结果与这个说法不一致：三家都表示默认配置可以利用，2012 系列同样受影响。

还有一处细节容易误导排查。服务器返回 404 或 500，并不说明它已经打了补丁。攻击路径里嵌有和构建版本绑定的目录名，换对字符串就能打穿。Censys 给出的可靠核查办法只有一个：看 System.Web.dll 的文件版本。

Bitdefender 还报告了 Mallox 勒索软件的部署尝试。这条消息到 12 月 11 日为止没有其他来源确认，先放在未证实一栏。

## 补丁节奏跟不上利用速度

这次事件里，攻防两端都被 AI 加快了。防御方用模型审查二十年前的遗留代码逻辑，找到了一条人工审计多年没有发现的链。攻击方拿到补丁后逆向对比差异，几小时内做出了可用的利用代码。公开的验证代码随后把门槛降到照着脚本就能打的水平。

经典 ASP.NET 撑着大量企业内部系统。Exchange、远程桌面 Web 访问、WSUS 等服务都跑在同一条管线上。一台对外的 IIS 服务器被拿下，攻击者拿到的往往不只是这一台机器。

按月度窗口打补丁的组织，这次会把暴露期整段留给攻击者。能把影响控制住的做法在时间上都很靠前：补丁发布当天部署，轮换机器密钥，并把 12 月 8 日之后仍未修复的服务器按已经失陷来排查。CISA 给联邦机构定的修复期限是 12 月 12 日。微软会不会补发 2012 系列的修复、会不会把「特定条件」说清楚，是接下来几天能直接观察到的两件事。
