/**
 * 过滤掉可能执行脚本的链接
 *
 * Vue 的模板插值会自动转义, 组件内部不会把用户传入的字符串当成 HTML 解析,
 * 但是 `href` / `src` 这类属性属于"脚本执行入口":
 * `javascript:alert(1)` 依然可以在点击时执行脚本。
 * 这里统一做一次过滤。
 */
export function safeUrl(url?: string | null): string | undefined {
  if (url === undefined || url === null) return undefined;
  const value = String(url).trim();
  if (!value) return undefined;
  // javascript: / vbscript: 协议
  if (/^(javascript|vbscript)\s*:/i.test(value)) return undefined;
  // data: 只允许图片
  if (/^data:/i.test(value) && !/^data:image\//i.test(value)) return undefined;
  return value;
}
