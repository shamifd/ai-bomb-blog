---
title: "谷歌地图商家采集别手抄，用 Lobstr 导表格"
tool: "Lobstr.io"
author: "ai_bomb"
pubDatetime: 2026-12-24T19:03:00+08:00
description: "Lobstr 是批量把网页公开信息导成表格的工具。你在谷歌地图搜出海外批发商却只能一家家抄，这篇附 84 秒操作视频和步骤，教你贴一条链接导成 Excel，并算清额度怎么扣。"
tags:
  - 外贸获客
faq:
  - q: "谷歌地图链接贴进 Lobstr 报错怎么办？"
    a: "复制浏览器地址栏里的完整长链接，不要用谷歌地图分享按钮生成的短链接（maps.app.goo.gl 开头），短链接贴进去会报错、系统不认。在 Lobstr 后台切到 By URL 粘贴长链接后点 Add 即可。"
  - q: "用 Lobstr 导出谷歌地图商家怎么控制数量和额度？"
    a: "展开 Advanced settings，在 Max Unique Results 里填想要的家数（比如填 30）；不填就会全部抓取，额度会一直扣。这个入口一家扣 1 次额度，点 Save and launch 后系统会先报预估家数和扣减额度，确认后再点 Launch now。免费版每月 100 次，Starter 版 $20/月含 10,000 次。"
  - q: "Lobstr 导出谷歌地图商家带邮箱和 WhatsApp 号码吗？"
    a: "默认导出不带邮箱，要邮箱得在运行前勾上 Extract Emails from Website，系统会去商家官网找，找到一家多扣 1 次额度，没找到不扣。导出表带电话，比如我们跑出的 30 家圣保罗汽配商全部有电话，其中 7 家是巴西手机号格式（圣保罗区号 011 后以 9 开头、共 9 位）；想试加 WhatsApp，去掉开头的 0，前面加巴西国家号 55。"
---

下午四点，你在做谷歌地图商家采集，搜了“auto parts distributor in São Paulo”，左边一长串汽配店，右边一片红点。你点开一家，抄店名、电话、网址，退回来再点下一家。抄到第十几家，已经分不清哪家抄过了。

![在谷歌地图搜圣保罗的汽配批发商：左边是店铺列表，右边是店铺位置](/images/lobstr/maps-search-list.jpg)

[Lobstr](https://app.lobstr.io/?ref=aibomb) 是从网页上批量抓公开信息、导成表格的工具。这篇的做法很直接：把谷歌地图搜索页的那条链接贴给它，30 家商家 14 秒就能进表格。

下面这条 84 秒的操作视频把整个流程走了一遍，看完再对着后面的文字步骤做就行。

<video controls playsinline preload="metadata" poster="/videos/lobstr/maps-link-to-excel-poster.jpg" aria-label="把谷歌地图搜索链接贴进 Lobstr，导出商家电话表的 84 秒操作演示" style="display:block;width:100%;aspect-ratio:16/9;margin:0 auto;"><source src="/videos/lobstr/maps-link-to-excel.mp4" type="video/mp4"></video>

### 别点分享按钮，直接复制地址栏里的长链接

在谷歌地图搜好行业和城市后，直接复制浏览器顶部地址栏里的长链接。不要点页面里的分享按钮——分享生成的短链接以 `maps.app.goo.gl` 开头，贴进 [Lobstr](https://app.lobstr.io/?ref=aibomb) 会直接报错，系统不认。

![上方粘贴 maps.app.goo.gl 短链接会报错，下方粘贴地址栏长链接才算添加成功](/images/lobstr/maps-link-paste.png)

### 贴进链接后先填上限，省得把额度全扣完

打开 [Lobstr](https://app.lobstr.io/?ref=aibomb) 后台，左侧点 `Batches` → `New batch`，选 `Google Maps Leads Scraper`，切到 `By URL`，把刚才复制的长链接贴进去点 `Add`。下方的 `Search Region` 选你的目标国家，我们这次选了 `Brazil`。

点运行之前先展开 `Advanced settings`，在 `Max Unique Results` 里填你想要几家（我们填了 30）。这一格别空着，不填就是把地图结果全部抓下来，额度会一直扣。填好后点 `Save and launch`，系统会先报这次大约抓几家、扣多少额度，核对没问题再点 `Launch now`。

### 30 家商家 14 秒出表，先挑手机号格式去试

我们用 [Lobstr](https://app.lobstr.io/?ref=aibomb) 跑了这批圣保罗汽配商：30 家、耗时 14 秒、扣 30 次额度，表里没有重复行，点下载可以选 Excel 或 CSV。

![运行完成后显示 30 条结果、消耗 30 次额度、耗时 14 秒](/images/lobstr/maps-link-run-done.png)

这 30 家全部有电话，22 家有网址，其中 7 家的电话是巴西手机号格式。从表里挑 5 家看，数据长这样：

| 店名 | 电话 | 网址 |
| :-- | :-- | :-- |
| LíderParts | 011983589684 | liderparts.srv.br |
| Auto Tech do Brasil | 011947454154 | 无 |
| São Paulo Auto Peças | 01125770524 | saopauloautopecas.com.br |
| Bani Distribuidora de Auto Peças | 01123312121 | banidistribuidora.com.br |
| JL Imports Distribuidora | 01121551996 | jlimportsdistribuidora.com.br |

拿到表后认手机号有个简单的办法：圣保罗区号 `011` 后面以 `9` 开头、共 9 位的，就是巴西手机号格式，上面前两家就是。想加 WhatsApp，先拿这几个去试——去掉开头的 `0`，前面加上巴西国家号 `55`，第一家就写成 `5511983589684`。

### 想要商家邮箱，得在运行前单独勾上

[Lobstr](https://app.lobstr.io/?ref=aibomb) 默认导出的表格不带邮箱。如果你还要邮箱，得在运行前勾上 `Extract Emails from Website`，它会去商家官网找邮箱，找到一家多扣 1 次额度，没找到不扣。

![设置页勾选 Extract Emails from Website，找到邮箱才多扣 1 次额度](/images/lobstr/maps-link-email-option.png)

### 算清扣费，拿自己的行业先跑 30 家试水

这个按链接抓取的入口，一家扣 1 次额度。[Lobstr](https://app.lobstr.io/?ref=aibomb) 免费版每月给 100 次，也就是 100 家；$20/月的 Starter 版有 10,000 次。

文中价格为 2026 年 12 月 24 日发文时核实，实际价格以官网最新为准。

下一步很具体：拿你自己的行业挑一个城市，在谷歌地图搜完复制长链接，先填 30 家跑一遍，看看导出的电话里有几个手机号格式，再决定要不要扩大。拿到名单以后怎么抽样核对、怎么防骗，可以看[《谷歌地图找客户太慢，Lobstr.io批量导电话》](/posts/lobstr-google-maps-leads/)；那篇用的是填搜索词的入口，按页扣额度，和这篇按家扣的计费方式不同。
