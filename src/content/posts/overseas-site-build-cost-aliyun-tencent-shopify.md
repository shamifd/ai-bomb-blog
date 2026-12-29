---
title: "想多开一个副渠道，独立站建站成本三条路逐项算清"
tool: "阿里云轻量应用服务器 × 腾讯云轻量应用服务器"
author: "ai_bomb"
pubDatetime: 2026-12-07T17:55:00+08:00
description: "想在亚马逊或 B2B 平台之外多开一个副渠道独立站，又怕首年花冤枉钱、次年续费翻倍。本文逐项算清海外轻量服务器自建 WordPress、Shopify 和阿里云万小智两年账单，并附空白成本表。"
tags:
  - 独立站与GEO
faq:
  - q: "用阿里云或腾讯云海外服务器搭独立站要 ICP 备案吗？"
    a: "不用。阿里云《通用网站进行ICP备案》写明托管在非中国内地服务器的网站无需 ICP 备案，腾讯云《是否需要备案》也写明解析到中国香港或其他境外服务器的不需要备案。选美国、新加坡或中国香港地域即可，域名本身仍要做实名认证。"
  - q: "轻量服务器第二年续费会涨多少？"
    a: "按 2026-12-07 官网：阿里云美国 2核2G 新用户首年 ¥68，官网折扣价 ¥672/年，接近 10 倍；腾讯云境外 2核2G30M 活动价 ¥99，到期按刊例价 ¥396/年续费，是 4 倍，且 2核2G 不享年付 85 折。账号实际续费价以控制台为准。"
  - q: "B2B 询盘站和零售站分别怎么选？"
    a: "只展示产品、留表单收询盘，选海外轻量服务器装 WordPress，第一年 ¥153～¥187、第二年 ¥491～¥762；要消费者在线刷卡下单，选 Shopify Basic，第一年约 ¥1,908～¥2,248，结账、安全和支付由平台托管。"
---

你已经在亚马逊或 B2B 平台上稳定出单，打算明年多开一个独立站当副渠道，“有多少出多少”，但真要动手，独立站建站成本到底要掏多少钱、第二年续费会不会翻倍、不懂代码能不能搭起来，网上的说法五花八门。如果你已经在 Shopify 上跑顺了、月单量稳定，这篇可以先跳过；如果你正准备开一个轻量级的副渠道独立站，还没定用哪条路，本文先帮大家把三条常见路线——用[阿里云轻量应用服务器](https://www.aliyun.com/product/swas?source=5176.29345612&userCode=hss7izhr)或[腾讯云轻量应用服务器](https://cloud.tencent.com/act/cps/redirect?redirect=30206&cps_key=1b8a672667d57128cbe8998f029d44a4&cps_promotion_id=103378)自建 WordPress、Shopify、以及[阿里云万小智](https://wanwang.aliyun.com/website/xiaozhi?source=5176.29345612&userCode=hss7izhr)——第一年和第二年的官方账单逐项算出来，再附一张空白成本表，方便你按自己的配置直接套用。

12 月 7 日，我们逐页查了阿里云、腾讯云、Shopify、WordPress 及主流支付网关的官方定价页与帮助文档，下面先把三条路分别要准备什么讲清楚，再直接看两年总账。

## 路线一：海外轻量服务器自建 WordPress，要准备什么

走自建路线，需要自己配齐四样东西：一台海外地域的轻量应用服务器、一个 `.com` 域名、一张 SSL 证书，以及免费开源的 WordPress 程序。

很多人第一步就担心备案问题。根据阿里云官方《通用网站进行ICP备案》文档（`https://help.aliyun.com/zh/icp-filing/basic-icp-service/product-overview/icp-filing-requirements-for-a-regular-website`），托管于中国内地服务器的网站需要 ICP 备案，托管于非中国内地服务器的网站无需进行 ICP 备案；腾讯云《是否需要备案》文档（`https://cloud.tencent.com/document/product/243/19630`）也写明，域名解析指向中国香港或其他境外服务器时，不需要办理 ICP 备案。面向海外买家的独立站直接选美国、新加坡或中国香港节点，解析域名即可上线。需要留意的是，在阿里云、腾讯云注册的域名本身仍要按注册商要求完成实名认证。

![阿里云官方文档：托管在非中国内地服务器的网站无需 ICP 备案（2026-12-07）](/images/site-cost/1.png)

那不懂代码能不能装起来？两家云厂商都提供了预置的 WordPress 应用镜像，不需要从零手写环境配置命令。按[阿里云轻量应用服务器](https://www.aliyun.com/product/swas?source=5176.29345612&userCode=hss7izhr)官方部署文档（`https://help.aliyun.com/zh/simple-application-server/getting-started/use-application-images-to-quickly-build-websites`），创建服务器时直接选 WordPress 应用镜像，开通后获取初始登录信息即可进入后台；[腾讯云轻量应用服务器](https://cloud.tencent.com/act/cps/redirect?redirect=30206&cps_key=1b8a672667d57128cbe8998f029d44a4&cps_promotion_id=103378)官方教程（`https://cloud.tencent.com/document/product/1207/45117`）的流程也相近，创建实例时选“应用镜像 > 网站 > WordPress”，再到应用管理页面查初始密码登录。

再看软件和证书的花费：

- **`.com` 英文域名**：阿里云万网公开价首年 ¥85、续费 ¥90/年（官网，2026-12-07）；腾讯云标准注册价首年 ¥88、续费 ¥95/年，新客若一次性注册 2 年可享首年 ¥0 加次年续费 ¥95，两年合计 ¥95（官网，2026-12-07）。
- **SSL 证书**：阿里云提供“个人测试证书（免费版）”，单域名免费，有效期 90 天，每自然年同一实名主体领取上限 20 张（`https://help.aliyun.com/zh/ssl-certificate/purchase-an-individual-test-certificate`，官网，2026-12-07）；腾讯云提供免费 DV 单域名证书，有效期 90 天，单账号领取上限 50 张，到期释放额度（`https://cloud.tencent.com/document/product/400/89868`，官网，2026-12-07）。两家免费证书到期都不能续期，每 90 天要重新申请、部署一次；如果装在 WordPress 服务器上，也可以用开源免费的 Let's Encrypt（`https://letsencrypt.org/`）配合服务器面板自动续签。
- **建站程序、主题与插件**：WordPress 本体免费开源（`https://wordpress.org/download/`，官网，2026-12-07）。只做 B2B 产品展示和询盘收集时，主题选 Astra 免费基础版（`https://wordpress.org/themes/astra/`）、询盘表单用 Contact Form 7（`https://wordpress.org/plugins/contact-form-7/`），现金支出都是 ¥0（官网，2026-12-07）。如果觉得免费表单样式太简陋、想换拖拽式付费表单插件，WPForms Basic 首年优惠价为 $49.50/年，次年恢复原价 $99/年（`https://wpforms.com/pricing/`，官网，2026-12-07）。
- **如果要在线收款**：装上免费开源的 WooCommerce（`https://wordpress.org/plugins/woocommerce/`），官方提供的 Stripe 与 PayPal 支付网关插件也都免费安装（`https://woocommerce.com/products/stripe/`、`https://woocommerce.com/products/woocommerce-paypal-payments/`，官网，2026-12-07）。交易手续费直接由支付通道按笔扣除，例如 Stripe 美国区标准在线卡费率为 2.9% + $0.30/笔，无月租，国际卡另加 1.5%，涉及货币兑换另加 1%（`https://stripe.com/en-us/pricing`，官网，2026-12-07）。

文中价格为 2026 年 12 月 7 日发文时核实，实际价格以官网最新为准。

## 路线二：Shopify，要准备什么

选 Shopify 不需要单独买服务器，也不需要自己维护主机系统和 SSL 证书，只要注册店铺账号、绑定自购的 `.com` 域名、选一套主题、上架商品并接入收款渠道即可。

价格方面，我们在 2026 年 12 月 7 日打开 Shopify 官方套餐页（`https://www.shopify.com/pricing`），页面按新加坡区以新元（SGD）计价：Basic 档月付 $39 SGD/月，年付 $35 SGD/月（年总价 $420 SGD），新客可享 3 天免费试用加上前 3 个月每月 $1 SGD（官网，2026-12-07）。不同地区打开官网看到的币种和价格不同，下单前以你自己打开的页面为准。

![Shopify 套餐页（新加坡区）：Basic 月付 S$39，前 3 个月每月 S$1（2026-12-07）](/images/site-cost/4.png)

主题商店（`https://themes.shopify.com/themes`）里目前有 24 款官方免费主题（如 Dawn、Horizon、Sense 等），副渠道起步展示商品和结账已经够用；付费主题共 1,374 款，一次性买断价格在 $100～$500 USD 之间（官网，2026-12-07）。

需要提前算进账里的还有交易费：如果你的主体无法开通 Shopify Payments、改接第三方支付通道，Shopify Basic 档每笔订单会在支付通道费率之外，额外收取 **2%** 的第三方交易手续费（官网，2026-12-07）。

## 路线三：阿里云万小智 AI 建站，要准备什么

如果你不想折腾服务器和 WordPress 后台，又不想按月付 Shopify 订阅费，可以看看[阿里云万小智](https://wanwang.aliyun.com/website/xiaozhi?source=5176.29345612&userCode=hss7izhr)（`https://wanwang.aliyun.com/website/xiaozhi`）。它把主机、存储、CDN 和建站工具打包成一体，通过对话生成页面。

要做成面向海外、免 ICP 备案的独立站，选地域时要选**中国香港**。按 2026 年 12 月 7 日官网页面，[阿里云万小智](https://wanwang.aliyun.com/website/xiaozhi?source=5176.29345612&userCode=hss7izhr) Web 应用中国香港地域 1 年价格分三档：轻量版 ¥420/年（定位静态展示型网站）、标准版 ¥1,480/年（定位动态交互型网站）、高级版 ¥2,480/年（定位在线交易型网站）（官网，2026-12-07）。

![阿里云万小智 Web 应用中国香港地域 1 年价格：轻量版 ¥420、标准版 ¥1,480、高级版 ¥2,480（2026-12-07）](/images/site-cost/5.png)

买之前先看清三项限制：
- **域名**：轻量版、标准版、高级版赠送的都是 `.CN` 域名 1 年（每实例 1 份），做海外外贸站通常还是要自己另买一个 `.com` 域名再绑定上去（分别支持绑定 1 个、2 个、3 个独立域名）。
- **多语言**：三档都标明支持 21 种语言（通过 AI 翻译生成，消耗套餐内的灵感值），但官网公开页面未列出 21 种语言的具体名单。
- **在线收款**：只有高级版（中国香港 ¥2,480/年）写明支持支付能力，且官网弹窗说明写的是“支持支付宝、微信支付”；是否支持海外信用卡、Stripe 或 PayPal，官网未写。

## 账单对比：第一年与第二年各花多少钱

为了方便横向对照，我们统一按 **2核2G 海外节点年付**（两家活动款的带宽和流量包不同，见表内）、自购 `.com` 域名、免费 SSL 与免费主题/基础插件来算。汇率取 2026 年 12 月 7 日当日市场参考值：`1 USD ≈ 6.67 CNY`，`1 SGD ≈ 5.15 CNY`。下表不含按笔扣除的支付手续费、付费插件和广告费。

| 建站路线 | 第一年总花费（组成明细） | 第二年总花费（组成明细） |
| :--- | :--- | :--- |
| **[阿里云轻量应用服务器](https://www.aliyun.com/product/swas?source=5176.29345612&userCode=hss7izhr)（美国硅谷/弗吉尼亚 2核2G 200M）+ WordPress 询盘站** | **¥153 / 约 $23**<br>（新客服务器 ¥68 + 万网 `.com` ¥85 + 软件与证书 ¥0）<br>*老用户按目录价：¥757 / 约 $113* | **¥762 / 约 $114**<br>（服务器按官网目录价 ¥672 + `.com` 续费 ¥90） |
| **[腾讯云轻量应用服务器](https://cloud.tencent.com/act/cps/redirect?redirect=30206&cps_key=1b8a672667d57128cbe8998f029d44a4&cps_promotion_id=103378)（硅谷 2核2G 30M 1024GB流量）+ WordPress 询盘站** | **¥187 / 约 $28**<br>（新客服务器 ¥99 + 腾讯云 `.com` ¥88 + 软件与证书 ¥0）<br>*老用户按刊例价：¥484 / 约 $73* | **¥491 / 约 $74**<br>（服务器按刊例价 ¥396 + `.com` 续费 ¥95） |
| **Shopify Basic（免费主题，按 12/7 新加坡区 SGD 标价）** | **年付：¥2,248 / 约 $337**<br>（`$420 SGD` 折 ¥2,163 + `.com` ¥85）<br>**新客首3月 `$1 SGD` + 9个月月付：¥1,908 / 约 $286** | **年付：¥2,253 / 约 $338**<br>（`$420 SGD` 折 ¥2,163 + `.com` 续费 ¥90）<br>**月付：¥2,500 / 约 $375** |
| **[阿里云万小智](https://wanwang.aliyun.com/website/xiaozhi?source=5176.29345612&userCode=hss7izhr)（中国香港地域，免备案，自购 `.com`）** | **轻量版：¥505 / 约 $76**（¥420 + `.com` ¥85）<br>**标准版：¥1,565 / 约 $235**（¥1,480 + `.com` ¥85） | **轻量版估算：¥510 / 约 $76**<br>**标准版估算：¥1,570 / 约 $235**<br>*（次年续费价官网未写，暂按首年同价 + 域名续费 ¥90 估算）* |

![阿里云轻量应用服务器美国（硅谷）2核2G：首年 ¥68，官网折扣价 ¥672/年（2026-12-07）](/images/site-cost/2.png)

![腾讯云轻量应用服务器硅谷 2核2G30M：活动价 ¥99，日常价 ¥396（2026-12-07）](/images/site-cost/3.png)

## 单独提醒：首年特价和次年续费差多少

买云服务器搭独立站，很多卖家第一年只盯着几十块钱的促销价，第二年收到续费账单才发现价格跳了一大截。把两家的续费规则和数字摆在明面上，心里先有底：

- **[阿里云轻量应用服务器](https://www.aliyun.com/product/swas?source=5176.29345612&userCode=hss7izhr)**：美国（硅谷/弗吉尼亚）2核2G 200M 峰值带宽款，阿里云新用户（无订单记录或累计订单金额为 0）首年专享价 **¥68/年**，产品新用户（未买过 ECS 或轻量，或已到期 13 个月以上）为 **¥79/年**，同一实名主体限 1 次；但活动弹窗里标明的官网目录价/折扣价是 **¥672/年**（官网，2026-12-07）。也就是说，新客第二年如果按目录价续费，单服务器一项会从 ¥68 涨到 ¥672，差价 ¥604，接近首年的 10 倍。公开页面未单列老客专属续费折扣，具体账号能拿到的续费价要在控制台查看。
- **[腾讯云轻量应用服务器](https://cloud.tencent.com/act/cps/redirect?redirect=30206&cps_key=1b8a672667d57128cbe8998f029d44a4&cps_promotion_id=103378)**：境外 2核2G30M Linux（50GB SSD、1024GB 月流量）活动首年价 **¥99/年**（限新用户，限 1 个；新用户口径以活动页规则为准），日常刊例价 **¥396/年**（官网，2026-12-07）。官方《价格总览》文档（`https://cloud.tencent.com/document/product/1207/73452`）写明，香港及海外节点的 12 个月 85 折时长折扣仅适用于 2核8G 及以上套餐，**2核2G 不享年付 85 折**，到期参照刊例价续费——单服务器从 ¥99 回到 ¥396，恰好是 4 倍。

算两年总账时，两家自建方案即便加上第二年原价续费，两年合计也在 ¥678～¥915 之间，仍然明显低于 Shopify Basic 两年约 ¥4,161～¥4,748 的固定订阅费（按新加坡区标价折算）；但前提是你要接受自己维护 WordPress 和每 90 天续签或自动配置 SSL 证书。

## 按你的业务选：三条路分别适合谁，什么情况别选

这三条路没有通用的标准答案，按你要做的生意类型分流就很清楚：

- **做 B2B 外贸询盘站（展示工厂、产品目录、留表单收询盘，不在线下单）**：选[阿里云轻量应用服务器](https://www.aliyun.com/product/swas?source=5176.29345612&userCode=hss7izhr)或[腾讯云轻量应用服务器](https://cloud.tencent.com/act/cps/redirect?redirect=30206&cps_key=1b8a672667d57128cbe8998f029d44a4&cps_promotion_id=103378)的海外节点装 WordPress，第一年现金投入 ¥153～¥187，第二年续费 ¥491～¥762。如果你的目标客户主要是海外采购商，站搭好之后还可以配合《[开发信插一客一页：Snov.io联动GenPage](/posts/snov-io-genpage-one-page-per-buyer/)》里的做法，把独立站当公司背书，再用定制报价页承接开发信点击。**什么情况别选**：团队里完全没人愿意进 WordPress 后台更新插件、排查报错，也不打算找外包维护的，别选这条路。
- **做 DTC 零售站（消费者直接在线下单、刷信用卡、管库存、接物流和邮件营销插件）**：直接选 Shopify Basic。虽然第一年固定成本在 ¥1,908～¥2,248 左右，比自建高出约 ¥1,700～¥2,100，但服务器安全、结账页稳定性、支付通道和常用电商插件都由平台托管；如果用自建 WordPress + WooCommerce 跑零售，除了自己盯支付插件兼容性，服务器一旦出故障或被攻击，丢单和排查的代价很容易超过省下的两千元。等零售站跑起来，想参考同行在投什么卖点，可以看我们之前写过的《[亚马逊家居卖家看站外：从DTC长投广告反推卖点](/posts/trendtrack-amazon-home-textiles/)》。**什么情况别选**：只是放十几款 B2B 产品做官网展示、全年几乎没有在线零售订单的，没必要每年交两千多块固定月租。
- **完全不想碰服务器和 WordPress，也不想付 Shopify 年费，只要一个快速上线的展示页**：可以看[阿里云万小智](https://wanwang.aliyun.com/website/xiaozhi?source=5176.29345612&userCode=hss7izhr)中国香港轻量版（首年加 `.com` 域名约 ¥505）或标准版（约 ¥1,565）。**什么情况别选**：需要欧美消费者直接刷信用卡或 PayPal 在线结账的零售站别选，目前官网高级版（¥2,480/年）只写明支持支付宝和微信支付，未写海外收款通道，且价格已接近甚至超过 Shopify Basic 年付。

## 换成你自己的情况：空白成本核算表

下面这张表只留了项目名和官方价格页入口。准备下单前，把你账号登录后看到的实时地域价、老客续费价填进去，两年的真实账单就能算出来。

| 费用项目 | 你的实际选择（配置 / 档位） | 第一年费用 | 第二年续费 | 官方价格页入口 |
| :--- | :--- | :--- | :--- | :--- |
| [阿里云轻量应用服务器](https://www.aliyun.com/product/swas?source=5176.29345612&userCode=hss7izhr)（海外） | 例：新加坡 / 美国 2核2G | | | `https://www.aliyun.com/product/swas` |
| [腾讯云轻量应用服务器](https://cloud.tencent.com/act/cps/redirect?redirect=30206&cps_key=1b8a672667d57128cbe8998f029d44a4&cps_promotion_id=103378)（海外） | 例：新加坡 / 硅谷 2核2G | | | `https://cloud.tencent.com/product/lighthouse` |
| `.com` 域名（阿里云万网） | 1 年注册 / 续费 | | | `https://wanwang.aliyun.com/help/price.html` |
| `.com` 域名（腾讯云） | 1 年注册 / 续费 | | | `https://buy.cloud.tencent.com/domain/price?type=overview` |
| SSL 证书 | 免费 90 天 / Let's Encrypt / 付费年证 | | | `https://letsencrypt.org/` |
| WordPress 主题与插件 | 免费版 / 付费版（如 WPForms 等） | | | `https://wordpress.org/themes/` |
| Shopify 套餐（如走 SaaS） | Basic 月付 / 年付 | | | `https://www.shopify.com/pricing` |
| Shopify 主题（如走 SaaS） | 免费主题 / 付费主题（$100～$500） | | | `https://themes.shopify.com/themes` |
| [阿里云万小智](https://wanwang.aliyun.com/website/xiaozhi?source=5176.29345612&userCode=hss7izhr)（如走 AI 建站） | 中国香港 轻量版 / 标准版 / 高级版 | | | `https://wanwang.aliyun.com/website/xiaozhi` |
| 支付通道费率（如在线收款） | 按预估年成交额 × 费率估算 | | | `https://stripe.com/pricing` |
| **合计** | | **填写总和** | **填写总和** | — |

副渠道独立站前期不用追求一步到位。先把你是收询盘还是做零售定下来，再对照上面两年的固定账单和续费规则选好底座，第一笔预算就不会花偏。
