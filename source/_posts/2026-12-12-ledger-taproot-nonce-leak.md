---
title: "Ledger 旧版比特币应用泄露私钥信息，约 1.1 BTC 已被盗"
date: 2026-12-12 08:00:00
updated: 2026-12-12 08:00:00
featured: false
series: "2026 年 12 月 12 日热点分析"
description: "Ledger 在 12 月 11 日确认旧版比特币应用的签名随机数生成存在缺陷。同一 bc1p 地址签得越多，攻击者越能从链上历史签名反推私钥。22 个地址被清空约 1.1 BTC，潜在暴露上限约 1211 BTC。"
cover: /images/covers/20261212-ledger-taproot-nonce-leak.webp
cover_alt: "纸面上许多墨蓝小点沿一条弧线排列，弧线末端有一点朱红脱离轨道"
cover_caption: "封面插图：代码绘制。每多一个签名样本，弧线就多暴露一段。"
categories:
  - 安全与治理
tags:
  - Ledger
  - Taproot
  - 硬件钱包
  - Schnorr 签名
---
Ledger 在 12 月 11 日确认，它的旧版比特币应用存在一个签名缺陷。缺陷出在 Schnorr 签名随机数（nonce）的生成方式上。同一个 bc1p 地址签过的交易越多，攻击者能从链上公开签名里反推私钥的样本就越多。Ledger 要求凡是用低于 2.6.0 的应用从 bc1p 地址发过币的用户，把整个账户视为可能已经暴露，立即转移资金。

12 月 1 日到 10 日，22 个 Taproot 地址被清空，合计约 1.1 BTC。每个地址都签过 61 次以上的输入。Satflow 联合创始人 Robert Clarke 在 12 月 10 日晚先公开警告。他协助的受害者只有 Taproot 地址被盗，同一助记词下的其他地址完好。

## 修复在 11 月就发布了，更新日志没提

时间线要从 10 月说起。10 月 19 日，Ledger 的代码库合并了一项名为「Improve BIP-340 conformance」的修改。这项修改把 Taproot 签名 nonce 的生成方式，从只依赖设备硬件真随机数发生器，改成 BIP-340 推荐的合成 nonce 方法。合成方法把私钥和消息哈希一并纳入计算，单一随机源失效时不至于致命。

11 月 12 日发布的比特币应用 2.6.0 包含了这项改动。更新日志里没有提及。Ledger 现在称 2.6.0 是「通用安全加固」，不是针对已知利用的修复。它没有回答三个问题：何时知悉漏洞、为什么 11 月没有提示用户转移资金、是否赔偿。

在 [The Block 12 月 11 日的报道](https://www.theblock.co/news/business/2026-12-11-ledger-confirms-flaw-in-older-bitcoin-app-versions-urges-affected-taproot-users-to-move-funds-today-454711)中，Ledger 给出的转移顺序写得很具体。优先转到更新后设备生成的新助记词。至少转到不同账户或 bc1q 地址。只换同一账户的下一个地址不够。

<figure class="article-figure"><img src="/images/figures/20261212-ledger-timeline.svg" alt="时间线：10 月 19 日合并 nonce 修改，11 月 12 日 2.6.0 发布，12 月 1 日到 10 日 22 个地址被清空，12 月 11 日 Ledger 确认漏洞" loading="lazy" decoding="async"><figcaption>时间线按公开报道整理。2.6.0 的更新日志未提及这项改动。</figcaption></figure>

## 1211 BTC 是上限，不是实际风险数

[Cointelegraph 的报道](https://cointelegraph.com/news/ledger-bitcoin-taproot-flaw-patched-november)引述了 Galaxy Research 的估算。约 52000 个签过约 55 次以上输入的 Taproot 地址，持有约 1211 BTC，约占比特币供应量的 0.006%。这个数字统计的是所有签名器上签过 55 次以上的地址集合。它是暴露的天花板，不是 Ledger 用户的实际风险数。已盗的 1.1 BTC 约占这个上限的 0.09%。

受影响范围 Ledger 已经划清。只有从 bc1p 地址发过币的 Taproot 账户受影响。bc1q 地址、嵌套 SegWit、旧式地址、只收不发的 Taproot 账户和助记词本身都不受影响。Ledger 称约 1 BTC 的转账与潜在利用一致。Galaxy 称问题「几乎可以确定」只在 Ledger 应用里，其他签名器没有涉入。[Bitcoin Magazine 的报道](https://bitcoinmagazine.com/news/ledger-confirms-flaw-in-older-bitcoin)记录了同样的确认口径。

## 签名本身是信息泄露通道

Schnorr 和 ECDSA 签名的安全性，高度依赖 nonce 的不可预测性和无偏性。nonce 如果带有可以统计的偏差，每多一笔公开签名，攻击者就多一条方程。样本足够多，私钥就能解出来。PlayStation 3 和 Android SecureRandom 的 nonce 事故属于同一类问题。

硬件钱包的卖点是私钥不出设备。这次事故说明，私钥不出设备还不够。签名离开设备时带走了多少信息，同样决定安全边界。地址复用在这里也换了性质：它过去主要是隐私问题，这次它把签名样本堆在同一把钥匙上，直接变成安全问题。

用 Ledger 且从 bc1p 地址发过币的人，操作顺序不能反。先更新应用，再转移资金。顺序反了，新签名会继续泄露。借更新提示行骗的钓鱼消息也要提防。被盗金额如果停留在个位数 BTC，这是一次可控的厂商事故。如果出现针对高余额复用地址的批量清仓，说明利用方法已经扩散。Ledger 会不会公布完整的技术复盘和知悉时间线，是下一步最该看的。
