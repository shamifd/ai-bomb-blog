---
title: "催尾款怕忘，Invoice Ninja 自动发提醒"
tool: "Invoice Ninja"
author: "ai_bomb"
pubDatetime: 2026-12-28T12:52:00+08:00
description: "Invoice Ninja 是在网上开英文发票、记收款的工具。你一个人管七八张外贸单，催尾款全靠记、一忙就拖到过期不好开口，这篇直接给你三封英文提醒模板和定时设置，让系统按日子自动发信。"
tags:
  - 文档与SOP
faq:
  - q: "收过定金的外贸单，怎么让 Invoice Ninja 提醒邮件只写尾款金额，不写整单全款？"
    a: "先在单据的 Enter Payment 里填入实收定金，让 Balance 自动扣减为尾款；再把提醒模板里的默认变量 $balance 改成 $balance_due（不在右侧变量清单里，直接手动输入即可）。这样定金未收时显示定金金额，收过定金后显示尾款金额。"
  - q: "发货前才付尾款、开单时没有固定付款日，能用自动提醒吗？"
    a: "可以。建单时把到期日先留空，系统不会发任何提醒；等货做好、确定付款日期后，再回单据补填到期日并保存，系统随即就会排上下次发送时间。"
  - q: "Invoice Ninja 免费版能自动发催款邮件吗？开试用前要注意什么？"
    a: "免费版（0 美元，5 个客户，发票不限张数）改不了催款模板，自动提醒需要开 Pro（月付 14 美元，后台提供需绑卡的 14 天试用）。开试用前建议先用免费账号完成手机号验证，免得邮件发不出去白耗试用天数；不想续费时在 Settings → Account Management → Plan 页面底部点 Downgrade to Free Plan 即可。"
---

离春节放假没几周，你一个人管着七八张没结清的单，心里一直记着要催尾款。汉堡那家的 500 个可折叠收纳箱，总价 6,000 欧，定金收了 1,800，剩下的 4,200 说好昨天付。你今天翻聊天记录才想起来，对话框里写了两行又删掉，怕老客户觉得你不信任他。

[Invoice Ninja](https://app.invoicing.co/#/register?rc=scncolsjzx9dbbjwfspcgzsxiftqarks) 是在网上开英文发票、记收款的工具。它替你解决的正是这个麻烦：把三封英文催款邮件提前写好一次，每张单填上到期日，到期前一天、过期一天、过期三天由系统按时发出，发件人直接显示你的公司名，不用靠脑子记，也省去临场措辞的尴尬。

![收件箱里点开的第一封提醒，4,200 欧，29.12.2026 到期](/images/invoice-ninja/reminder-email.jpg)

这条 88 秒的视频把几步设置走了一遍，想先看画面可以直接点开。

<video controls playsinline preload="metadata" poster="/videos/invoice-ninja/payment-reminder-poster.jpg" aria-label="Invoice Ninja 按到期日自动发英文催尾款邮件的操作演示" style="display:block;width:100%;aspect-ratio:16/9;margin:0 auto;"><source src="/videos/invoice-ninja/payment-reminder.mp4" type="video/mp4"></video>

## 到期前一天先提醒，比过期了再催好开口

很多人觉得还没到付款日就发信显得太急，结果一忙起来，想起要催时已经过期好几天，反而更难开口。把提醒拆成三封，在到期前一天先发一封轻提醒，语气像例行通知，客户和业务员都轻松。

在 [Invoice Ninja](https://app.invoicing.co/#/register?rc=scncolsjzx9dbbjwfspcgzsxiftqarks) 后台进 `Settings → Templates & Reminders → Reminders`，把三封邮件的 `Send Email` 开关都打开。下面三封英文邮件可以直接复制进去，`$` 开头的词由系统自动换成客户名、单号、金额、日期和查看按钮，不用自己改。

第一封（First Reminder）：Days 填 `1`，Schedule 选 `Before the due date`

标题：
```
Invoice $number: $balance_due is due on $due_date
```

正文：
```
Hi $contact.first_name,

A quick reminder that a payment for invoice $number is due on $due_date.

Amount due now: $balance_due

Invoice total: $amount

$view_button

Best regards,

$company.name
```

![后台第一封提醒的标题和正文模板设置](/images/invoice-ninja/template.jpg)

![第一封提醒的 Days 1、Before the due date 与 Send Email 开关](/images/invoice-ninja/schedule.jpg)

第二封（Second Reminder）：Days 填 `1`，Schedule 选 `After the due date`

标题：
```
Invoice $number: $balance_due is now overdue
```

正文：
```
Hi $contact.first_name,

The payment for invoice $number was due on $due_date. Could you let us know the payment date?

Amount due now: $balance_due

Invoice total: $amount

$view_button

Best regards,

$company.name
```

第三封（Third Reminder）：Days 填 `3`，Schedule 选 `After the due date`

标题：
```
Following up on invoice $number ($balance_due)
```

正文：
```
Hi $contact.first_name,

Just following up on the payment for invoice $number, due on $due_date. If it has already been sent, please share the bank slip.

Amount due now: $balance_due

Invoice total: $amount

$view_button

Best regards,

$company.name
```

这里有一个细节：到期日已经过了的单，开启提醒后先发出的同样是第一封。所以第一封只写付款日是哪天，不写“还没到期”，免得话术对不上。

## 收过定金，邮件里怎么准确写 4,200 而不是 6,000

外贸单大多先收 30% 定金、再收 70% 尾款，很多人担心系统发出去写成整单全款，让客户以为你记错账。

在 [Invoice Ninja](https://app.invoicing.co/#/register?rc=scncolsjzx9dbbjwfspcgzsxiftqarks) 里收到定金后，点开单据进 `Enter Payment` 填实收金额（比如 1,800），单据上的 Balance 会自动变成 4,200。这里的记收款只是帮你记账，系统不代收钱。

重点在于模板里的金额变量：系统默认提醒用的是 `$balance`，定金还没收时，它会直接写成全款 6,000；把变量换成 `$balance_due` 后，定金没收时写的是该收的定金 1,800，收了定金之后自动显示尾款 4,200。注意 `$balance_due` 不在模板页右侧的变量清单里，直接手动打进去就能生效。

![定金没收的单用默认 $balance 变量，预览显示全款 6,000 欧](/images/invoice-ninja/amount-balance.jpg)

![同一张单改用 $balance_due 后，预览显示该收的 1,800 欧](/images/invoice-ninja/amount-balance-due.jpg)

## 发货前才付尾款，没有固定日子就先空着到期日

不少工厂单写的是“货好发照片后付尾款”，开单那天根本定不下具体付款日。

在 [Invoice Ninja](https://app.invoicing.co/#/register?rc=scncolsjzx9dbbjwfspcgzsxiftqarks) 建单时，到期日可以先留空。到期日空着的单不会触发任何提醒邮件；等大货做完、跟客户敲定付款日，再回到单据里补填到期日并保存，系统随即就会排上下次发送时间。

![单据编辑页，到期日留空时不触发提醒](/images/invoice-ninja/due-date-empty.jpg)

![货好后补填到期日 30.12.2026，保存后系统随即排上发送时间](/images/invoice-ninja/due-date-filled.jpg)

## 买家收件箱里看到的是什么样

很多人怕系统代发的邮件进了垃圾箱，或者发件人显示一串陌生英文让客户不敢点。

我们用 [Invoice Ninja](https://app.invoicing.co/#/register?rc=scncolsjzx9dbbjwfspcgzsxiftqarks) 开了几张 6,000 欧的测试单，在 `Settings → Email Settings → Send Time` 设好发送时间。12 月 28 日北京时间中午 12 点，系统自动发出三张单各自的第一封提醒，三封都进了收件箱，发件人直接显示公司名（测试用的虚构公司 Example Trading Co., Ltd.）。标题里的金额也对得上：定金没收的那张显示 1,800，收了定金的两张显示 4,200。

![收件箱列表：中午 12:00 收到三张测试单各自的第一封提醒](/images/invoice-ninja/inbox.jpg)

买家点开邮件里的按钮，会跳到一个干净的网页，上面清楚列着单号、到期日、应付金额，旁边还有 PDF 下载按钮，方便对方财务直接留底打款。

![买家点开邮件按钮看到的网页，含单号、到期日、应付金额和 PDF 下载按钮](/images/invoice-ninja/buyer-page.jpg)

## 开试用前先验证手机号，不想留在这儿取消

[Invoice Ninja](https://app.invoicing.co/#/register?rc=scncolsjzx9dbbjwfspcgzsxiftqarks) 免费版 0 美元，支持 5 个客户、发票不限张数，但改不了催款模板；要跑自动提醒得开 Pro 档，官网标价按月付 14 美元一个月，后台显示可以试用 14 天，开试用时需要绑卡。

文中价格为 2026 年 12 月 28 日发文时核实，实际价格以官网最新为准。

付款或开试用前留意两个地方：先用免费账号把手机号验证过了，再去开 14 天试用，不然账号没过验证邮件发不出去，白白耗掉试用天数；如果试完不想留，进 `Settings → Account Management → Plan`，拉到页面底部点 `Downgrade to Free Plan` 就能降回免费版。

![取消试用入口：Plan 页面底部的 Downgrade to Free Plan 按钮](/images/invoice-ninja/downgrade.jpg)

现在就可以先挑一张快到期的单建进去，收件人先填你自己的邮箱，等收到第一封提醒、确认金额和排版都没问题，再把收件人换成买家。
