---
title: "独立站怎么收集客户邮箱，Poptin 离开弹窗做法"
tool: "Poptin"
author: "ai_bomb"
pubDatetime: 2026-12-25T17:05:00+08:00
description: "Poptin 是给网站做弹窗的工具。投广告把人拉进独立站，客人逛完就走、连个邮箱都没留，想发折扣码也没处发。这篇带你改掉两个默认设置，套四句现成文案，装好离开弹窗再算清费用。"
tags:
  - 独立站与GEO
faq:
  - q: "用 Poptin 做折扣码弹窗，客人填完邮箱看不到折扣码怎么改？"
    a: "模板默认提交后直接关闭弹窗。在编辑页左侧 `Settings` 的 `On submit button click` 里把 `Close` 换成 `Thank you`，再把提前在店铺后台建好的折扣码写进多出来的感谢页里。"
  - q: "怕客人刚进店就被弹窗打扰，Poptin 怎么设成离开时才弹？"
    a: "在 `Display rules` 里关掉默认的 `Time Delay`（进页 5 秒弹），打开 `Exit intent`。这样电脑端停留浏览不弹、离开页面时弹出；手机端往下看不弹、按返回键弹出，且默认每个访客一天弹一次。"
  - q: "Poptin 免费版够用吗，付费后要注意什么？"
    a: "免费版每月 1,000 个访客且左下角带 `Powered by Poptin` 标识，日均 60 访客的店铺半个多月会用完。付费从 19 美元/月的 Growth 档起步（5,000 访客、500 联系人，可去标识，发邮件不限封数）。付款后先到后台看自动升级项，开着时联系人超出会立即升档并扣款，不想自动扣就关掉。"
---

你在独立站卖狗狗雨衣，标价 34 美元。昨天花 30 美元投广告，来了六十个人，晚上打开后台，没有订单，也没有一个邮箱。独立站怎么收集客户邮箱，成了眼前的麻烦：客人卡在尺码上，柯基身子长、腿短，按胸围该买 L，按背长该买 M，尺码表翻了两遍还是拿不准，就把页面关了。你想问他一句狗多重、胸围多少，或者发张折扣码，都没有地方发。

[Poptin](https://www.poptin.com/?poptin_apt=gms9qadpQalihmmfcKGizaoIz) 是给网站做弹窗的工具，能在客人准备离开时弹出一张折扣，填了邮箱才看到折扣码，邮箱自动进后台名单。我们搭了一个标价 34 美元的狗狗雨衣演示页（牌子是虚构的），把做弹窗、改默认项、上线和费用账都走了一遍。

下面这条视频，把从做弹窗到后台收到邮箱的完整过程走了一遍。

<video controls playsinline preload="metadata" poster="/videos/poptin/exit-intent-popup-poster.jpg" aria-label="用 Poptin 做离开弹窗、收到客人邮箱的操作演示" style="display:block;width:100%;aspect-ratio:16/9;margin:0 auto;"><source src="/videos/poptin/exit-intent-popup.mp4" type="video/mp4"></video>

### 四句英文直接套用，先把默认关闭改掉

做离开弹窗不用写长文，把折扣说清就行。我们用在狗狗雨衣页里的四句英文，你可以直接套用，换成自己的折扣和折扣码（折扣码要先在自己店铺后台建好）：

- 标题：`Wait! Take 10% off`
- 小字：`Leave your email and we'll show you the code.`
- 按钮：`Get my code`
- 提交后：`Your code: RAIN10`

![离开页面时弹出的狗狗雨衣 10% 折扣弹窗，左下角带有免费版的 Powered by Poptin 标识](/images/poptin/exit-popup-dog-raincoat.jpg)

这套模板有个默认设置要改：客人填完邮箱后，弹窗默认直接关闭，根本看不到折扣码。在 [Poptin](https://www.poptin.com/?poptin_apt=gms9qadpQalihmmfcKGizaoIz) 编辑页左侧 `Settings` 的 `On submit button click` 里，把 `Close` 换成 `Thank you`，再把 `Your code: RAIN10` 写到多出来的感谢页里。

![编辑弹窗时，左侧 Settings 里的 On submit button click 默认选中的是 Close](/images/poptin/submit-action-close.jpg)

![把提交动作改成 Thank you 后，在多出来的感谢页里写上折扣码 RAIN10](/images/poptin/thank-you-code.jpg)

### 关掉 5 秒弹窗，只在客人要走时出现

很多卖家怕弹窗一进店就挡住页面，赶走客人。模板默认正是进页面 5 秒就弹。

在 `Display rules` 里关掉 `Time Delay`，打开 `Exit intent`。改完后我们在演示页上试了一遍：电脑端停在商品页看了 6.5 秒没有弹，离开页面约半秒弹出；手机端往下看不弹，按返回键弹出，弹窗在屏幕中间，约占四分之一。

![在 Display rules 里关掉默认的 Time Delay，只打开 Exit intent 离开触发](/images/poptin/exit-intent-trigger.jpg)

默认每个访客一天只弹一次，填过邮箱的人和关掉没填的人，当天再来都没有再弹。

### 贴一行代码上线，12 秒进后台名单

发布后，[Poptin](https://www.poptin.com/?poptin_apt=gms9qadpQalihmmfcKGizaoIz) 会给一行代码，贴在网页 `</head>` 前，装一次就行；Shopify、WordPress、Wix 有单独入口。提交邮箱后 12 秒内，后台名单里就会出现这条记录，写着日期和来自哪个页面。

![客人提交邮箱 12 秒内，后台 Leads 名单里出现记录，带日期和来源页面](/images/poptin/leads-list.jpg)

### 算清免费额度和付款前的坑

[Poptin](https://www.poptin.com/?poptin_apt=gms9qadpQalihmmfcKGizaoIz) 免费版每月 1,000 个访客，平均一天三十来个，弹窗左下角带一行 `Powered by Poptin`。按开头那家一天六十人的店算，半个多月就会用完。

付费从 Growth 起步，19 美元/月，含 5,000 个访客、500 个联系人，去掉那行标识，给名单发邮件也从每月 3,000 封变成不限；29 美元/月是 10,000 个访客、1,000 个联系人。

文中价格为 2026 年 12 月 25 日发文时核实，实际价格以官网最新为准。

付款后先看后台的自动升级开关：如果开着，联系人超出会立即升档并扣款，不想自动扣就关掉。

下一步不用全店铺开。先给一个投着广告的商品页装上 [Poptin](https://www.poptin.com/?poptin_apt=gms9qadpQalihmmfcKGizaoIz)，跑一周，看来了多少访客、留下多少邮箱，再定要不要付费。
