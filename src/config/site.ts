export type Locale = 'zh-CN' | 'en';
export type DefaultTheme = 'light' | 'dark' | 'system';

export interface CategoryConfig {
  /** 分类唯一标识，需与作品 frontmatter 中的 `category` 一致 */
  id: string;
  /** 页面上展示的分类名称（支持按站点语言或个人偏好自定义） */
  label: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface SiteConfig {
  /** 站点名称（显示在导航栏、浏览器标签页与分享卡片中） */
  title: string;
  /** 站点副标题 / SEO 默认描述 */
  description: string;
  /** 部署后的完整站点地址（无末尾斜杠），也可通过环境变量 SITE_URL 覆盖 */
  url: string;
  /** 界面语言：'zh-CN' | 'en' */
  locale: Locale;
  /** 默认明暗主题：'light' | 'dark' | 'system' */
  defaultTheme: DefaultTheme;
  /** 主题强调色（十六进制颜色值，用于浅色模式高亮按钮、标签与焦点指示） */
  accentColor: string;
  /** 暗黑模式下的主题强调色（可选；未设置时自动基于 accentColor 提亮混色） */
  accentColorDark?: string;
  /** 作者 / 工作室署名 */
  author: string;
  /** 首页相关配置 */
  home: {
    /** 首页「精选作品」最多展示的作品数量 */
    featuredLimit: number;
  };
  /** 首页顶部 Hero 区域配置 */
  hero: {
    /** 主标题 */
    title: string;
    /** 副标题（留空则不显示） */
    subtitle: string;
    /** 按钮文案 */
    ctaLabel: string;
    /** 按钮跳转路径（站内相对路径，将自动拼接 base） */
    ctaHref: string;
    /** Hero 背景图的替代文本 */
    imageAlt: string;
  };
  /**
   * 作品分类列表（顺序即筛选按钮的显示顺序）
   * 修改或增减分类时，请同步确保作品 frontmatter 中的 `category` 使用这里的 `id`
   */
  categories: readonly CategoryConfig[];
  /** 关于页面与首页「关于」区块配置 */
  about: {
    /** 首页「关于」区块的简短引导语 */
    homeIntro: string;
    /** /about 页面主标题 */
    headline: string;
    /** /about 页面正文段落（支持多段） */
    paragraphs: string[];
    /** /about 页面侧边信息列表（例如：常用工具、所在地、联系邮箱等） */
    details: { label: string; value: string }[];
  };
  /** 社交或外部链接（展示在页脚与关于页） */
  socials: SocialLink[];
  /** 页脚版权信息 */
  footer: {
    copyright: string;
  };
}

export const siteConfig: SiteConfig = {
  title: 'Atelier Horizon',
  description:
    '基于 Astro + Tailwind CSS 的零后端开源静态作品集画廊，面向建筑可视化、空间设计与三维渲染展示，内置全屏灯箱、明暗主题与双语。',
  url: 'https://example.com',
  locale: 'zh-CN',
  defaultTheme: 'system',
  accentColor: '#b45309',
  accentColorDark: '#f59e0b',
  author: 'Studio Example',

  home: {
    featuredLimit: 6,
  },

  hero: {
    title: '光影之间，构筑空间诗意',
    subtitle: 'Architectural Visualization & Spatial Works',
    ctaLabel: '浏览全部作品',
    ctaHref: '/works',
    imageAlt: '暮色中的古典木构庭院渲染图',
  },

  categories: [
    { id: 'architecture', label: '建筑' },
    { id: 'landscape', label: '景观' },
    { id: 'detail', label: '细部' },
  ] as const,

  about: {
    homeIntro:
      '这里是一套零后端、纯静态的开源作品集系统。你可以将其用于展示建筑可视化、三维渲染、摄影、插画或任何以视觉为核心的个人创作。',
    headline: '关于本画廊',
    paragraphs: [
      'Portfolio 是一套基于 Astro 与 Tailwind CSS 构建的开源静态作品集模板，专注于大尺寸图像呈现、克制的画廊排版以及零服务器运维成本的长期维护体验。',
      '所有作品均以独立的文件夹形式存放在内容目录中，构建阶段自动完成图片转码与响应式尺寸裁切，无需数据库或后台服务即可直接部署至 GitHub Pages、Cloudflare Pages 或 Vercel。',
      '你可以自由修改站点的默认语言、明暗主题、强调色与作品分类，将它快速定制成属于你自己的线上美术馆。',
    ],
    details: [
      { label: '定位', value: '开源静态画廊模板' },
      { label: '技术栈', value: 'Astro · TypeScript · Tailwind CSS' },
      { label: '开源协议', value: 'GNU GPL v3.0' },
      { label: '联系邮箱', value: 'hello@example.com' },
    ],
  },

  socials: [
    { label: 'GitHub', url: 'https://github.com/UnC1ear/Portfolio' },
    { label: 'Email', url: 'mailto:hello@example.com' },
  ],

  footer: {
    copyright: '© 2026 Portfolio. Licensed under GNU GPL v3.0.',
  },
};
