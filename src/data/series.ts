// 文章系列：按阅读顺序排，不按发布时间。
// 每篇三选一：slug（独立站文章 id）/ wechat（只在公众号发过）/ 都不填（即将发布）。
export type SeriesItem = {
  /** 这一篇在流程里解决什么，导航里显示的短标题 */
  step: string;
  slug?: string;
  wechat?: string;
};

export type Series = {
  id: string;
  name: string;
  blurb: string;
  items: SeriesItem[];
  /** 系列外的延伸阅读（如多工具串联篇），挂在导航末尾 */
  extra?: { label: string; slug: string };
};

export const SERIES: Series[] = [
  {
    id: "cold-email",
    name: "外贸开发信全流程",
    blurb: "从找到买家邮箱，到信进收件箱、拿到回复",
    items: [
      { step: "按官网域名批量找采购邮箱", slug: "snov-io-email-finder" },
      {
        step: "用浏览器插件锁定具体采购负责人",
        slug: "snov-io-chrome-extension",
      },
      {
        step: "邮件 + 领英双通道：进阶功能总览",
        slug: "snov-io-multichannel-outreach",
      },
      { step: "零回复先查送达：预热与域名体检", slug: "snov-io-email-warmup" },
      { step: "发信量小也用副域名：投诉率与预热爬坡", slug: "snov-io-daily-sending-limit" },
      { step: "领英多账号轮换外联", slug: "snov-io-linkedin-rotation" },
      {
        step: "开发信里插一客一页报价页（联动 GenPage）",
        slug: "snov-io-genpage-one-page-per-buyer",
      },
    ],
    extra: {
      label: "番外：4 款工具串起一人外贸获客流程",
      slug: "b2b-foreign-trade-ai-workflow",
    },
  },
  {
    id: "buyer-samples",
    name: "采购商样例名单",
    blurb: "替各个品类先跑一份海外采购商名单，看工具能不能找到人，再决定要不要自己跑",
    items: [
      { step: "欧美家居：10 家品牌的采购岗位与点数账", slug: "home-buyer-sample-list" },
      { step: "东南亚四国：10 家采购商的岗位与点数账", slug: "sea-buyer-sample-list" },
    ],
  },
  {
    id: "buyers-by-industry",
    name: "分行业找客户",
    blurb: "每篇选一个行业，从空表走到一份能联系的客户名单",
    items: [
      { step: "宠物用品：从地图找美国独立宠物店，再查邮箱", slug: "pet-store-buyer-emails" },
      { step: "家居：从招聘信号找扩张中的品牌，再查采购", slug: "home-goods-buyers-alsona-snov" },
      { step: "汽车配件：从地图批量找拉美汽配商", slug: "auto-parts-buyers-latin-america" },
      { step: "箱包：先看哪些牌子在投广告", slug: "bag-brand-buyers-trendtrack" },
      { step: "灯具：展厅和批发商按不同职位找", slug: "lighting-buyers-getprospect" },
    ],
  },
];

export const seriesOf = (postId: string) => {
  for (const s of SERIES) {
    const index = s.items.findIndex(i => i.slug === postId);
    if (index >= 0) return { series: s, index };
    if (s.extra?.slug === postId) return { series: s, index: -1 };
  }
  return undefined;
};
