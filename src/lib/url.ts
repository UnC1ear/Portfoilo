/**
 * 判断链接是否为外部 HTTP/HTTPS 地址。
 */
export function isExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}

/**
 * 校验并解析站点根 URL（要求包含 http:// 或 https:// 协议），非法时抛出明确错误。
 */
export function parseSiteOrigin(
  rawUrl: string | URL,
  sourceLabel = 'siteConfig.url / SITE_URL',
): URL {
  if (rawUrl instanceof URL) {
    if (rawUrl.protocol !== 'http:' && rawUrl.protocol !== 'https:') {
      throw new Error(
        `Invalid ${sourceLabel}: "${rawUrl.toString()}". Expected an http:// or https:// URL.`,
      );
    }
    return rawUrl;
  }

  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      throw new Error('Unsupported protocol');
    }
    return parsed;
  } catch {
    throw new Error(
      `Invalid ${sourceLabel}: "${rawUrl}". Please provide a full URL including protocol (e.g. "https://example.com").`,
    );
  }
}

/**
 * 将站内相对路径拼接上 Astro 的 BASE_URL，兼容子路径部署（如 GitHub Pages）。
 * 外部链接（http/https/mailto/tel）与锚点（#）会原样返回。
 */
export function withBase(path: string): string {
  if (
    !path ||
    /^(https?:)?\/\//i.test(path) ||
    path.startsWith('mailto:') ||
    path.startsWith('tel:') ||
    path.startsWith('#')
  ) {
    return path;
  }

  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}` || '/';
}
