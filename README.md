# Portfolio

[简体中文](README.md) | [English](README.en.md)

基于 **Astro**、**TypeScript** 与 **Tailwind CSS** 构建的**零后端开源静态作品集画廊**，内置全屏灯箱、明暗主题与中英双语。适用于建筑可视化、三维渲染、摄影、插画与空间设计等以视觉为核心的个人或工作室展示。

<img width="2560" height="1440" alt="92a565a5976eb15eca836ee0b9bdebbf" src="https://github.com/user-attachments/assets/9dc490f0-5a3b-4066-85b2-6431e0884c4a" />
<img width="2560" height="1440" alt="dae7941e20453cba3259364e819e5c33" src="https://github.com/user-attachments/assets/f0543f31-5ab7-4c07-8358-04e622096f5c" />
<img width="2560" height="1440" alt="dc50e93a078c2c87f31d0d89dc4566c0" src="https://github.com/user-attachments/assets/593f0bda-c61e-4653-b331-a51464e35ba5" />
<img width="2560" height="1440" alt="855e97113d0e1bc4c1414df70ae96bc6" src="https://github.com/user-attachments/assets/55070f1b-347e-4d6e-98aa-8a986980da77" />

## 特性

- **纯静态零运维**：基于 Astro Content Collections + Markdown 文件夹管理作品，无需数据库或服务器后端。
- **构建期图片优化**：本地作品图与 Hero 大图在构建时自动转为 WebP / AVIF 并生成响应式尺寸；也兼容外部图床 URL。
- **策展画廊体验**：全屏 Hero、首页精选作品、分类筛选、标签/关键词实时搜索、策展/时间排序（状态同步至 URL Query）。
- **独立详情页与全屏灯箱**：每个作品拥有独立页面（`/works/<slug>`）与完整 Markdown 排版，支持多图集浏览与封面自动去重；全屏灯箱支持键盘切换（`←` / `→` / `Esc`）、滚轮与按钮缩放（`+` / `-` / `0` / 单击）、放大拖拽及移动端滑动。
- **明暗双主题与自定义配置**：支持暖白画册浅色与深炭黑画廊暗色主题，无闪烁切换；可在配置文件中一行切换界面语言（`zh-CN` / `en`）、默认主题、强调色与作品分类。
- **SEO 与无障碍**：自动生成 `sitemap-index.xml` 与 OpenGraph / Twitter 分享元信息，支持键盘焦点管理与 `prefers-reduced-motion`。

## 快速开始

环境要求：**Node.js >= 22**。

```bash
# 安装依赖
npm install

# 启动本地开发服务器
npm run dev

# 类型与内容校验
npm run check

# 构建静态站点（输出至 dist/）
npm run build

# 本地预览构建产物
npm run preview
```

## 站点配置

所有站点级配置均集中在 [`src/config/site.ts`](src/config/site.ts)：

| 字段 | 说明 |
| --- | --- |
| `title` / `description` | 站点名称与默认 SEO 描述 |
| `url` | 线上站点完整地址（不含末尾斜杠，可被环境变量 `SITE_URL` 覆盖） |
| `locale` | 界面语言，可选 `'zh-CN'` 或 `'en'` |
| `defaultTheme` | 默认主题，可选 `'light'`、`'dark'` 或 `'system'` |
| `accentColor` | 主题强调色（十六进制色值，如 `'#b45309'`） |
| `accentColorDark` | 暗黑模式强调色（可选；未设置时自动基于 `accentColor` 提亮混色） |
| `author` | 作者或工作室署名（输出至 `<meta name="author">`） |
| `home.featuredLimit` | 首页「精选作品」最多展示的数量（默认 `6`） |
| `hero` | 首页全屏 Hero 的标题、副标题、按钮文案/跳转路径与图片 alt |
| `categories` | 作品分类数组 `{ id, label }[]`，其顺序决定作品页筛选按钮的显示顺序 |
| `about` | 首页「关于」引导语与 `/about` 页面正文、信息清单 |
| `socials` | 社交或外部链接列表，展示于页脚与 `/about` 页面 |
| `footer.copyright` | 页脚版权声明文案 |

## 添加作品

每件作品对应 `src/content/works/<slug>/` 下的一个独立文件夹（文件夹名即作品 URL slug），包含 `index.md` 与该作品的图片文件：

```text
src/content/works/
└── courtyard-pavilion/
    ├── index.md
    └── morning.jpg
```

### Frontmatter 字段说明

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `title` | `string` | 是 | 作品标题 |
| `summary` | `string` | 否 | 简短摘要，用于卡片与 SEO 描述 |
| `category` | `string` | 是 | 分类 ID，必须在 `siteConfig.categories` 中存在（例如 `architecture`、`landscape`、`detail`） |
| `tags` | `string[]` | 否 | 标签数组，用于搜索与详情页展示 |
| `date` | `date` | 是 | 创作或发布日期（如 `2026-08-18`） |
| `featured` | `boolean` | 否 | 是否展示在首页「精选作品」，默认 `false` |
| `order` | `number` | 否 | 策展排序权重（数字越小越靠前），默认 `0` |
| `cover` | `image \| url` | 是 | 封面图（相对路径如 `./morning.jpg` 或远程 `https://` URL） |
| `gallery` | `(image \| url)[]` | 否 | 作品多图集（支持多张本地图片或外部图床 URL；若包含封面图会自动去重） |
| `credits` | `Record<string, string>` | 否 | 灵活键值对署名栏，例如 `{ 建模: "...", 渲染: "...", 软件: "Blender" }` |
| `links` | `{ label, url }[]` | 否 | 外部相关链接列表 |
| `draft` | `boolean` | 否 | 设为 `true` 时在构建期隐藏该作品，默认 `false` |

> [!NOTE]
> 仓库内自带的示例图片（`src/assets/hero.jpg` 及示例作品图片）为 AI 生成的演示素材，主要用于开箱展示布局、构建期图片优化与灯箱交互，你可以直接删除并替换为自己的真实作品图片。

### 作品模板示例

删除 `src/content/works/` 下的示例目录后，可新建 `src/content/works/my-work/index.md`：

```markdown
---
title: 作品标题
summary: 一句话简介
category: architecture
tags:
  - 标签一
  - 标签二
date: 2026-10-01
featured: true
order: 1
cover: ./cover.jpg
gallery:
  - ./detail-1.jpg
  - ./detail-2.jpg
credits:
  建模: 你的名字
  渲染: Blender Cycles
links:
  - label: 原图查看
    url: https://example.com
draft: false
---

这里撰写作品的详细图文介绍，支持标准 Markdown 语法。
```

## 自定义指南

### 1. 替换视觉资产（Hero / Logo / Favicon）

- **Hero 首屏背景图**：直接替换 [`src/assets/hero.jpg`](src/assets/hero.jpg)（保留在 `src/assets/` 下才能触发构建期 WebP/AVIF 优化；如更换文件扩展名，请同步更新 [`src/lib/image.ts`](src/lib/image.ts) 中的 `import defaultHeroImage` 路径）。
- **导航 Logo 与网站图标**：直接替换 [`public/logo.svg`](public/logo.svg) 与 [`public/favicon.svg`](public/favicon.svg)。

### 2. 自定义主题配色与字体

- **强调色与默认主题**：在 [`src/config/site.ts`](src/config/site.ts) 中修改 `defaultTheme`（`'light' | 'dark' | 'system'`）、`accentColor` 与可选的 `accentColorDark`（支持十六进制颜色或 `rgb()`/`hsl()`/`oklch()`/`oklab()`）。
- **明暗背景与字体**：编辑 [`src/styles/global.css`](src/styles/global.css)：
  - `:root` 与 `[data-theme="dark"]` 分别控制浅色/暗黑模式下的背景色（`--bg`、`--bg-elevated`）、文字色（`--text`、`--text-muted`）与边框色（`--border`）。
  - `@theme` 中的 `--font-serif` 与 `--font-sans` 控制标题衬线体与正文字体。

### 3. 修改界面文案或扩展语言

- 所有界面固定文案集中在 [`src/i18n/zh-CN.ts`](src/i18n/zh-CN.ts) 与 [`src/i18n/en.ts`](src/i18n/en.ts)，可直接修改任意提示语。
- 如需新增语言，复制一份语言文件并在 [`src/i18n/index.ts`](src/i18n/index.ts) 注册，随后在 `src/config/site.ts` 切换 `locale`。

> [!TIP]
> 每次修改配置或新增作品后，建议运行 `npm run check` 验证分类 ID、图片路径与 Frontmatter 格式是否正确。

## 目录结构

```text
├── .github/workflows/   # CI 校验与 GitHub Pages 自动部署
├── public/              # 静态图标与 Logo（favicon.svg / logo.svg）
├── src/
│   ├── assets/          # 构建期优化资源（hero.jpg）
│   ├── components/      # Header / Footer / Seo / Lightbox / WorkCard 等组件
│   ├── config/site.ts   # 站点信息、主题色、分类、关于页与社交链接配置
│   ├── content/works/   # 作品集内容目录（每个子目录对应一个作品）
│   ├── i18n/            # 简体中文与英文界面词典
│   ├── layouts/         # 基础页面布局（BaseLayout.astro）
│   ├── lib/             # 作品查询、排序、图片处理、URL 与颜色安全校验
│   ├── pages/           # 首页、作品列表、作品详情、关于页与 404
│   ├── scripts/         # 客户端交互脚本（灯箱缩放与列表筛选）
│   └── styles/          # Tailwind CSS v4 主题变量与正文排版样式
└── src/content.config.ts # Content Collections Schema 校验规则
```

## 环境变量

| 变量名 | 默认值 | 说明 |
| --- | --- | --- |
| `SITE_URL` | `siteConfig.url` | 站点完整部署域名（用于生成 `canonical`、OpenGraph 图片地址与 `sitemap-index.xml`） |
| `BASE_PATH` | `'/'` | 部署子路径前缀（如 GitHub Project Pages 的 `/Portfoilo`） |
| `ASTRO_TELEMETRY_DISABLED` | 未设置 | 设为 `1` 可禁用 Astro CLI 遥测（CI 与受限沙箱环境推荐开启） |

## 部署

### GitHub Pages（内置自动部署）

仓库已内置 [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml)：

1. 将代码推送到你的 GitHub 仓库 `main` 分支。
2. 打开仓库的 **Settings → Pages**，将 **Source** 设置为 **GitHub Actions**。
3. 工作流通过 `actions/configure-pages` 自动解析 `SITE_URL` 与 `BASE_PATH`，同时兼容项目子路径（`https://<owner>.github.io/<repo>/`）、用户根仓库（`<owner>.github.io`）以及自定义域名。

### Vercel / Cloudflare Pages

项目对纯静态云托管平台零配置兼容：

- **Build command**：`npm run build`
- **Output directory**：`dist`
- **Environment variable**：建议配置 `SITE_URL=https://你的域名`（用于生成正确的 `canonical`、`og:image` 与 `sitemap-index.xml`）。

## 贡献与安全

- 贡献流程与提交规范请参阅 [`CONTRIBUTING.md`](CONTRIBUTING.md)。
- 安全策略、漏洞上报方式以及静态部署推荐 HTTP 安全响应头请参阅 [`SECURITY.md`](SECURITY.md)。项目在构建期与客户端均对外部链接协议（仅允许 `http:` / `https:` / `mailto:` / `tel:` 及站内路径）与主题颜色值执行校验，避免非法协议或样式注入风险。

## 开源协议

本项目基于 **[GNU General Public License v3.0](LICENSE)**（`GPL-3.0-only`）开源发布，© 2026 UnC1ear。
