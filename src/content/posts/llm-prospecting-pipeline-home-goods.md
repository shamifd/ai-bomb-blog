---
title: "外贸查出几十个英文职位，用大模型筛出真采购岗"
tool: "Alsona × Snov.io"
author: "aibomb Lab"
pubDatetime: 2026-12-06T11:12:00+08:00
modDatetime: 2026-12-06T11:52:00+08:00
description: "用 Snov.io 查一家美国家居品牌，常常跑出二三十个带 Buyer、Merchandising 的职位，谁真管采购很难一眼分清。这里给一条能换成自己品类的提示词，让大模型先分类、排先后、起草开头，再列出哪几点必须自己核。"
tags:
  - 外贸获客
  - 工作流串联
faq:
  - q: "用这套方法要准备什么？"
    a: "一个付费版通用大模型账号，加一张只留公司名、官网域名和英文职位的表。职位可以从 Snov.io 域名搜索结果里整理，也可以从领英公司页抄；姓名、邮箱、个人主页链接都删掉再贴。不需要接 API，也不用写代码。"
  - q: "没有 Alsona 这类招聘信号工具能用吗？"
    a: "能用。把提示词里关于招聘或扩张证据的那一块删掉，只贴公司名单和职位列表，排先后让模型按目标市场、采购岗数量和职级来排，或者按你自己的业务标准定先联系谁。"
  - q: "开发信开头能不能直接写“看到你们在招人”？"
    a: "不建议。招聘信号只说明公司在扩张，证明不了对方要找新供应商；我们这次测的 Arteriors Home，工具解读出来的那条招聘原帖是应收账款岗。更稳的写法是从对方公开的职位职责或品类分工起头。"
---

用 [Snov.io](https://snov.io/?fp_ref=ai_bomb&fp_sid=blog_body) 按域名查一家美国家居品牌，比如 `luluandgeorgia.com`，单这一家就跑出 25 个带 `Buyer`、`Sourcing` 或 `Merchandis` 字样的英文职位：既有 `Senior Buyer, Furniture`、`Sourcing Coordinator`，也混着 `Associate Site Merchandiser`、`Senior Merchandise Planner`、`Site Merchandise Coordinator`。

做家具、家纺、家居用品的外贸业务员和开发负责人，麻烦就出在这里。名单拿到手，哪几个人直接管供应商和下单、哪几个只管网站页面排品或视觉陈列，光看英文头衔很难分清；一个个切到领英翻履历，查上五六家公司就是上百个岗位。

把几十条英文职位归类、排出先联系哪几家、给排在前面的公司起草首封信第一句，这三项具体任务可以先交给通用大模型出初稿，人只复核有分歧的岗位、改写开头。

## 一、什么时候用得上，什么情况不必用

手上已经列出五六家以上目标公司、每家查出十几到几十个英文职位时，适合用这套做法。欧美中大型家居品牌分工细，岗位名称里常混着 `Merchandising`、`Planning`、`Operations`、`Logistics` 等词，人工逐条判断容易漏掉真正管采购的人，也容易把开发信发给只做站内陈列或客服的员工。

平时只用邮箱查找工具或领英找人、没有 [Alsona](https://www.alsona.com/?via=ai-bomb&via_subid=blog_body) 这类招聘信号工具，同样可以用：省掉招聘证据那一块数据，只贴公司名单和职位列表，让模型按目标市场、采购岗数量和职级排先后，或者按你自己的业务标准定先联系谁。

两种情况不必用大模型绕一圈：一是只盯一两家重点客户，直接去领英看履历更快；二是通过展会、老客户转介绍已经知道对口买手是谁，直接准备报价和样品方案就行。

## 二、动手前要准备什么

不需要接 API，也不用写代码，准备两样东西：

1. **一个付费版通用大模型账号**：我们用的是 Gemini 付费账号（网页版）和 ChatGPT 客户端，新开对话，直接粘贴文本。
2. **一张去掉个人信息的公司与职位表**：
   - 用 [Snov.io](https://snov.io/?fp_ref=ai_bomb&fp_sid=blog_body) 按域名搜联系人的，把结果整理出来，或导出表格后删掉真人姓名、邮箱、领英个人主页链接等列，只留公司名、官网域名和英文职位名称。同一家公司查出多个相同职位（例如 Lulu and Georgia 有 6 条 `Assistant Buyer`），保留原样行数，能看出对方采购团队的规模。
   - 手头没有邮箱工具，也可以从领英公司页的员工列表里，把带采购、选品、供应链字样的英文职位按公司抄下来。
   - 同时在用 [Alsona](https://www.alsona.com/?via=ai-bomb&via_subid=blog_body) 追踪海外品牌扩张信号的，把公司评分、联系人数和招聘或扩张证据原文一并整理进去；你在后台自己写的备注去掉，免得影响模型判断。

## 三、可以直接替换的提示词

把带 `【】` 的内容换成你的产品、目标市场和数据情况，其余照抄：

```text
我是【我卖什么，例如：做家具和家居用品出口的中国工厂】，准备给【目标市场与客户类型，例如：美国和英国的家居品牌】发开发信。下面有三块数据：一是【公司数量与类型，例如：16 家家居品牌】的名单（带评分，无评分可省略），二是其中几家的招聘或团队扩张证据（没有可删去此项），三是各家官网域名查到的职位列表。请只根据这些数据，完成三项具体任务：

1. 排先后：选出最值得先联系的【家数，例如：5】家，按先后排序，每家一句理由。我更想先联系【哪类人，例如：直接管供应商和下单的采购】。理由只能用数据里有的信息。
2. 分职位：把数据三里每一条职位分成三类之一：采购寻源（直接管供应商、下单）、商品企划（影响选品，但不一定对接工厂）、无关（视觉陈列、站点运营、客服、物流、财务等）。用表格列出：域名、职位、分类。每个域名再标出“首封信建议发给哪个职位”。
3. 写开头：给你排名前【家数，例如：3】的公司，各写一句英文开发信开头（不超过 30 个词）。只能引用数据里出现的事实，比如职位分工、招聘或扩张信号；数据里没有的产品、数字、新闻一律不写。

数据里没有的信息不要补，拿不准的直接说拿不准。
```

提示词和自己的数据拼在同一条消息里，新开一个空白对话发送。数据按三块排在提示词下方：

- **数据一（公司名单）**：公司名、国家、官网域名；用了招聘信号工具的，补上联系人数和评分。
- **数据二（招聘或扩张证据，可选）**：有就贴英文原文和说明；没有就删掉这一块，提示词里关于数据二的描述一并去掉。
- **数据三（职位列表）**：每个域名一段，下面一行一个英文职位，查不到结果的域名写“无结果”。全程不放真人姓名、邮箱和个人主页链接。

下面检验效果时，我们填的是“家具和家居用品、美国和英国”。

## 四、用美英家居品牌跑出的结果

数据沿用《[家居外贸找海外买家，先筛扩招品牌再锁定采购本人](/posts/home-goods-buyers-alsona-snov/)》里查到的那一批：16 家美英家居品牌名单、3 家的招聘扩张证据、10 个官网域名下的 71 条职位记录。12 月 6 日分别交给 Gemini 和 ChatGPT，新开对话只发一条消息，再和人工核对的结果对照，结论有三点。

### 1. 归属明确的职位，可以交给模型初筛

71 条职位里，64 条归属明确（采购寻源 30 条、商品企划 21 条、无关 13 条），**Gemini 和 ChatGPT 给出的分类都和人工核对的结果一致。**

几类容易让业务员白发信的岗位，两个模型都排除了：

- **网站排品岗**：Lulu and Georgia 名下 4 条 `Site Merchandiser`（如 `Associate Site Merchandiser`、`Senior Site Merchandiser, E-Commerce`），都判为无关。
- **视觉陈列岗**：Arteriors Home 和 BLU DOT 名下 3 条 `Visual Merchandiser`，都判为无关。
- **交易平台客服**：Chairish 的 `buyer and seller support specialist` 虽然带着 `buyer`，两个模型都认出是客服。
- **物流与库存分析**：Branch 名下 4 条带 `Logistics`、`Fulfillment`、`Inventory Management` 的岗位，都判为无关。

![Gemini 的职位分类表局部：两条视觉陈列岗判为无关，Buyer/Logistics 注明兼物流](/images/ai-pipeline/gemini-classification.jpg)

### 2. 7 条两可职位，两个模型有 3 条分类不同，要自己定

剩下 7 条只看英文名称，归进相邻两类都说得通，通常同时带着 `Operations`、`Sales`、`Office`、`Logistics` 等词。两个模型在其中 3 条上分类不同：

- Chairish 的 `Merchandising Operations Manager`，Gemini 归为无关，ChatGPT 暂归商品企划。
- Harbour 的 `Key Account Merchandising（B2B & B2C，The Middle East • Australia）` 和 `Head of Sales & Merchandising, Asia Pacific`，Gemini 归为无关，ChatGPT 暂归商品企划，并注明是否管选品拿不准。

这类岗位按自己的品类和目标市场定。比如你主攻欧美，Harbour 这两条中东、澳洲大客户和亚太销售岗可以直接排除；同一家公司已经有纯 `Buyer` 或 `Global Sourcing` 岗位的，带物流或行政字样的复合岗也不用先找。

![职位分类对照：典型无关项与全部 7 条两可职位](/images/ai-pipeline/compare-job-classes.jpg)

### 3. 先找谁、首封信第一句，要自己核对和改写

排序上，两个模型选出的前 3 家和人工一致（Arteriors Home、Joon Loloi、Lulu and Georgia），差别在第 5 家：ChatGPT 把英国品牌 Artichoke 排进了前 5，跳过了有 3 个明确采购岗的 Harbour 和有 3 位全球寻源与采购高管的 BLU DOT。Artichoke 评分高（85 分），也有 3 个职能在扩张，但域名下只查到 1 位行政兼采购助理（`Office and Procurement Assistant`）。模型容易被“评分高、有扩张信号”带偏，忽略名单里到底有没有管下单的买手。

![16 家家居品牌优先联系前 5 名三方对照](/images/ai-pipeline/compare-top5.jpg)

首封信开头，两个模型都没有编造事实，但推理会过头。Gemini 给 Arteriors Home 写开头时，把“11 个在招岗位、运营在扩张”直接接成了想支持对方的采购团队。而在《[家居外贸找海外买家，先筛扩招品牌再锁定采购本人](/posts/home-goods-buyers-alsona-snov/)》里核对过，工具解读出的那条 Arteriors Home 招聘原帖是德州的应收账款岗（Accounts Receivable），和找中国工厂下单没有直接关系。

招聘信号只说明公司在扩张，证明不了对方在找新供应商。改的时候删掉“看到你们在招人”这类推断，直接从对方公开的职位职责或品类分工起头。

给 Arteriors Home 中国办事处开发寻源岗：

> Since your China office oversees product development and sourcing for Arteriors Home, I'd like to share our furniture and home goods factory catalog for your reference.

给 Joon Loloi 的采购协调岗：

> Reaching out to Joon Loloi's furniture purchasing team—we are a Chinese furniture and home goods factory and would appreciate knowing your process for reviewing new suppliers.

## 五、拿到模型结果后要自己核的几点

1. **只复核两类职位**：模型标了“拿不准”的行，以及职称里带 `Operations`、`Sales`、`Office`、`Logistics` 的复合岗，结合自家产品和目标市场定去留。
2. **核对排在前面的公司有没有真买手**：对照职位表，确认入围公司确实有 `Buyer`、`Sourcing`、`Purchasing` 这类岗位，评分高但只有行政助理的公司往后放。
3. **改写带招聘推断的开头**：把“在招人所以要采购”的句子改成对方岗位职责或品类分工。
4. **回工具验邮箱、建发信序列**：定好要联系的岗位，回到 [Snov.io](https://snov.io/?fp_ref=ai_bomb&fp_sid=blog_cta) 找对应邮箱、验证，再导入发信序列。预热、送达排查和序列设置见《[开发信进垃圾箱领英受限：Snov.io进阶三招](/posts/snov-io-multichannel-outreach/)》。还没有目标公司清单、想先按扩张信号筛欧美品牌的，可以先用 [Alsona](https://www.alsona.com/?via=ai-bomb&via_subid=blog_cta) 拉一批名单，再接这套流程。
