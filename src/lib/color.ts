const HEX_COLOR_RE =
  /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;

const FUNC_COLOR_RE =
  /^(?:rgb|hsl|oklch|oklab)a?\(\s*[0-9.]+(?:%|deg|rad|grad|turn)?(?:\s*[,/\s]\s*[0-9.]+(?:%|deg|rad|grad|turn)?)+\s*\)$/;

/**
 * 校验并规范化配置中的 CSS 颜色值（十六进制或受限函数语法），非法时抛出明确错误。
 */
export function parseCssColor(raw: string, sourceLabel: string): string {
  const trimmed = raw.trim();
  if (HEX_COLOR_RE.test(trimmed) || FUNC_COLOR_RE.test(trimmed)) {
    return trimmed;
  }
  throw new Error(
    `Invalid ${sourceLabel}: "${raw}". Expected a valid CSS color (e.g. "#b45309").`,
  );
}
