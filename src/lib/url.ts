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
