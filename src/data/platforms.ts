// 适用平台：工具身上的第二个标签，按“在哪个平台卖货”找工具用（环节结构不变）。
// 标注依据：现有文章或官网写明的用途，没写过、没核过的不标；一个工具最多 3 个。
// 方案见 work/2026-11-30_适用平台标签/方案.md
export type Platform = { id: string; name: string; blurb: string };

export const PLATFORMS: Platform[] = [
  { id: "amazon", name: "亚马逊", blurb: "商品页、A+、站内广告能直接用上" },
  { id: "tiktok", name: "TikTok Shop", blurb: "带货短视频与投流素材" },
  { id: "shopify", name: "独立站", blurb: "Shopify 等自建站：看同行、做页面、做 GEO" },
  { id: "b2b", name: "B2B 外贸", blurb: "找海外采购商、发开发信、做报价页" },
  { id: "any", name: "不限平台", blurb: "文档、演示、长文研读等通用工具" },
];

export const platformName = (id: string) =>
  PLATFORMS.find(p => p.id === id)?.name ?? id;
