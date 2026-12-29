---
title: "地图找客户缺邮箱，G Maps Extractor"
tool: "G Maps Extractor"
author: "ai_bomb"
pubDatetime: 2026-12-17T09:55:00+08:00
description: "从谷歌地图抓出海外批发商的电话和官网，准备发邮件才发现表里没邮箱。我们用圣保罗汽配批发商跑了一遍 G Maps Extractor，把免费档限制、和 Lobstr.io 的差别以及两种补邮箱方案的成本算清楚。"
tags:
  - 外贸获客
faq:
  - q: "G Maps Extractor 免费档能导出表格、看到邮箱吗？"
    a: "不能。免费档每月 1,000 条，只能在线预览，预览里邮箱和 Facebook、Instagram、LinkedIn 等列是空的；点 Download 会弹出升级窗口，CSV/Excel/JSON 导出和邮箱、社媒都要付费档才解锁。我们用免费档抓圣保罗汽配批发商，一次返回 141 条，前 20 条电话 20 条全有、官网 18 条。"
  - q: "G Maps Extractor 和 Lobstr.io 抓同一个词，结果差在哪？"
    a: "G Maps Extractor 提交一次就返回 141 条，不用翻页，但没有结果上限、语言和国家选项，一次扣完对应条数，结果会混进其他城市；Lobstr.io 每页 20 条要翻页，免费档能导出 CSV，表里没有邮箱列。两边前 20 条按 Place Id 对照，有 11 家重合。"
  - q: "只要邮箱的话，该选哪种方案？"
    a: "只要电话和官网，Lobstr.io 便宜，Starter $20/月约 $0.10/1,000 行；再把官网域名放进 Snov.io 这类工具查邮箱，Snov.io 免费档每月 50 credits。想一张表里直接带邮箱和社媒，G Maps Extractor 云端版 Lite $19/月含 20,000 条和 10 个决策人邮箱，约 $0.95/1,000 条（官网，2026-12-17）。"
---

你在做南美或东南亚批发生意，靠谷歌地图找客户时，好不容易抓出一批本地分销商的电话和官网，转头准备写一对一开发信，才发现导出的表格里压根没有邮箱。按邮件开发的外贸业务员，只能把表里的官网域名再导进找邮箱的工具里二次查询，多走一道工序。[G Maps Extractor](https://gmapsextractor.com/?via=aibomb&via_subid=blog_body) 的官网写着付费档能把商家邮箱和社媒主页直接放在同一张表里，省去来回倒表的麻烦。

本文接着《[谷歌地图找客户太慢，Lobstr.io批量导电话](/posts/lobstr-google-maps-leads/)》往下写。那篇我们用 [Lobstr.io](https://app.lobstr.io/?ref=aibomb) 抓过巴西圣保罗的汽配批发商，表里电话和官网齐全，但没有邮箱列；这次我们用一模一样的关键词跑了一遍 [G Maps Extractor](https://gmapsextractor.com/?via=aibomb&via_subid=blog_body) 的云端免费档，把两边抓回来的差别、免费档能做什么、以及什么情况值得付 $19 给你算清楚。

## 同一组关键词跑一遍，两边抓回来的名单差别

12 月 17 日，我们在 [G Maps Extractor](https://gmapsextractor.com/?via=aibomb&via_subid=blog_body) 后台打开 `Dashboard → Online Scraper`（云端版），在关键词输入框里填入和之前完全一致的查询词：`auto parts distributor in São Paulo, Brazil`。

![G Maps Extractor 云端版查询设置页，填入 auto parts distributor in São Paulo, Brazil](/images/gmaps-extractor/setup.jpg)

点一次 `Submit` 提交后，不用像 [Lobstr.io](https://app.lobstr.io/?ref=aibomb) 那样每 20 条点一次翻页，后台自动跑完并生成 1 份 CSV 文件，一共返回 141 条商家记录。账号的月度免费额度也跟着从 `0 / 1000` 变成 `141 / 1000`。

![任务完成，免费额度从 0/1000 变成 141/1000](/images/gmaps-extractor/task-done.jpg)

我们这次用的是免费档，没法下载原表，只能点 `View` 在线看预览。看预览里的前 20 条，20 家的谷歌地点 ID（Place Id）各不相同，电话 20 条全有，官网字段有值的 18 条。拿这前 20 条去和 12 月 15 日 [Lobstr.io](https://app.lobstr.io/?ref=aibomb) 翻 5 页 100 行、按商家去重后的 80 家逐家按 Place Id 对照，精确对上 11 家，另外 9 家不在 [Lobstr.io](https://app.lobstr.io/?ref=aibomb) 那 80 家名单里。即便搜的是同一个词，两个工具抓回来的商家名单也有相当一部分不重合。

换成你自己的市场时，做法完全一样：把 `auto parts distributor in São Paulo, Brazil` 里的品类和城市替换掉，比如做墨西哥五金批发就填 `hardware wholesaler in Monterrey, Mexico`，提交一次就能看这个城市能拉出多少家本地商家。

## 免费档不能下载、不给邮箱，用之前要留意的限制

在决定要不要注册试用之前，[G Maps Extractor](https://gmapsextractor.com/?via=aibomb&via_subid=blog_body) 免费档的几项实际限制你得心里有数。

预览页面里能看到 `Emails`、`Facebook Links`、`Instagram Links`、`Linkedin Links` 这些字段，但在免费档下，前 20 条的这些列全部是空白的。点 `Download` 下载文件，页面会弹出 `Upgrade Your Plan` 升级窗口，提示升级付费档才能解锁三项功能：`CSV/Excel/JSON` 导出、每个任务上限 50 个关键词，以及邮箱和社媒数据。也就是说，免费档只能让你在线翻看基础资料和电话官网，带不走表格，也看不到邮箱。

![免费档只能在线预览，141 行结果](/images/gmaps-extractor/preview.jpg)

![点 Download 弹出升级窗口，导出和邮箱社媒要付费](/images/gmaps-extractor/upgrade.jpg)

其次，云端版的提交页面只有一个关键词输入框，没有结果条数上限、语言或国家选项。你点一次提交，系统搜出多少条就一次从月额度里扣掉多少条，像这次搜出 141 条，免费额度直接扣掉 141 条，没法设成“先抓 30 条看看”。

再一个要留意的是地区溢出。因为没有国家或城市限定框，我们搜圣保罗，返回的结果里还是混进了一部分里约等其他城市的商家，拿到完整表准备联系前，还要自己按城市字段筛一遍。

这里的局限性是：我们这次全程在免费档操作，没有开付费档，所以邮箱和社媒的实际效果不在这次预览里。按官网定价页写的，云端版付费档从 Lite 起包含商家邮箱、社媒链接和 `CSV/Excel/JSON` 导出，同时附带一定数量的决策人邮箱（官网，2026-12-17）。

## G Maps Extractor 和 Lobstr.io 正面对照

把两边云端版的抓取方式、免费档权限和入门付费档价格摆在一起，差别一目了然：

| 对比项目 | G Maps Extractor（云端版 Online） | Lobstr.io（Google Maps: Search places） |
| :--- | :--- | :--- |
| 同词一次抓多少 | 提交 1 次返回 141 条 | 翻 5 页共 100 行，按商家去重 80 家 |
| 要不要手动翻页 | 不用翻页，一次跑完 | 每页上限 20 条，需逐页翻页 |
| 免费档能否导出 | 不能下载，只能在线预览 | 可导出 CSV |
| 表里有没有邮箱和社媒 | 免费档空白；官网写付费档包含 | 无邮箱列，官网说明不抓邮箱 |
| 免费额度 | 1,000 条/月（官网，2026-12-17） | 100 credits/月，上限约 2,000 行（官网，2026-12-17） |
| 入门付费档价格与条数 | Lite $19/月，20,000 条 + 10 个决策人邮箱（官网，2026-12-17） | Starter $20/月，10,000 credits，上限约 200,000 行（官网，2026-12-17） |
| 折算每千条成本 | 约 $0.95/1,000 条（官网，2026-12-17） | 约 $0.10/1,000 行；按 80% 去重率约 $0.125/1,000 家（官网，2026-12-17） |

文中价格为 2026 年 12 月 17 日发文时核实，实际价格以官网最新为准。

[G Maps Extractor](https://gmapsextractor.com/?via=aibomb&via_subid=blog_body) 云端版除了 $19/月的 Lite 档，往上还有 Basic（$49/月，80,000 条，25 个决策人邮箱）、Growth（$99/月，250,000 条，50 个决策人邮箱）和 Professional（$149/月，500,000 条，100 个决策人邮箱），折算每千条成本从约 $0.95 降到约 $0.30（官网，2026-12-17）。单论抓商家基础资料的价格，[Lobstr.io](https://app.lobstr.io/?ref=aibomb) 便宜很多，同样花 $20 左右，能拉的数据量高出一个量级。

## 按你的开发方式，两条路怎么选

工具本身没有高下，看你平时怎么联系客户。

如果你主要是拿电话、官网做筛选，或者习惯把“抓谷歌地图名单”和“找采购邮箱”分成两步来做，直接用 [Lobstr.io](https://app.lobstr.io/?ref=aibomb) 更划算。免费档就能把 CSV 导出来，Starter 档 $20/月折合去重后每千家才一毛多美元（官网，2026-12-17）。表里挑出符合条件的独立官网域名后，再丢进 [Snov.io](https://snov.io/?fp_ref=ai_bomb&fp_sid=blog_body) 这类找邮箱工具里查企业邮箱，[Snov.io](https://snov.io/?fp_ref=ai_bomb&fp_sid=blog_body) 的 Trial 免费档每月有 50 credits（官网，2026-12-17），够你先查几十家意向批发商，后续量大了再按需升级。

如果你的开发流程以邮件为主，不想在两个工具之间来回倒域名，希望一张表里直接带上邮箱和社媒链接，可以先用 [G Maps Extractor](https://gmapsextractor.com/?via=aibomb&via_subid=blog_body) 的免费档跑一两组自己的行业和城市词，在线预览看看这个城市能抓出多少家、电话和官网全不全（记得每次提交会一次扣掉全部结果条数）。确认目标城市的商家数量和质量合用，再开 $19/月的 Lite 档导表，按城市和类目筛干净后，针对每家批发商的业务逐一写一对一开发信。
