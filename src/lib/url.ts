const SCHEME_RE = /^[a-zA-Z][a-zA-Z\d+.-]*:/;
const CONTROL_CHAR_RE = /[\u0000-\u001f\u007f]/;

/**
 * 判断链接是否为外部 HTTP/HTTPS 地址。
 */
export function isExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url.trim());
}

/**
 * 判断链接是否属于允许的安全协议或站内路径（拒绝 // 协议相对地址及 javascript:/data:/file: 等危险协议）。
 */
export function isSafeHref(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed || CONTROL_CHAR_RE.test(trimmed) || trimmed.startsWith('//')) {
    return false;
  }
  if (trimmed.startsWith('#') || trimmed.startsWith('/')) {
    return true;
  }
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  }
  if (/^(?:mailto|tel):/i.test(trimmed)) {
    const colonIndex = trimmed.indexOf(':');
    return trimmed.slice(colonIndex + 1).trim().length > 0;
  }
  if (SCHEME_RE.test(trimmed)) {
    return false;
  }
  return true;
}

/**
 * 校验链接安全性，非法时抛出明确错误并返回去首尾空白后的字符串。
 */
export function assertSafeHref(url: string, sourceLabel = 'URL'): string {
  const trimmed = url.trim();
  if (!isSafeHref(trimmed)) {
    throw new Error(`Unsafe or invalid ${sourceLabel}: "${url}".`);
  }
  return trimmed;
}

/**
 * 校验图片地址是否为站内绝对路径（非 //）或合法 HTTP/HTTPS URL。
 */
export function isSafeImageSrc(src: string): boolean {
  const trimmed = src.trim();
  if (!trimmed || CONTROL_CHAR_RE.test(trimmed)) {
    return false;
  }
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return true;
  }
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  }
  return false;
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
 * 外部链接（http/https/mailto/tel）与锚点（#）会原样返回，危险协议与 // 协议相对路径将被拒绝。
 */
export function withBase(path: string): string {
  if (!path) {
    return '';
  }

  const trimmed = assertSafeHref(path, 'withBase path');
  if (
    /^https?:\/\//i.test(trimmed) ||
    /^mailto:/i.test(trimmed) ||
    /^tel:/i.test(trimmed) ||
    trimmed.startsWith('#')
  ) {
    return trimmed;
  }

  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const cleanPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `${base}${cleanPath}` || '/';
}
