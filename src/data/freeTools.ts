// 本站自己做的免费小工具，/free-tools/ 汇总页和导航“免费工具”高亮都读这里。
// 新工具上线时在这里加一条；path 是工具页地址（不要改已发出去的地址，如 /check/）。
export type FreeTool = {
  name: string;
  path: string;
  section: string; // 卡片上的小标签：业务环节或场景
  pain: string; // 一句话：读者碰到什么麻烦、工具帮他查出/算出什么
  input: string; // 要准备什么
};

export const FREE_TOOLS: FreeTool[] = [
  {
    name: "开发信发信域名体检",
    path: "/check/",
    section: "外贸获客",
    pain: "开发信总进垃圾箱或客户说没收到，先查公司域名的 MX、SPF、DKIM、DMARC 有没有配齐，并生成可以直接转给 IT 或邮箱服务商的修改说明。",
    input: "公司域名或公司邮箱地址",
  },
  {
    name: "欧盟小包成本计算器",
    path: "/eu-parcel/",
    section: "跨境直邮",
    pain: "欧盟 €3 小包关税和 €2 处理费按报关行收、计入 VAT 税基。填货值、件数和报关行数，算出直邮每单、每件多出多少成本，以及什么时候转欧盟本地仓更划算。",
    input: "单票货值、件数、报关行数（几个不同税号）、运费",
  },
  {
    name: "跨年外贸政策日历",
    path: "/trade-calendar/",
    section: "关税与合规",
    pain: "元旦前后退税、关税、清关和税务规则集中变化，选品类和出货市场，只看和自己有关的几条：哪天生效、按哪个日期算、先做什么，每周更新。",
    input: "品类、出货市场，需要对照时再填报关日或预计清关日",
  },
];

// 导航高亮用：当前路径的第一段落在这些里，就算“免费工具”
export const FREE_TOOL_SEGMENTS = [
  "free-tools",
  ...FREE_TOOLS.map(t => t.path.split("/").filter(Boolean)[0]),
];
