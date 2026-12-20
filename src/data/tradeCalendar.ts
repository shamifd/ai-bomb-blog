// 跨年外贸政策日历数据：/trade-calendar/ 页面读这里。改数据不用动页面。
// 写法规则（2026-12-20 用户定）：只写哪号政策、哪天生效、税率或要求、对谁有直接影响、按哪个日期算、先做什么；
// 不写政策为什么出台，不写评价性、原因性的话。涉及中美关系的条目上线前先给用户过目。
// 每周更新一次：改条目、改 CALENDAR_VERIFIED_ON，页脚“更新记录”在 CALENDAR_LOG 加一行。

export type CalendarMarket =
  | "cn"
  | "us"
  | "eu"
  | "sea"
  | "me"
  | "latam"
  | "cis";

export type CalendarCategory =
  | "battery"
  | "furniture"
  | "parcel"
  | "metal"
  | "wood-paper"
  | "vehicle"
  | "all";

export type CalendarStatus = "effective" | "upcoming" | "pending";

export type CalendarItem = {
  id: string;
  /** ISO 日期，用于排序和倒计时；待定的写 null */
  date: string | null;
  /** 页面上显示的日期文字 */
  dateLabel: string;
  market: CalendarMarket;
  /** 影响哪些品类；不分品类的写 ["all"]，筛选时始终显示 */
  categories: CalendarCategory[];
  title: string;
  /** 对谁有直接影响 */
  impact: string;
  /** 按哪个日期算、口径和缓冲期 */
  basis: string;
  /** 元旦前先做什么 */
  action: string;
  sourceName: string;
  sourceUrl: string;
  status: CalendarStatus;
};

export const CALENDAR_VERIFIED_ON = "2026-12-20";

export const CALENDAR_LOG: { date: string; text: string }[] = [
  { date: "2026-12-20", text: "首版上线，收录 17 条跨年规则，数据取自已核对的《2027外贸新政避坑日历》。" },
];

export const MARKET_LABEL: Record<CalendarMarket, string> = {
  cn: "中国出口端",
  us: "美国",
  eu: "欧盟",
  sea: "东南亚",
  me: "中东",
  latam: "拉美",
  cis: "中亚",
};

export const CATEGORY_LABEL: Record<CalendarCategory, string> = {
  battery: "电池",
  furniture: "木家具",
  parcel: "电商小包直邮",
  metal: "钢铝等金属品",
  "wood-paper": "木制品、纸包装、橡胶、皮革",
  vehicle: "新能源汽车",
  all: "不分品类",
};

export const CALENDAR: CalendarItem[] = [
  {
    id: "uz-vat",
    date: "2026-12-12",
    dateLabel: "2026-12-12",
    market: "cis",
    categories: ["parcel"],
    title: "乌兹别克斯坦：非居民增值税登记范围扩到 B2C 实体商品",
    impact: "通过境外平台或独立站向当地直发实物包裹的卖家",
    basis: "完成首单后 30 天内办理增值税登记，按季申报",
    action: "核对近期发往当地的订单，满足条件的 30 天内登记",
    sourceName: "KPMG TaxNewsFlash",
    sourceUrl:
      "https://kpmg.com/us/en/taxnewsflash/news/2026/09/uzbekistan-vat-nonresident-e-commerce-sellers.html",
    status: "effective",
  },
  {
    id: "vn-origin",
    date: "2026-12-15",
    dateLabel: "2026-12-15",
    market: "sea",
    categories: ["parcel", "all"],
    title: "越南：通关后原产地核查加强；2027-03-01 起跨境小包免税额度为单笔 100 万越南盾",
    impact: "发往越南的直邮与一般贸易卖家",
    basis: "核查原产地证和实质加工凭证；小包免税额度按单笔货值",
    action: "备齐原料发票和生产环节凭证，小包按单笔 100 万越南盾（约 280 元人民币）重算",
    sourceName: "Asian Shipper",
    sourceUrl: "https://www.asianshipper.com/news?news_id=9261200000219",
    status: "effective",
  },
  {
    id: "eudr",
    date: "2026-12-30",
    dateLabel: "2026-12-30",
    market: "eu",
    categories: ["wood-paper"],
    title: "欧盟 EUDR 零毁林法规对大中型企业及原 EUTR 涵盖的小微企业生效",
    impact: "木材、家具、纸包装、橡胶、皮革等品类的对欧出口商",
    basis: "须提供地块地理坐标和尽职调查声明（DDS）；其余小微企业至 2027-06-30",
    action: "向上游要地块坐标和原料凭证，和欧盟买家确认谁出 DDS",
    sourceName: "欧盟委员会",
    sourceUrl:
      "https://environment.ec.europa.eu/topics/forests/eu-deforestation-regulation-eudr_en",
    status: "upcoming",
  },
  {
    id: "battery-rebate",
    date: "2027-01-01",
    dateLabel: "2027-01-01",
    market: "cn",
    categories: ["battery"],
    title: "电池产品增值税出口退税率由 6% 降至 0%",
    impact: "锂电、储能、电动工具配套电池出口商",
    basis: "以出口货物报关单上的出口日期为准（财政部、税务总局 2026 年第 2 号公告）",
    action: "在手电池订单盯死 12 月 31 日前报关放行，赶不及的把 6% 补进报价",
    sourceName: "财政部、税务总局",
    sourceUrl: "https://szs.mof.gov.cn/zhengcefabu/202601/t20260109_3981637.htm",
    status: "upcoming",
  },
  {
    id: "furniture-232",
    date: "2027-01-01",
    dateLabel: "2027-01-01",
    market: "us",
    categories: ["furniture"],
    title: "美国 232 木制家具关税上调：软体木家具 25%→30%，橱柜、浴室柜及配件 25%→50%",
    impact: "对美家具、卫浴柜出口工厂及贸易商",
    basis: "按美国入境清关日期；中国产品没有上限，且叠加 301 清单 3 的 25% 与反倾销、反补贴税",
    action: "2027 年一季度报价先按 30% 和 50% 算底价，合同加税率变动条款",
    sourceName: "HAWA Expo",
    sourceUrl: "https://www.hawaexpo.com/section-232-furniture-tariffs-2027/",
    status: "upcoming",
  },
  {
    id: "my-einvoice",
    date: "2027-01-01",
    dateLabel: "2027-01-01",
    market: "sea",
    categories: ["parcel"],
    title: "马来西亚：境外电商平台强制接入电子发票",
    impact: "马来市场平台及独立站卖家",
    basis: "不设延期，按规定开具",
    action: "核对税务编号和订单申报字段",
    sourceName: "Baker McKenzie",
    sourceUrl:
      "https://www.bakermckenzie.com/en/insights/malaysia-new-e-invoicing-requirements-for-foreign-e-commerce-platforms",
    status: "upcoming",
  },
  {
    id: "uae-cash-vat",
    date: "2027-01-01",
    dateLabel: "2027-01-01",
    market: "me",
    categories: ["all"],
    title: "阿联酋：大额现金交易的 5% 进项 VAT 不可抵扣",
    impact: "中东线下大额现金收款、海外仓采购的贸易商",
    basis: "单笔超 10 万迪拉姆（约 2.72 万美元），或 12 个月累计超 100 万迪拉姆",
    action: "大额结算改走持牌银行账户",
    sourceName: "Arabian Business",
    sourceUrl:
      "https://www.arabianbusiness.com/finance/uae-announces-major-new-vat-rules-from-january-2027",
    status: "upcoming",
  },
  {
    id: "cn-810",
    date: "2027-01-31",
    dateLabel: "2027 年 1 月内",
    market: "cn",
    categories: ["all"],
    title: "国务院 810 号令：2026 年第四季度平台涉税信息报送窗口",
    impact: "跨境电商卖家，以及报关主体、收款主体、店铺主体不一致的企业",
    basis: "平台在季度次月报送卖家身份、交易额和收款信息",
    action: "把平台导出流水、银行回款和报关单据对一遍",
    sourceName: "搜狐（810 号令解读）",
    sourceUrl: "https://m.sohu.com/a/1116672875_123012093",
    status: "upcoming",
  },
  {
    id: "br-cbs",
    date: "2027-01-31",
    dateLabel: "2027 年 1 月内",
    market: "latam",
    categories: ["parcel"],
    title: "巴西：联邦增值税 CBS（参考税率 10.5%）替代 PIS/COFINS",
    impact: "巴西直邮与本土店卖家",
    basis: "Remessa Conforme 的 50 美元免税门槛按 CIF（货值加运费加保险）计算",
    action: "直邮小包把运费算进货值，45 美元的货加 8 美元运费就是 53 美元",
    sourceName: "TaxUp",
    sourceUrl: "https://taxup.com.br/en/industries/retail-ecommerce/",
    status: "upcoming",
  },
  {
    id: "us-ior",
    date: "2027-01-05",
    dateLabel: "2027-01-05",
    market: "us",
    categories: ["all"],
    title: "美国 CBP 境外进口商（Foreign IOR）新规生效",
    impact: "用中国主体或非美籍控股 LLC 清关的 DDP、FBA 卖家",
    basis: "ACE 系统至 2027-05-05 只发警告不拒单；法律责任从 1 月 5 日起算",
    action: "发邮件问美国货代：清关行有没有 CTPAT 资质，1 月 5 日后怎么申报",
    sourceName: "EY Global Tax News",
    sourceUrl:
      "https://globaltaxnews.ey.com/news/2026-2653-us-cbp-announces-transition-flexibility-for-foreign-importer-of-record-rule-ace-to-issue-warnings-rather-than-rejections-through-5-may-2027",
    status: "upcoming",
  },
  {
    id: "us-301-exclusions",
    date: "2027-01-09",
    dateLabel: "2027-01-09 23:59（美东）",
    market: "us",
    categories: ["all"],
    title: "美国：剩余 178 项对华 301 关税豁免到期",
    impact: "164 项工业与消费品、14 项光伏制造设备的出口商",
    basis: "按美国入境清关日期；1 月 10 日起恢复 7.5% 或 25%",
    action: "找货代确认预计清关日，在途柜按新税率重算",
    sourceName: "Thomson Reuters",
    sourceUrl:
      "https://tax.thomsonreuters.com/blog/january-2027-us-china-trade-deadlines/",
    status: "upcoming",
  },
  {
    id: "cbam",
    date: "2027-02-01",
    dateLabel: "2027-02-01",
    market: "eu",
    categories: ["metal"],
    title: "欧盟 CBAM 碳证书开售",
    impact: "钢铁、铝、水泥、化肥等对欧出口商",
    basis: "2027 年 1 月提交核查报告，2027-09-30 前完成 2026 年度清缴",
    action: "向欧盟买家提供核查后的实际排放数据，否则按默认值计",
    sourceName: "Dimerco",
    sourceUrl:
      "https://dimerco.com/news-press/eu-cbam-2027-compliance-deadlines-approaching/",
    status: "upcoming",
  },
  {
    id: "sa-einvoice",
    date: "2027-02-01",
    dateLabel: "2027-02-01",
    market: "me",
    categories: ["all"],
    title: "沙特：电子发票第二阶段第 25 批，门槛降至年营收 18.75 万沙特里亚尔",
    impact: "有沙特本地 VAT 税号的品牌和电商",
    basis: "约合人民币 36 万元，2 月 1 日前接通系统",
    action: "确认自己是否在名单内，2 月 1 日前接通",
    sourceName: "Siddiqui Law",
    sourceUrl:
      "https://lawyersiddiqui.com/en/insights/e-invoicing-phase-2-integration-saudi-arabia",
    status: "upcoming",
  },
  {
    id: "battery-passport",
    date: "2027-02-18",
    dateLabel: "2027-02-18",
    market: "eu",
    categories: ["battery"],
    title: "欧盟数字电池护照（二维码）强制实施",
    impact: "动力电池及 2kWh 以上工业电池的对欧出口商",
    basis: "进入欧盟市场的上述电池须带可扫码查询的数字护照",
    action: "和电池厂确认二维码和数据字段是否备齐",
    sourceName: "Arianee",
    sourceUrl: "https://www.arianee.com/en/regulation/battery-pass",
    status: "upcoming",
  },
  {
    id: "vn-417",
    date: "2027-03-01",
    dateLabel: "2027-03-01",
    market: "sea",
    categories: ["parcel"],
    title: "越南：第 417 号令，跨境小包免税额度收紧到单笔 100 万越南盾",
    impact: "发往越南的直邮卖家",
    basis: "按单笔货值，约合 280 元人民币",
    action: "超额的小包按应税重算成本",
    sourceName: "Asian Shipper",
    sourceUrl: "https://www.asianshipper.com/news?news_id=9261200000219",
    status: "upcoming",
  },
  {
    id: "nev-rebate",
    date: "2027-04-01",
    dateLabel: "2027-04-01",
    market: "cn",
    categories: ["vehicle"],
    title: "新能源汽车（67 个税号）出口退税率 13%→9%；电子烟装置及部件（24 个税号）取消出口退税",
    impact: "新能源汽车和电子烟出口商",
    basis: "以出口货物报关单上的出口日期为准（财政部 2026 年第 29 号公告）",
    action: "做长单的在合同里留阶梯条款",
    sourceName: "财政部",
    sourceUrl: "http://szs.mof.gov.cn/zhengcefabu/202610/t20261012_4002592.htm",
    status: "upcoming",
  },
  {
    id: "th-parcel",
    date: null,
    dateLabel: "2027 年初（待皇家公报）",
    market: "sea",
    categories: ["parcel"],
    title: "泰国：跨境小包优惠税率取消，恢复法定税率，最高 30%",
    impact: "泰国快递、邮政及自贸区直邮小包卖家",
    basis:
      "皇家公报刊登后 15 天生效；耳机、音响、塑料制品、健身器材 10%→30%，太阳镜 5%→30%；一般贸易大货保留自贸协定税率",
    action: "直邮热销款按 30% 重算毛利，关注公报刊登日期",
    sourceName: "Deloitte tax@hand",
    sourceUrl:
      "https://www.taxathand.com/article/42001/Thailand/2026/Direct-to-consumer-e-commerce-imports-to-be-disqualified-from-special-duty-rates",
    status: "pending",
  },
];
