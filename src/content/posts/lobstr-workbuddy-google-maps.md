---
title: "查完出表，WorkBuddy 连接器接Lobstr"
tool: "Lobstr.io"
author: "ai_bomb"
pubDatetime: 2026-12-18T17:10:00+08:00
description: "你电脑装着 WorkBuddy，想在谷歌地图找海外批发商，回后台填参导表太烦。用 WorkBuddy 连接器接 Lobstr.io，一句中文查完出表清理，接法避坑都在这。"
tags:
  - 外贸获客
faq:
  - q: "WorkBuddy 网页版能接 Lobstr.io 吗？"
    a: "不能。12 月 18 日我们看了 WorkBuddy 网页版（workbuddy.ai/app）的连接器页，只有 26 个内置连接器，没有“自定义连接器”入口，也没有 Lobstr。桌面客户端 5.12.5 的连接器页右上角有“自定义连接器”，进“MCP 服务管理”后点“添加 MCP”，在 ~/.workbuddy-ai/mcp.json 的编辑框里写配置即可。"
  - q: "WorkBuddy 里接 Lobstr.io，点了“信任”提问却返回 401，怎么办？"
    a: "点“信任”只是 WorkBuddy 的本地确认，并没有登录 Lobstr.io，只写网址不带 key 时提问会返回 HTTP 401，列表里同样显示 5/5 个工具已启用，所以那一行不代表接通。改成在配置里加 headers，Authorization 填 Bearer 加你的 Lobstr API key，再发一句提问验证。key 要自己贴进配置文件，别发进对话，用完去 Lobstr 后台 API 页点 Rotate 重新生成。"
  - q: "在 WorkBuddy 里查 Lobstr.io 怎么避免多扣 credits？"
    a: "提问里写死调用次数上限。谷歌地图搜索每次调用固定扣 1 credit、一页最多 20 条；我们 12 月 18 日没写上限时，DeepSeek-V4.1-Flash 自己排了 10～15 次调用，追加“不要超过 8 次调用”后实际调用 7 次，去重得 126 家，WorkBuddy 回报账户余额 64。"
---

你公司电脑装着 WorkBuddy，想用 WorkBuddy 连接器接 [Lobstr.io](https://app.lobstr.io/?ref=aibomb) 在谷歌地图找海外批发商，却卡在不知道怎么配置，切回后台还得自己填语言代码和国家代码，导表后再手工去重、分批发零售、认手机号。其实在 WorkBuddy 桌面客户端接上 [Lobstr.io](https://app.lobstr.io/?ref=aibomb)，一句中文就能查，查完在同一对话里清理并存成表格文件，也不用海外账号，选国产模型就能跑。

这篇接着《[谷歌地图找客户太慢，Lobstr.io批量导电话](/posts/lobstr-google-maps-leads/)》和《[谷歌地图找客户慢，Lobstr接ChatGPT直查](/posts/lobstr-chatgpt-google-maps/)》往下讲。后台填参和 ChatGPT 里的提问模板不复述，重点讲 WorkBuddy 客户端怎么接、哪里容易卡住，以及出表和清理怎么配合。

### 四步接上自定义连接器，网页版没有入口

12 月 18 日我们查看 WorkBuddy 网页版（`workbuddy.ai/app`）连接器页，只有 26 个内置连接器，没有“自定义连接器”入口，也没有 Lobstr。要接 [Lobstr.io](https://app.lobstr.io/?ref=aibomb)，得装桌面客户端（本次 5.12.5 版）。

1. 点左侧“专家·技能·连接器”，切到“连接器”页，点右上角“自定义连接器”进“MCP 服务管理”。

![WorkBuddy 桌面客户端连接器页右上角的“自定义连接器”按钮](/images/lobstr/workbuddy-custom-connector.jpg)

2. 点“+ 添加 MCP”，打开 `~/.workbuddy-ai/mcp.json` 编辑框（界面写着“配置文件路径”）。
3. 去 [Lobstr.io](https://app.lobstr.io/?ref=aibomb) 后台 `API` 页（`app.lobstr.io/dashboard/api`）复制 API key，粘贴下面配置并替换占位文字（手敲会自动多补括号，粘贴更省事）：

```json
{"mcpServers":{"lobstr":{"url":"https://api.lobstr.io/v2/mcp","headers":{"Authorization":"Bearer 你的Lobstr API key"}}}}
```

![“添加 MCP”配置编辑框，粘贴带 Bearer 头的配置并替换 API key](/images/lobstr/workbuddy-mcp-config.jpg)

4. 点“保存”，提示“配置保存成功”后列表出现 `lobstr`。首次连接提示“首次连接此 MCP 服务需要您的信任确认”，点“信任”后显示 `5/5 个工具已启用`（`find_operations`、`get_operation`、`run_operation`、`send_feedback`、`get_balance`）。

![MCP 列表里 lobstr 显示 5/5 个工具已启用及 5 个工具名](/images/lobstr/workbuddy-tools-5of5.jpg)

### 避开 401 报错、假接通和密钥泄露

上面显示“5/5 个工具已启用”的图，其实是我们只填网址、没带 key 时的状态。这一行只说明工具列表读到了，接没接通要靠发一句提问验证。

我们起初只写 `https://api.lobstr.io/v2/mcp`，点完“信任”提问直接返回 HTTP 401（日志记 `no-refresh-token`）。点“信任”只是 WorkBuddy 本地确认，没有登录 [Lobstr.io](https://app.lobstr.io/?ref=aibomb)；在“连接器管理”点“连接”，Google 登录页开在内置右侧浏览器面板里，在 Safari 登录没用。改成配置里直接填 API key（Bearer 头）才真正接通。

另外，API key 自己贴进配置文件，别发进对话。我们测的时候把 key 发给了 WorkBuddy 代写，明文留在了对话记录和配置文件里，测完删了这条连接器。key 经过对话和配置文件，用完应当去 [Lobstr.io](https://app.lobstr.io/?ref=aibomb) 后台 `API` 页点 `Rotate` 重新生成，旧 key 立刻作废（官网，2026-12-18）。

### 一句中文查圣保罗，提问写死调用上限

12 月 18 日客户端模型下拉里，DeepSeek-V4.1-Flash、Hy4、Hy4 flash、GLM-5.3、Kimi-K3.1-Pro、MiniMax-M4、Step-5 可直接选，GPT、Gemini、Grok 系列带皇冠需升级套餐。我们只用了 DeepSeek-V4.1-Flash（倍率 `0.00x`，对话下方“共消耗”显示 0）。

我们发了和《[谷歌地图找客户慢，Lobstr接ChatGPT直查](/posts/lobstr-chatgpt-google-maps/)》一样的原句：“用 Lobstr 帮我查巴西圣保罗的汽配批发商（auto parts distributor），要 100 家左右，列出名称、电话、官网。”没写上限时 DeepSeek 排了 10～15 次调用，追加“不要超过 8 次调用”后实际调用 7 次，接口为 `google_maps/places/search`，查询词换成葡语 `distribuidora de autopeças`，以圣保罗市中心为搜索中心。在 [Lobstr.io](https://app.lobstr.io/?ref=aibomb) 里每次调用固定扣 1 credit、一页最多 20 条，7 次调用后 WorkBuddy 回报账户余额为 64。原始 140 条去重得 **126 家**（圣保罗市 116、大都市区其他城市 10；87 家有官网、39 家无；126 家都有电话，3 组同集团或连锁重复电话按独立门店保留）。

![对话里的结果概览：7 次调用、余额 64、去重后 126 家](/images/lobstr/workbuddy-result-126.jpg)

按 Google Place Id 和《[谷歌地图找客户太慢，Lobstr.io批量导电话](/posts/lobstr-google-maps-leads/)》英文词拉出的 80 家对照：那批名称带分销进口字样的是 43/100 行，这次 126 家里有 **113 家**；两表重合 20 家，新增 106 家，换了葡语查询词可能是原因之一。

你查自家品类直接照抄模板，写死调用次数：

> 用 Lobstr 查【国家+城市】的【品类】批发商，最多调用【7】次，列出名称、电话、官网，去重后存成表格文件。

### 查完直接出文件，清理交给它

查完后客户端直接生成 `圣保罗汽配批发商_100家.xlsx`（名单和数据说明两个工作表，实际 126 行）和 CSV，含序号、公司名称、电话、官网、城市、城区、主营类别、Google 评分、评价数、Google Maps 链接、地址。

同一对话里发清理指令（按商家 id 去重、分三栏、标巴西手机号、挑平台或社媒网址），不再调用 [Lobstr.io](https://app.lobstr.io/?ref=aibomb)、不扣 credit，生成 6 个工作表的 `圣保罗汽配批发商_分类标注.xlsx`（汇总、分类名单、①批发商、②零售店、③待确认、数据说明）和 CSV（手机号“是”标绿，平台网址标黄）：去重 126 家，**批发商 113、零售店 8、待确认 5**；巴西手机号 **20 个**（批发商 18、零售 2，余下 106 个为 10 位固话或 0800）；平台或社媒网址 **4 个**（Instagram 2：DRS、JB Distribuidora；wa.me 1：Miac；Mercado Shops 1：Gamacar），独立官网 83 家（Nuvemshop、lovable.app 子域名视为自有官网）。

![同一对话里的清理统计结果与右侧分类汇总表](/images/lobstr/workbuddy-clean-stats.jpg)

脚本在同一份表上核过：批发字样 113、手机号 20、三栏相加 126 全对；脚本漏了 Mercado Shops 只算 3 个，WorkBuddy 算出的 4 个才对。它把名称带 `Distribuidora` 但谷歌地图类目是家居五金杂货的 JOSECAR（3 家）和只标制造商/供应商的 DSC Autopeças、APA Peças Automotivas 单列进“待确认”，方便人工复核。

这里的局限性是：只写网址会停在登录；我们只用了 DeepSeek-V4.1-Flash，没换其他模型对比；分栏按字面判定，对方是否真做批发，一对一开发前要打开官网或谷歌地图页面自己看；平台网址认定有口径差异（Mercado Shops 算进平台，Nuvemshop 没算）。

### ChatGPT 里接 vs WorkBuddy 里接

| 对比项 | ChatGPT 里接 | WorkBuddy 客户端里接 |
| :--- | :--- | :--- |
| 在哪里添加 | 网页版 Plugins 加自定义 MCP | 桌面客户端“自定义连接器”改 `mcp.json` |
| 认证怎么走 | OAuth 跳转授权 | 填 API key（Bearer 头）更稳 |
| 用什么模型 | ChatGPT Plus 网页版 | 可选国产模型（本次 DeepSeek-V4.1-Flash） |
| 结果怎么交付 | 对话里输出表格 | 直接生成本地 `.xlsx` / `.csv` |
| 清理在哪做 | 同一对话整理 | 同一对话清理并出分表标注 `.xlsx` |

[Lobstr.io](https://app.lobstr.io/?ref=aibomb) Free 档 $0/月含 100 credits、1 并发、保留 7 天；Starter 档 $20/月含 10,000 credits、2 并发、保留 45 天，年付 8 折（官网，2026-12-18）。每次调用 1 credit、一页最多 20 条，免费档就能接上试跑，名单要得多、查得勤再升档用于一对一开发。WorkBuddy 还能配合哪些外贸工具，见《[WorkBuddy外贸干活没头绪，22款工具照着查](/posts/workbuddy-foreign-trade-tools/)》。


文中价格为 2026 年 12 月 18 日发文时核实，实际价格以官网最新为准。
