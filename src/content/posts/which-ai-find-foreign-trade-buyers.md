---
title: "不追新模型，外贸找客户用哪个ai好用，先接Lobstr.io出名单"
tool: "Lobstr.io × GetProspect"
author: "ai_bomb"
pubDatetime: 2026-12-22T08:53:00+08:00
description: "同事群里天天转新模型，你的客户名单还没着落。这篇帮你定下心：用查谷歌地图商家的 Lobstr.io 找公司，用按官网域名查联系人和邮箱的 GetProspect 挑采购，按拿到几家公司决定换不换 AI。"
tags:
  - 外贸获客
  - 工作流串联
faq:
  - q: "外贸找客户用哪个ai好用，要不要跟着新模型换？"
    a: "手上已有的 AI 接着用就行。我们跑过的两项找客户的活，换模型差别不大：归属明确的 64 条英文职位，Gemini 和 ChatGPT 的分类都和人工一致；查圣保罗汽配批发商，ChatGPT 和 WorkBuddy 里的 DeepSeek 都自己换成了葡语查询词。以后出新模型，拿同一句话在新旧两个 AI 里各跑一遍，能联系的公司明显多了再换。"
  - q: "怎么让 AI 查出能联系的海外商家？"
    a: "给 ChatGPT 或 WorkBuddy 接上 Lobstr.io，用中文写清国家、城市、品类和调用次数上限。我们在 WorkBuddy 里查圣保罗汽配批发商，调用 7 次、扣 7 个 credits，去重后 126 家，家家有电话，83 家有独立官网。"
  - q: "Lobstr.io 和 GetProspect 的免费档够用吗？"
    a: "先跑一轮够用。Lobstr.io 免费档每月 100 个 credits，照每城 7 次算能跑十来个城市；GetProspect 免费档每月 50 个邮箱，每家留 2 到 3 人够 16 到 25 家。要开发更多公司，再看 Lobstr.io Starter $20/月、GetProspect Starter $49/月。"
---

早上刷到又一个新模型发布，同事群里在转，你电脑上已经装了两三个 AI，外贸找客户用哪个ai好用，还是拿不准，这周要开发的客户也没着落。做业务要的是实打实的客户量，不用天天追着发布会跑。

务实的办法很直接：手上已有的 AI 接着用，判断标准就一个——跑完一轮，名单上多了几家能打电话、能发邮件的公司。做法分两步，只用两个工具：[Lobstr.io](https://app.lobstr.io/?ref=aibomb) 是按国家、城市、行业在谷歌地图上批量查商家电话和官网的工具，可以接进 ChatGPT 或 WorkBuddy，用中文直接查；[GetProspect](https://app.getprospect.com/signup?a=aibomb) 是按公司官网域名查海外联系人和工作邮箱的工具。

### 为什么不用急着换模型

我们跑过的两项找客户的活，换模型差别不大。一项是筛英文职位，71 条里归属明确的有 64 条，Gemini 和 ChatGPT 的分类都和人工核对一致，详见《[外贸查出几十个英文职位，用大模型筛出真采购岗](/posts/llm-prospecting-pipeline-home-goods/)》。另一项是接 [Lobstr.io](https://app.lobstr.io/?ref=aibomb) 查巴西圣保罗的汽配批发商，ChatGPT 和 WorkBuddy 里的 DeepSeek 都自己把查询词换成了葡语。

这只针对上面这两项活。落到你的选择上很简单：习惯用 ChatGPT 就接着用；没有海外账号，或者想查完直接拿到表格文件，用 WorkBuddy 桌面客户端，里面有国产模型可选。

### 第一步，让 AI 查出真实的商家

我们在 WorkBuddy 桌面客户端接上 [Lobstr.io](https://app.lobstr.io/?ref=aibomb)，一句中文查圣保罗汽配批发商，调用 7 次、扣 7 个 credits，去重后拿到 **126 家**，家家有电话，87 家留了网址，去掉社媒和平台页，有独立官网的是 **83 家**。接着在同一对话里让它分类，按名称和类目分出批发商 **113 家**，表格直接存成文件。

![WorkBuddy 对话里的结果概览：7 次调用、去重后 126 家](/images/lobstr/workbuddy-result-126.jpg)

![同一对话里的分类统计结果：批发商 113 家](/images/lobstr/workbuddy-clean-stats.jpg)

换成你的品类和城市，直接照抄模板：

> 用 Lobstr 查【国家+城市】的【品类】批发商，最多调用【7】次，列出名称、电话、官网，去重后存成表格文件。

提醒一句：批发商是按名称和类目字面分的，联系前打开官网看一眼。接法这里不展开，WorkBuddy 怎么接见《[查完出表，WorkBuddy 连接器接Lobstr](/posts/lobstr-workbuddy-google-maps/)》，ChatGPT 怎么接见《[谷歌地图找客户慢，Lobstr接ChatGPT直查](/posts/lobstr-chatgpt-google-maps/)》。

### 第二步，从官网找到管采购的人

有了独立官网，再找管采购的人。这里换另一批公司来举例：10 个美英家居品牌的官网放进 [GetProspect](https://app.getprospect.com/signup?a=aibomb)，查出 **985 条**联系人。用 `buyer`、`purchasing`、`sourcing`、`procurement`、`merchandis` 五个词筛职位，命中 **55 条**；再划掉视觉陈列、网站页面运营、平台客服这几类不管采购的岗位，每家留 **2 到 3 人**。

在 [GetProspect](https://app.getprospect.com/signup?a=aibomb) 里看职位列表不扣点，点“揭示邮箱”才扣 1 点。我们揭示的 4 个邮箱，界面都标着 `Verified` 和验证日期。名单里没有独立官网的公司，先直接打电话。挑人细节见《[按域名找采购一搜几百人，用 GetProspect 挑出真买手再发信](/posts/getprospect-domain-search-reveal-credits/)》。

### 两个容易多花钱的地方

额度浪费通常出在两个操作上。一是提问不写调用上限：我们在 ChatGPT 里接 [Lobstr.io](https://app.lobstr.io/?ref=aibomb) 时只说“要 100 家左右”，它连查 8 次、扣了 8 个 credits，还是我们手动停的。二是搜出人就急着在 [GetProspect](https://app.getprospect.com/signup?a=aibomb) 里点揭示邮箱，点数全花在不管采购的人身上。

预算按你的业务量来算：[Lobstr.io](https://app.lobstr.io/?ref=aibomb) 免费档每月 **100 个 credits**，照每城 7 次算能跑十来个城市，查得勤再上 **$20/月** 的 Starter（10,000 个 credits）。[GetProspect](https://app.getprospect.com/signup?a=aibomb) 免费档每月 **50 个**邮箱，每家留 2 到 3 人够 **16 到 25 家**；每月要开发更多公司，就需要 **$49/月** 的 Starter（3,000 个）。

文中价格为 2026 年 12 月 22 日发文时核实，实际价格以官网最新为准。

![GetProspect 价格页：免费档每月 50 个邮箱，Starter 档 $49/月含 3,000 个](/images/getprospect/pricing.jpg)

### 以后又出新模型，怎么决定换不换

往后再有新模型，我们的建议很直接：拿同一句查客户的话，在新旧两个 AI 里各跑一遍，数一数能联系的公司各有几家，明显多了再换，没多就接着干活。

今天就选一个城市、一个品类跑一轮，数出有独立官网的有几家、找得到采购的有几家，再决定要不要付费。
