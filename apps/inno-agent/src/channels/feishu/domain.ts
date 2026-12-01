export type FeishuDomain = "https://open.feishu.cn" | "https://open.larksuite.com";
export function resolveFeishuDomain(value?: unknown): FeishuDomain {
  if (value === undefined || value === "https://open.feishu.cn") return "https://open.feishu.cn";
  if (value === "https://open.larksuite.com") return "https://open.larksuite.com";
  throw new Error("Unsupported Feishu/Lark domain");
}
