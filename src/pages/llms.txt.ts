import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { getSortedPosts } from "@/utils/getSortedPosts";
import { getPostUrl } from "@/utils/getPostPaths";
import config from "@/config";
import { FREE_TOOLS } from "@/data/freeTools";
import { TOOL_LIST } from "@/data/tools";

// 业务环节，与文章 tags 和 AI 武器库分组一致
const sections = [
  "外贸获客",
  "分行业找客户",
  "独立站与GEO",
  "短视频与配音",
  "电商视觉",
  "文档与SOP",
  "行业观察",
];

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL(config.site.url);
  const posts = getSortedPosts(await getCollection("posts"));
  const enPosts = await getCollection("en");
  const abs = (path: string) => new URL(path, base).href;
  const line = (p: (typeof posts)[number]) =>
    `- [${p.data.title}](${abs(getPostUrl(p.id, p.filePath, config.site.lang))}): ${p.data.description}`;

  const workflow = posts.filter(p => p.data.tags.includes("工作流串联"));
  const body = [
    `# ${config.site.title}`,
    "",
    `> ${config.site.description}。面向中国跨境电商卖家、B2B 外贸团队和出海内容创作者，按真实业务场景测评海外 AI SaaS 工具的用法、成本和适用边界。`,
    "",
    "除“English”一节外，文章均为中文。每篇围绕一个工具或一条工作流，包含上手步骤截图、价格与免费额度、和人工方案的成本对比，以及不适合的情况。部分链接为联盟推广链接。",
    "",
    "## 总览",
    "",
    `- [AI 武器库](${abs("stack/")}): 全部收录工具按业务环节分组的对照表，含痛点、适用人群、免费额度与价格`,
    `- [免费工具](${abs("free-tools/")}): 本站免费工具列表`,
    `- [关于](${abs("about/")}): 站点定位、同步平台与联盟推广说明`,
    "",
    "## 免费工具",
    "",
    ...FREE_TOOLS.map(t => `- [${t.name}](${abs(t.path)}): ${t.pain}`),
    `- [Free SPF, DKIM & DMARC Checker (English)](${abs("en/check/")}): Free SPF, DKIM, DMARC, and MX checker for business domains. Spot cold email deliverability issues in seconds and copy ready-to-send DNS fix notes for IT.`,
    "",
    "## English",
    "",
    ...enPosts.map(
      p =>
        `- [${p.data.title}](${abs(`en/posts/${p.id}/`)}): ${p.data.description}`
    ),
    "",
    "## 工具页",
    "",
    ...TOOL_LIST.map(
      t =>
        `- [${t.name}](${abs(`tools/${t.slug}/`)}): ${t.pain}。适合${t.fitFor}；${t.free}${t.price ? `；${t.price}` : ""}`
    ),
    "",
    ...(workflow.length
      ? ["## 工作流串联", "", ...workflow.map(line), ""]
      : []),
    ...sections.flatMap(sec => {
      const list = posts.filter(p => p.data.tags.includes(sec));
      return list.length ? [`## ${sec}`, "", ...list.map(line), ""] : [];
    }),
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
