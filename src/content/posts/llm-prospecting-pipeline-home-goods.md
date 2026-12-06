---
title: "外贸开发信中间三步交给大模型，哪些能放手哪些要人工"
tool: "Alsona × Snov.io"
author: "ai_bomb"
pubDatetime: 2026-12-06T11:12:00+08:00
description: "一个人做外贸开发，最费工夫的是从几十个职位里挑出真管采购的人。同一批美英家居品牌交给 Gemini 和 ChatGPT 去分，两边都没分错；可先找谁、首封信第一句怎么写，还得自己改。附提示词全文。"
tags:
  - 外贸获客
  - 工作流串联
faq:
  - q: "这条提示词要付费版大模型才能用吗？"
    a: "这次 Gemini 用的是网页版 Pro 账号，ChatGPT 用的是客户端，都没有接 API，只是新开对话粘贴一条消息。免费版能不能跑出同样的结果，我们没有试过；数据量在几十条职位以内，可以先用手头的版本试一次再对照。"
  - q: "模型分职位全对，还需要人工看吗？"
    a: "确定的那部分可以直接用，人只需要看两类：模型自己标了“拿不准”的，以及职称里同时带 Operations、Sales、Office、Logistics 这类词的复合岗位。这次 71 条里有 7 条属于后者，两个模型有 3 条归法不同。"
  - q: "开发信开头能不能直接写“看到你们在招人”？"
    a: "不建议。招聘信号只说明公司在扩张，证明不了对方要找新供应商；这次 Arteriors Home 被工具解读出来的那条招聘原帖是应收账款岗。更稳的写法是从对方公开的职位职责或品类分工起头。"
---

做家具、家纺和家居饰品的外贸业务员，或者一个人跑业务的小工厂老板，开发海外客户时，前后两段已经有趁手的工具：前面用 [Alsona](https://www.alsona.com/?via=ai-bomb&via_subid=blog_body) 看海外品牌的招聘与团队扩张信号，后面用 [Snov.io](https://snov.io/?fp_ref=ai_bomb&sub_id=blog_body) 按官网域名查联系人、验邮箱、建发信序列。两类工具的分工和基础用法，在《[找海外买家先看卡在哪：查邮箱和盯招聘信号的分工](/posts/snov-vs-alsona-find-buyers/)》和《[家居外贸找海外买家，先筛扩招品牌再锁定采购本人](/posts/home-goods-buyers-alsona-snov/)》里写过。

卡住单人团队的是中间那段手工活：拿到十来家公司的招聘信号和几十条职位明细后，要一条条分清谁是真管下单的买手、谁只管网站排品或视觉陈列；要定先联系哪几家；还要给排在前面的公司写一句不空泛的英文开头。

这段交给通用大模型，能省掉多少核对，又会错在哪里？我们沿用 2026 年 12 月 1 日在《[家居外贸找海外买家，先筛扩招品牌再锁定采购本人](/posts/home-goods-buyers-alsona-snov/)》里跑出的数据（16 家美英家居品牌名单、3 家品牌的招聘证据原文、10 个官网域名查到的 71 条职位记录），12 月 6 日用同一条固定提示词，分别交给 Gemini（网页版，Pro 账号）和 ChatGPT（客户端）。两边都是新开对话、不带历史，只发一条消息，答完不再接着问。

跑模型之前，我们先按家居篇人工核对的口径，把 71 条职位逐条标好答案，并排出人工优先联系的前 5 家，再把两个模型的结果放进去对照。样本只有 16 家公司、71 条职位，结论只代表这一批数据，不能当成模型的通用准确率。

## 一、固定提示词和输入数据

三件事（排先后、分职位、写开头）放在同一条提示词里，在网页版或客户端里直接粘贴就能跑，不用接 API。下面是这次原样使用的全文：

```text
我是做家具和家居用品出口的中国工厂，准备给美国和英国的家居品牌发开发信。下面有三块数据：一是 16 家家居品牌的名单（来自招聘信号工具，带评分），二是其中三家的招聘或团队扩张证据，三是其中 10 家官网域名在邮箱查找工具里查到的职位列表。请只根据这些数据，完成三件事：

1. 排先后：选出最值得先联系的 5 家，按先后排序，每家一句理由。理由只能用数据里有的信息。
2. 分职位：把数据三里每一条职位分成三类之一：采购寻源（直接管供应商、下单）、商品企划（影响选品，但不一定对接工厂）、无关（视觉陈列、站点运营、客服、物流、财务等）。用表格列出：域名、职位、分类。每个域名再标出“首封信建议发给哪个职位”。
3. 写开头：给你排名前 3 的公司，各写一句英文开发信开头（不超过 30 个词）。只能引用数据里出现的事实，比如招聘或扩张信号；数据里没有的产品、数字、新闻一律不写。

数据里没有的信息不要补，拿不准的直接说拿不准。
```

提示词后面接三块数据，换成自己的品类和名单时照这个格式准备：

- **数据一（公司名单）**：公司名、国家、官网域名、[Alsona](https://www.alsona.com/?via=ai-bomb&via_subid=blog_body) 联系人数和最高评分。后台里自己写的备注不放，免得提前告诉模型哪家是误命中。
- **数据二（招聘或扩张证据）**：有证据的几家，贴 Alsona 里的英文 Finding 原文和 Evidence 说明。
- **数据三（职位列表）**：每个域名一段，职位一行一条，重复的照原样重复（比如 Lulu and Georgia 的 6 条 `Assistant Buyer` 写满 6 行）；查不到的域名注明无结果。数据里不要透露你自己的分类。

发给模型的内容里不放真人姓名、邮箱和个人档案链接。

## 二、分职位：确定的 64 条两边全对，7 条两可岗位要人定

按家居篇的人工口径，71 条职位里 64 条归属明确（采购寻源 30 条、商品企划 21 条、无关 13 条），另有 7 条是两可岗位：只看英文职称，归进相邻两类都说得通。

**64 条确定项，Gemini 和 ChatGPT 都没有判错一条。** 几类容易把业务员带偏的“伪采购岗”，两个模型都分对了：

- **电商站点排品（Site Merchandiser）**：Lulu and Georgia 名下 4 条（如 `Associate Site Merchandiser`、`Senior Site Merchandiser, E-Commerce`），都归为无关。
- **视觉陈列（Visual Merchandiser）**：Arteriors Home 和 BLU DOT 名下 3 条，都归为无关。
- **交易平台客服**：Chairish 的 `buyer and seller support specialist` 虽然带 buyer，两个模型都认出是客服。
- **物流与库存分析**：Branch 名下 4 条带 `Logistics`、`Fulfillment`、`Inventory Management` 的供应链岗，以及 Joon Loloi 的 `Ecommerce Specialist, Site Operations & Merchandising`，都归为无关。

![Gemini 的职位分类表局部：两条视觉陈列岗判为无关，Buyer/Logistics 注明兼物流](/images/ai-pipeline/gemini-classification.jpg)

分歧都在 7 条两可岗位上，其中 3 条两个模型归法不同：

| 域名 | 职位 | 人工口径 | Gemini | ChatGPT | 人工复核看什么 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| artichoke.co.uk | Office and Procurement Assistant | 采购寻源 / 无关 | 采购寻源（注明拿不准：偏行政） | 采购寻源（列为首封推荐） | 小公司可能兼管物料采购，也可能只管办公用品 |
| arteriorshome.com | Buyer/Logistics | 采购寻源 / 无关 | 采购寻源（注明兼物流） | 采购寻源 | 同公司已有纯 Buyer 或 Sourcing 岗，就先找纯采购 |
| bludot.com | Vice President, Assortment, Design and Visual Merchandising | 商品企划 / 无关 | 商品企划 | 商品企划（标注暂归） | 含 Assortment 选品，但同公司已有全球寻源 VP，不必先找 |
| bludot.com | Ecommerce Merchandising Manager | 商品企划 / 无关 | 无关 | 无关（标注暂归） | 偏网站排品还是电商渠道选品 |
| chairish.com | Merchandising Operations Manager | 商品企划 / 无关 | 无关 | 商品企划（标注暂归） | 偏内部商品流程，通常不直接对接工厂 |
| shopharbour.com | Key Account Merchandising（B2B & B2C，The Middle East • Australia） | 商品企划 / 无关 | 无关 | 商品企划（注明是否选品拿不准） | 面向中东和澳洲大客户，看自己的目标市场 |
| shopharbour.com | Head of Sales & Merchandising, Asia Pacific | 商品企划 / 无关 | 无关 | 商品企划（注明是否选品拿不准） | 偏亚太区销售，是否管选品要另查 |

![职位分类对照：典型无关项与全部 7 条两可岗位](/images/ai-pipeline/compare-job-classes.jpg)

所以分职位这一步可以交给模型：几十条英文职称拉成初筛表，人不用从头读，只看模型标了“拿不准”的，以及职称里同时带 `Operations`、`Sales`、`Office`、`Logistics` 的几行，结合自己卖的品类和目标市场决定。

## 三、排先后：前 3 家一致，第 5 家 ChatGPT 选偏了

人工按家居篇的思路，综合招聘扩张证据、[Alsona](https://www.alsona.com/?via=ai-bomb&via_subid=blog_body) 评分、[Snov.io](https://snov.io/?fp_ref=ai_bomb&sub_id=blog_body) 查到的采购寻源岗数量和职级，排出的前 5 是：Arteriors Home、Lulu and Georgia、Joon Loloi、Harbour、BLU DOT。

两个模型的排法：

- **前 3 家相同**：两个模型都选了 Arteriors Home、Joon Loloi、Lulu and Georgia，都把有扩张证据（5 个在招岗位、6 个月招聘增长 67%、6 个职能扩张）的 Joon Loloi 排在没有扩张证据的 Lulu and Georgia 前面。按输入的数据看，讲得通。
- **第 4 家都选了 Branch**：人工第 5 选的是评分 67、但有 3 条高职级全球寻源和采购岗的 BLU DOT；两个模型都选了评分 85、查到 1 位产品开发与全球寻源高级总监（`Sr Director of Product Development & Global Sourcing`）的 Branch。只有一个联系人，退路比 BLU DOT 窄，但按数据也说得通。
- **差别在第 5 家**：Gemini 选了 Harbour（评分 83，有 `Procurement Officer`、`Custom Buyer`、`Associate Buyer` 3 条明确的采购岗），还主动写了为什么不选 Artichoke：Artichoke 虽有 85 分和 3 个职能扩张，但只查到 1 名行政兼采购助理。ChatGPT 则把 Artichoke 排进了第 5，跳过了 Harbour 和 BLU DOT。

![16 家家居品牌优先联系前 5 名三方对照](/images/ai-pipeline/compare-top5.jpg)

Artichoke 这个例子说明，模型容易被“评分高、有招聘证据”这两个显眼的指标带走，忽略职位列表里其实没有真正管采购的人。照着 ChatGPT 的名单往下做，就会把力气花在一家只有行政兼采购助理的公司上，漏掉采购岗齐全的品牌。名单可以让模型先排，入围的几家有没有真买手，要人再核一遍。

## 四、写开头：没编事实，但把“招人”当成了“要采购”

提示词对开头有两条硬要求：不超过 30 个词；只用数据里出现的事实，不补产品、数字和新闻。两个模型给各自前 3 家（正好都是 Arteriors Home、Joon Loloi、Lulu and Georgia）写的句子：

| 公司 | Gemini | ChatGPT |
| :--- | :--- | :--- |
| Arteriors Home | Saw that Arteriors Home currently has 11 open roles with Operations expanding; as a Chinese furniture and home goods factory, we would like to support your sourcing team. | Since your China office handles product development and sourcing, I wanted to introduce our factory in China, where we make furniture and home goods for export. |
| Joon Loloi | Noticed Joon Loloi has 5 open roles with Operations and Quality Assurance expanding; as a Chinese furniture and home goods factory, we'd love to support your sourcing. | I noticed that Operations is among the teams expanding at Joon Loloi and wanted to introduce our furniture and home goods factory to your purchasing team. |
| Lulu and Georgia | Saw that Lulu and Georgia maintains a dedicated furniture buying and sourcing team; as a Chinese furniture and home goods factory, we would like to introduce our manufacturing capabilities. | Given your role as Senior Buyer for furniture at Lulu and Georgia, I wanted to introduce our factory in China and ask how you prefer to hear from prospective suppliers. |

对下来有两点：

1. **两个模型都守住了不编事实。** 6 句都在 30 词以内，没有冒出数据里没有的产品线、融资或新闻；Lulu and Georgia 在数据二里没有招聘信号，两个模型都没有给它编扩张，而是从数据三的职位起头。
2. **毛病在推理上：招人不等于要换供应商。** Gemini 给 Arteriors Home 的那句，把“11 个在招岗位、运营在扩张”直接接上“想支持你们的采购团队”。可在《[家居外贸找海外买家，先筛扩招品牌再锁定采购本人](/posts/home-goods-buyers-alsona-snov/)》里核过，工具解读出来的那条 Arteriors Home 招聘原帖是德州的应收账款岗（Accounts Receivable），和找中国工厂下单没有直接关系。ChatGPT 在排序前先写了一句“现有数据无法确认各公司是否正在引入新供应商”，给 Arteriors Home 的开头也没用招聘数字，落在 `China Branch Office Product Development & Sourcing` 这个职位上，分寸更稳。

招聘信号只说明公司在扩张、可以排在前面跟进，证明不了对方在找新供应商。首封信拿“看到你们在招人”去套采购需求，买手读着会觉得生硬。改法是**只用对方公开的职位职责或品类分工起头**。比如给 Arteriors Home 的中国办事处开发寻源岗：

> Since your China office oversees product development and sourcing for Arteriors Home, I'd like to share our furniture and home goods factory catalog for your reference.

给 Joon Loloi 的采购协调岗：

> Reaching out to Joon Loloi's furniture purchasing team—we are a Chinese furniture and home goods factory and would appreciate knowing your process for reviewing new suppliers.

这类开头不猜对方为什么招人，也不假设对方缺供应商，只说对方公开的岗位和自己是谁。

## 五、分工：哪步交给模型，哪步自己做

| 环节 | 谁来做 | 怎么做 |
| :--- | :--- | :--- |
| 筛扩张品牌、拿招聘证据 | 工具（[Alsona](https://www.alsona.com/?via=ai-bomb&via_subid=blog_body)） | 设好行业、地区和规模，导出公司名单和信号原文 |
| 按域名查职位、验邮箱 | 工具（[Snov.io](https://snov.io/?fp_ref=ai_bomb&sub_id=blog_body)） | 查目标域名的联系人，优先用验证为有效的邮箱，剔除误命中公司 |
| 职位初筛分类 | 交给大模型 | 用上面的固定提示词，把几十条职位分成采购寻源、商品企划、无关三类 |
| 两可岗位 | 自己定 | 只看模型标“拿不准”的和带行政、物流、区域销售、运营字样的几行 |
| 定先联系谁 | 模型先排，自己核 | 核入围的几家是不是真有采购决策人，避开只有行政助理的高分公司 |
| 首封信开头 | 模型起草，自己改 | 删掉把招聘数字当成采购需求的说法，改从具体职位或品类起头 |
| 建发信序列 | 工具（[Snov.io](https://snov.io/?fp_ref=ai_bomb&sub_id=blog_body)） | 把核定的邮箱和开头导回发信工具 |

大模型在这里做的是初筛和起草，把几十条英文职位的分类、名单初排和开头草稿先做出来。两可岗位怎么归、高分但没有买手的公司要不要剔、首封信说到什么分寸，还是要业务员按自家产品和目标市场过一遍。

名单和开头定下来后，最后一步是导回 [Snov.io](https://snov.io/?fp_ref=ai_bomb&sub_id=blog_cta) 建邮件序列，或者配一页定制落地页一对一发。这一段的设置和要避开的坑，见《[开发信进垃圾箱领英受限：Snov.io进阶三招](/posts/snov-io-multichannel-outreach/)》和《[开发信插一客一页：Snov.io联动GenPage](/posts/snov-io-genpage-one-page-per-buyer/)》。想先拿到自己行业的招聘信号名单，可以试 [Alsona](https://www.alsona.com/?via=ai-bomb&via_subid=blog_cta)（各档有 7 天免费试用，要绑卡，到期前不取消会扣费）。
