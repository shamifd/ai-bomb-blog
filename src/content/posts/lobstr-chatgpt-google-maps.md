---
title: "谷歌地图找客户慢，Lobstr接ChatGPT直查"
tool: "Lobstr.io"
author: "ai_bomb"
pubDatetime: 2026-12-17T22:20:00+08:00
description: "你用谷歌地图找海外批发商，后台填语言和国家代码已经够烦，导表后还要手动去重、筛零售。把 Lobstr.io 接进 ChatGPT，一句中文查完接着清表，这篇把接法和控费模板整理给你。"
tags:
  - 外贸获客
faq:
  - q: "把 Lobstr.io 接进 ChatGPT 要 API key 或模型 API 额度吗？"
    a: "不用。在 ChatGPT 网页版 Plugins 里选 Add custom MCP server，Server URL 填 https://api.lobstr.io/v2/mcp，认证保持 OAuth，跳到 Lobstr.io 登录授权就接通了。OpenAI 帮助页写的是 Business 和 Enterprise/Edu 网页版支持自定义 MCP 服务器，我们 12 月 17 日用个人 ChatGPT Plus 网页版实际连通了。"
  - q: "在 ChatGPT 里用 Lobstr.io 查地图商家，怎么避免多扣 credits？"
    a: "提问时写明页数上限。谷歌地图搜索每次调用固定扣 1 credit，一页最多 20 条。我们说“要 100 家左右”时，ChatGPT 约 80 秒里连续调用 8 次、换了 3 组查询词，扣 8 credits，是手动停下的；查利雅得时写“只要第一页”，只扣 1 credit。"
  - q: "抓回来的名单交给 ChatGPT 清理，结果靠得住吗？"
    a: "去重、标巴西手机号格式、挑出平台或社媒网址这三项，我们逐行重算后都对：69 行去重后 66 家，手机号 7 个、平台或社媒网址 7 个。分批发和零售是按名称和类目字面分的，对方是不是真做批发，联系前还要打开官网或谷歌地图页面看一眼。"
---

你平时用谷歌地图找客户，大概已经习惯了在 ChatGPT 里查资料、写开发信，但真要批量拉海外本地批发商的电话和官网，切到工具后台还是得填查询词、语言代码、国家代码，抓完导出 CSV，还得自己打开表格去重、分批发和零售、挑出能发消息的手机号。其实可以把 [Lobstr.io](https://app.lobstr.io/?ref=aibomb) 直接接进 ChatGPT 网页版，用一句中文让 AI 自己换当地语言去查，抓回来的名单在同一个对话里就能清理好。

这篇接着《[谷歌地图找客户太慢，Lobstr.io批量导电话](/posts/lobstr-google-maps-leads/)》往下讲。那篇已经把 [Lobstr.io](https://app.lobstr.io/?ref=aibomb) 在网页后台填参数、翻页和导出 CSV 的操作讲清楚了，这里不重复后台步骤，重点说怎么把它接进 ChatGPT，以及提问和清理环节怎么控费、怎么避坑。

## 四步把 Lobstr.io 接进 ChatGPT，不用写代码

先看账号条件。Lobstr 官方文档写着，Free 档 $0/月含 100 credits，Starter 档 $20/月含 10,000 credits，所有接口在每个档位都能调（官网，2026-12-17）。AI 客户端这边，OpenAI 帮助页写的是 ChatGPT Business 和 Enterprise/Edu 网页版支持自定义 MCP 服务器（官网，2026-12-17），我们 12 月 17 日用个人 ChatGPT Plus 网页版实际连通了。如果你习惯用 Claude，Claude 帮助页写着 Free、Pro、Max、Ultra、Team 和 Enterprise 档都能添加远程 MCP 自定义连接器，免费版限加 1 个（官网，2026-12-17）。

文中价格为 2026 年 12 月 17 日发文时核实，实际价格以官网最新为准。

接法走的是账号授权登录，不用生成 API key，也不用另买大模型的 API 额度，在 ChatGPT 网页版按界面菜单点四步就行：

1. 打开 ChatGPT 网页版，进入 `Plugins`，点 `Add`，选 `Add custom MCP server`。
2. 名称填 `Lobstr`，`Server URL` 填 `https://api.lobstr.io/v2/mcp`，认证方式保持默认的 `OAuth`。
3. 勾选风险提示（界面会提示 `Custom MCP servers introduce risk.`），点确认创建。
4. 页面会自动跳转到 [Lobstr.io](https://app.lobstr.io/?ref=aibomb) 登录授权，同意后回到 `Plugins → Personal → Lobstr`，看到 `Try in chat` 按钮就接通了。

![ChatGPT 网页版 Plugins 里添加自定义 MCP 服务器，名称填 Lobstr，地址填 https://api.lobstr.io/v2/mcp，认证选 OAuth](/images/lobstr/chatgpt-add-mcp.jpg)

![授权后回到 Plugins → Lobstr，出现 Settings 和 Try in chat](/images/lobstr/chatgpt-connected.jpg)

用完不想留着权限，进 `Plugins → Lobstr → Settings → Disconnect` 就能断开，下次需要再重新连接。

## 一句中文怎么问，以及为什么要写明页数上限

12 月 17 日，我们在 ChatGPT Plus 里连上 [Lobstr.io](https://app.lobstr.io/?ref=aibomb)，先按《[谷歌地图找客户太慢，Lobstr.io批量导电话](/posts/lobstr-google-maps-leads/)》同样的场景，直接发了一句中文：

> 用 Lobstr 帮我查巴西圣保罗的汽配批发商（auto parts distributor），要 100 家左右，列出名称、电话、官网。

ChatGPT 收到后，自己把查询词换成了葡萄牙语 `Distribuidora de autopeças em São Paulo, SP, Brasil`，语言自动填 `pt`，国家自动填 `br`。我们核了第一页返回的 20 家商家，其中 18 家名称带 `Distribuidora`；对比之前在后台用英文查询词，前 20 条里带分销进口字样的是 16 条。

不过这一轮也暴露了一个很容易多花钱的问题：你不给上限，它会一直往后查。因为原句写了“要 100 家左右”，ChatGPT 在约 80 秒里连续调用了 8 次，自己换了 3 组查询词，扣掉 8 credits，最后是我们盯着后台余额手动点停的。在 [Lobstr.io](https://app.lobstr.io/?ref=aibomb) 里，谷歌地图搜索每次调用固定扣 1 credit，就算末尾一页不满 20 条（这次第 4 次调用只返回 9 条）也照扣 1 credit。

而且翻页越往后，结果越容易偏题。我们对照后台返回的商家类目看到，第一个查询词翻到第 3、4 页时，名单里已经混进了电子产品、手机配件、首饰和电池批发商。

为了验证控费效果，我们另开了一个对话查沙特市场，这次把页数写死：

> 用 Lobstr 查沙特利雅得的五金批发商，只要第一页，列名称和电话。

ChatGPT 自动填了 `hardware wholesalers in Riyadh, Saudi Arabia`、语言 `en`、国家 `sa`、第 1 页，返回 20 家商家，其中 18 家带 `+966` 电话，只扣了 1 credit。圣保罗和利雅得两地加起来一共扣 9 credits，免费档余额从 80 降到 71（后台显示下次重置是 1 月 15 日）。

![利雅得那次查询，ChatGPT 回显的参数：hardware wholesalers in Riyadh, Saudi Arabia，en，sa，第 1 页](/images/lobstr/chatgpt-riyadh-params.jpg)

你换成自己的业务时，直接照抄下面这句模板，把括号里的内容替掉就行：

> 用 Lobstr 查【国家+城市】的【品类】批发商，只查前【2】页（最多用【2】个 credit），列出名称、id、电话和官网。

另外有一点要注意：因为圣保罗那轮是我们中途叫停的，对话里最终整理出的表格只有前 4 次调用的 69 行；8 次调用的全部返回（共 149 行）都在 [Lobstr.io](https://app.lobstr.io/?ref=aibomb) 后台 `Usage → Calls` 里逐笔存着，Channel 标着 `MCP`，每次传了什么参数、扣了多少 credit 都能查到。想要完整底表时，去后台 `Usage → Calls` 看全，不必重新花积分再跑一次。

![Lobstr 后台 Usage → Calls：9 笔 Channel 为 MCP 的谷歌地图搜索调用，每笔 1 credit，余额 71](/images/lobstr/mcp-calls.jpg)

## 清理名单交给 AI，哪些地方还要自己核

抓完圣保罗的名单后，我们没有把表导出来手工处理，而是在同一个对话里继续发了清理指令：

> 把上面的名单按商家 id 去重，再分成三栏：① 名称或类目里带 distribuidora、importadora、distribuição 这类分销进口字样的批发商；② 普通汽配零售店；③ 拿不准的。另外标出哪些电话是巴西手机号格式（+55 加两位区号再加 9 开头的 9 位号码），哪些官网其实是 mercadolivre、linktr.ee、instagram 这类平台或社媒页。最后告诉我去重后一共几家、每栏几家、手机号几个、平台或社媒网址几个。

这一步只处理对话里已有的数据，不调用 [Lobstr.io](https://app.lobstr.io/?ref=aibomb)，不扣积分。AI 交回的结果是：69 行去重后剩 66 家，分销进口关键词命中 40 家、普通零售 21 家、拿不准 5 家；标出巴西手机号格式 7 个，平台或社媒网址 7 个（另有 12 家没有官网）。

![ChatGPT 在同一对话里给出的清理结果：去重后 66 家，三栏 40、21、5，手机号格式 7 个，平台或社媒网址 7 个](/images/lobstr/chatgpt-clean-stats.jpg)

我们按之前的方法逐行重算了一遍：去重、手机号、平台网址这三项全部准确。而且在那 40 家命中分销关键词的商家里，AI 自己又筛出 7 家明显属于其他行业，汽配相关的是 29 家。拿这 66 家和《[谷歌地图找客户太慢，Lobstr.io批量导电话](/posts/lobstr-google-maps-leads/)》里导出的 80 家对照，两批名单只重合 23 家，另外 43 家之前没抓到，换了葡语查询词可能是原因之一。

这里的局限性是：第一，这批里 7 个符合巴西手机号格式的号码，全落在非汽配商家里，29 家汽配分销商候选一个手机号都没有，而且格式符合只说明是手机号段，联系前还是要确认对方是否开通 WhatsApp；第二，AI 是按商家名称和类目字面分的栏，对方是不是真的做批发，一对一开发前还是要打开官网或谷歌地图页面自己看一眼。

## 后台手填 vs 在 ChatGPT 里问，怎么选

| 对比项 | Lobstr.io 后台手填 | 接进 ChatGPT 对话查 |
| :--- | :--- | :--- |
| 谁填查询词和代码 | 自己查好语言代码、国家代码并手填 | 中文提问，AI 自动转当地语言并填代码 |
| 一次查几页 | 手动点一次翻一页，节奏可控 | 不写上限会连续翻页并换词，需在提问里限页 |
| 扣费怎么控 | 每次点运行扣 1 credit，心里有数 | 同样每次调用扣 1 credit，靠提问限额控费 |
| 清理在哪做 | 导出 CSV 后，在表格软件里手工去重、分类 | 同一对话里发指令直接去重、分栏、标号码 |
| 结果在哪看全 | 运行页直接看并导出 CSV | 对话中途叫停可能不全，后台 `Usage → Calls` 可看全 |

如果你的日常节奏是每周挑一两个目标城市摸底本地批发商，拿名单做一对一开发，直接把 [Lobstr.io](https://app.lobstr.io/?ref=aibomb) 接进 ChatGPT 会省下不少填参数和倒腾表格的时间。先用免费档的 100 credits 照着上面的四步接上，拿带页数上限的模板查一组自己的品类和城市，跑通了再看要不要升到 $20/月的 Starter 档。
