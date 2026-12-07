// 本站自己做的免费小工具，/free-tools/ 汇总页和导航“免费工具”高亮都读这里。
// 新工具上线时在这里加一条；path 是工具页地址（不要改已发出去的地址，如 /check/）。
export type FreeTool = {
  name: string;
  path: string;
  section: string; // 对应业务环节，和 AI 武器库的环节名一致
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
];

// 导航高亮用：当前路径的第一段落在这些里，就算“免费工具”
export const FREE_TOOL_SEGMENTS = [
  "free-tools",
  ...FREE_TOOLS.map(t => t.path.split("/").filter(Boolean)[0]),
];
