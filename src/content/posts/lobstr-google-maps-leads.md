---
title: "谷歌地图找客户太慢，Lobstr.io批量导电话"
tool: "Lobstr.io"
author: "ai_bomb"
pubDatetime: 2026-12-15T19:25:00+08:00
description: "做南美、东南亚的批发生意，不少客户的电话和官网只挂在谷歌地图上。我们用 Lobstr.io 抓了一批圣保罗汽配商，把操作步骤、翻页重复率和每千条成本算清楚。"
tags:
  - 外贸获客
featured: false
draft: false
faq:
  - q: "Lobstr.io 怎么在谷歌地图上批量抓商家电话和官网？"
    a: "在后台 Store 里选 Google Maps: Search places，把行业词和城市写进 Query（如 auto parts distributor in São Paulo, Brazil），再填 Language 和 Country，每页最多 20 条，点 Next page 翻页后可导出 CSV。我们抓了 5 页共 100 行，去重后 80 条，其中 79 条有电话、66 条有官网。"
  - q: "Lobstr.io 抓一千条商家数据大概多少钱？"
    a: "按调用次数计费，每次调用 1 页、最多 20 条，扣 1 credit。Starter 档 $20/月含 10,000 credits，约 $0.10/1,000 行；我们这次 100 行去重后只有 80 条，折合去重后约 $0.125/1,000 条。Free 档每月 100 credits，约 2,000 行（官网，2026-12-15）。"
  - q: "Lobstr.io 抓回来的表能直接发邮件或 WhatsApp 吗？"
    a: "不能直接用。导出表没有邮箱列，官网说明这个工具不抓邮箱，要找邮箱得另用工具。电话里符合巴西手机号格式的只有 12 个，座机居多，能否连上 WhatsApp 要自己确认。我们抽了 5 家与 Google Maps 页面对照，电话和官网全部一致。"
---

你在做南美、中东或东南亚的批发商生意，汽配、五金这类分销商的电话和官网，常常只能在谷歌地图上找到。靠谷歌地图找客户，要么一家家点开手抄电话和官网，一下午也攒不了几十家；要么花钱找中间商买转手名单。其实可以把这套手工活交给 [Lobstr.io](https://app.lobstr.io/?ref=aibomb)，填一个行业词和目标城市，几秒钟就能拉出一页上限 20 家的商家资料，含电话、官网、地址、评分和营业时间，还能导出 CSV 表格。

## 用 Lobstr.io 抓地图商家的四个参数

12 月 15 日，我们在 [Lobstr.io](https://app.lobstr.io/?ref=aibomb) 后台以巴西圣保罗的汽配批发商为例，完整跑了一遍流程。

登录后台后，点左侧边栏的 `Store`，找到 `Google Maps: Search places`。这个页面没有单独的地点输入框，按页面说明把城市和国家直接写进查询词里就行。我们填的参数如下：

- `Query`：`auto parts distributor in São Paulo, Brazil`
- `Language`：`pt`（目标市场当地语言代码，巴西用葡萄牙语）
- `Country`：`br`（两位小写国家代码，按 ISO 3166-1 alpha-2 规范填写）
- `Page`：`1`（页码，从 1 开始，单页上限 20 条，页面说明至多可翻到第 20 页）

页面上其余的 `Near`、`Zoom`、`Cursor` 全部留空即可。换成你自己的业务时，直接替换 `Query` 里的行业词和城市，再把 `Language` 和 `Country` 改成对应市场的代码就能跑，比如做沙特市场可以填 `hardware wholesaler in Riyadh, Saudi Arabia` 配 `ar` 和 `sa`。

![Google Maps: Search places 参数设置页](/images/lobstr/setup.png)

填好点运行，后台 Calls 记录显示单次调用耗时在 0.57 到 1.3 秒之间。结果会在右侧 `2 · Response` 框里以 JSON 形式返回，点 `Next page` 可以继续拉下一页，也能将抓到的数据导成 CSV 表格。

![第 1 页运行完成，返回 20 条记录，消耗 1 credit](/images/lobstr/run-done.png)

![返回的 JSON 结果字段](/images/lobstr/result.png)

## 抓回来的 100 行数据长什么样，拿到表后先做哪些清理

我们用 `auto parts distributor in São Paulo, Brazil` 连续拉了 5 页，一共拿到 100 行数据。导出表里有 32 列字段，涵盖商家名称、类目、完整地址、经纬度、电话、官网、评分、营业时间等，其中有 8 列整列为空（`primary_category_id`、`review_topics`、`description`、`owner_description`、`booking_url`、`popular_times`、`admission`、`hotel`）。

表里拉出来的商家，既有 `Centerparts Distribuidora`、`Montecarlo Distribuidora Auto Peças`、`Parts & Peças Importadora Ltda`、`Barra Parts Importador e Distribuidor de Pecas Automotivas Ltda`、`Auto Americano S/A Distribuidora de Peças somente para Diesel` 这类明确做分销和进口的批发商，也混着一部分当地汽配零售店。看排在前面的 20 条记录，名称或类目里带分销、进口字样（`distribuidora`、`importadora`、`distribuição`）的有 16 条，其余 4 条是普通汽配店。

把这份 100 行的表格摊开看，电话和官网覆盖率很高，但在联系客户前要先处理重复行，同时留意号码类型和缺邮箱的现状：

- **翻页会有重复，导入表格先按 `id` 去重**：这 100 行按商家 `id` 去重后，实际不重复的是 **80 条**，翻 5 页的过程中出现了 20 条重复行。拿到 CSV 后先在表格软件里按 `id` 列去重，能避免不同业务员撞单。
- **电话覆盖率高，但以座机为主**：去重后的 80 家商家中，有电话的 **79 条（98.8%）**。按巴西号码格式分，座机（8 位）占了 65 个，0800 免费电话 2 个，符合巴西手机号格式（`+55` 加区号再加 `9` 开头的 9 位号码）的 **12 个（15%）**。这 12 个号码目前只按格式归类，准备用 WhatsApp 联系前，还需要你自己确认对方是否开通。
- **官网大多可用，但混着平台店铺和社媒页**：去重后有官网的 **66 条（82.5%）**，电话和官网都齐全的 **65 条**。这 66 个网址里，有 4 个指向 `mercadolivre`、`linktr.ee` 或 `instagram` 这类电商平台和社媒主页，其余 62 个是独立域名官网。
- **表里没有邮箱列**：[Lobstr.io](https://app.lobstr.io/?ref=aibomb) 官网也明确写着，这个工具不直接抓取邮箱。如果你的开发流程以邮件为主，拿到这批独立官网域名后，需要把域名再放进专门找企业邮箱的工具里继续查。

## 抽样核对结果与联系前的防骗提醒

为了确认表里的电话和官网有没有错行或过期，我们在前 20 条里每隔 4 条抽了 1 条，一共 5 家商家，逐个打开 Google Maps 原页面对照：

| 序号 | 商家名称 | 电话核对 | 官网核对 |
| :--- | :--- | :--- | :--- |
| 1 | São Paulo Auto Peças | 一致 | 一致（saopauloautopecas.com.br） |
| 5 | Montecarlo Distribuidora Auto Peças | 一致 | 一致（montecarlonet.com.br） |
| 9 | ASPY DISTRIBUIDORA DE PEÇAS | 一致 | 一致（地图原页同样空缺） |
| 13 | Parts & Peças Importadora Ltda | 一致 | 一致（parts.com.br） |
| 17 | Barra Parts Importador e Distribuidor… | 一致 | 一致（acrcommerce.com.br） |

5 家的电话和官网与 Google Maps 页面全部对得上，表里缺官网的那家在地图上同样没填。

核对 `São Paulo Auto Peças` 的地图页面时，我们顺带看到店主在评论区回复顾客，说有人用假 WhatsApp 号码冒充他们行骗，他们已经向 Google 投诉下架。南美市场用聊天软件谈单很普遍，你拿到名单准备联系、尤其是核对付款信息前，对照一下商家官网挂出的官方号码，能少踩很多坑。

## 扣费口径和单条成本怎么算

[Lobstr.io](https://app.lobstr.io/?ref=aibomb) 的计费口径是按调用次数（call）扣 `credit`，不按单条数据计费。在 `Google Maps: Search places` 里，每次调用拉 1 页、上限 20 条商家，固定扣 1 credit；就算末尾一页不满 20 条也扣 1 credit，不过空页和调用失败不扣费（官网，2026-12-15）。

![价格页 Credits 计费 FAQ](/images/lobstr/faq.png)

![接口页 credits 扣费说明](/images/lobstr/api-credits.png)

我们在后台 Calls 表里核过每一笔记录，每行都是 `20 records / 1 credit`。导出圣保罗这 5 页 100 行，扣了 5 credits；我们一共调用了 20 次，扣了 20 credits，用量页里也准确记着已用 20、剩余 80/100。

![用量页显示已用 20 credits、剩余 80/100](/images/lobstr/usage.png)

结合官网套餐把账算清楚：

- **Free 免费档**：$0/月，每月 100 credits，1 并发（1 slot），结果保留 7 天，不支持定时运行（官网，2026-12-15）。按每次调用上限 20 条算，每月上限约 2,000 行；照我们这次 80% 的不重复率算，大约能拿到 1,600 条不重复商家。
- **Starter 档**：$20/月，每月 10,000 credits，2 并发（2 slots），结果保留 45 天，支持定时运行（官网，2026-12-15）。折合 $2 买 1,000 credits，上限对应 20,000 行原始数据，算下来约 **$0.10/1,000 行**；按我们这次 80% 的不重复率算，**去重后约 $0.125/1,000 条**。

文中价格为 2026 年 12 月 15 日发文时核实，实际价格以官网最新为准。

![后台账户与套餐页](/images/lobstr/account.png)

![官网价格页套餐对比](/images/lobstr/pricing.png)

这两个档位怎么选，看你的开发节奏。如果你刚准备摸底一个目标国家的一两个品类，先注册 [Lobstr.io](https://app.lobstr.io/?ref=aibomb) 免费档跑几组城市词，100 credits 够拉出一批名单试水；如果你需要每天跑多个城市、多个品类，或者希望抓回来的结果在后台保留 45 天、定时更新名单，再升级 $20/月的 Starter 档更合适。
