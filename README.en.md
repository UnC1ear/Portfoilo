# Portfolio

[简体中文](README.md) | [English](README.en.md)

A **zero-backend, open-source static portfolio system** built with **Astro**, **TypeScript**, and **Tailwind CSS**. Designed for architectural visualization, 3D rendering, photography, illustration, and spatial design showcases.

## Features

- **Pure Static & Zero Maintenance**: Works live as self-contained folders under Astro Content Collections (`index.md` + local images). No database or backend server required.
- **Build-Time Image Optimization**: Local images and the hero banner are automatically converted to responsive WebP / AVIF assets during build; remote image URLs are also supported.
- **Curated Gallery Experience**: Fullscreen hero banner, selected works on the home page, category filtering, real-time keyword/tag search, and curated/chronological sorting synchronized to URL query parameters.
- **Dedicated Work Pages & Fullscreen Lightbox**: Each work gets its own route (`/works/<slug>`) with full Markdown prose, multi-image gallery support with automatic cover deduplication, and an accessible `<dialog>` lightbox (keyboard navigation `←`/`→`/`Esc`, zoom `+`/`-`/`0`/click, drag-to-pan, and touch swipe).
- **Light & Dark Themes + Config-Driven Customization**: Warm museum-paper light theme and deep charcoal dark theme with flash-free initialization. Switch UI language (`zh-CN` / `en`), default theme, accent color, and categories from a single config file.
- **SEO & Accessibility**: Generates `sitemap-index.xml` and OpenGraph / Twitter meta tags automatically, with visible focus indicators and `prefers-reduced-motion` support.

## Quick Start

Requires **Node.js >= 22**.

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Run type and content checks
npm run check

# Build static site into dist/
npm run build

# Preview built output locally
npm run preview
```

## Site Configuration

Edit [`src/config/site.ts`](src/config/site.ts) to customize your site:

| Field | Description |
| --- | --- |
| `title` / `description` | Site title and default SEO description |
| `url` | Production origin without trailing slash (can be overridden by `SITE_URL`) |
| `locale` | UI language pack: `'zh-CN'` or `'en'` |
| `defaultTheme` | Default color mode: `'light'`, `'dark'`, or `'system'` |
| `accentColor` | Primary hex accent color (e.g. `'#b45309'`) |
| `author` | Author or studio credit |
| `hero` | Home hero title, subtitle, CTA label/target, and image alt text |
| `categories` | Ordered `{ id, label }[]` list defining filter buttons and valid work categories |
| `about` | Home intro paragraph plus `/about` headline, paragraphs, and detail list |
| `socials` | External/social links displayed in the footer and `/about` page |
| `footer.copyright` | Footer copyright notice |

## Adding Works

Create a directory per work at `src/content/works/<slug>/` (the directory name becomes the URL slug) containing `index.md` and its images:

```text
src/content/works/
└── courtyard-pavilion/
    ├── index.md
    └── morning.jpg
```

### Frontmatter Reference

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | `string` | Yes | Work title |
| `summary` | `string` | No | Short summary shown on cards and meta descriptions |
| `category` | `string` | Yes | Must match an `id` in `siteConfig.categories` (e.g. `architecture`, `landscape`, `detail`) |
| `tags` | `string[]` | No | Tag list for search and detail page links |
| `date` | `date` | Yes | Creation or publish date (e.g. `2026-08-18`) |
| `featured` | `boolean` | No | Show in Selected Works on the home page (default `false`) |
| `order` | `number` | No | Manual curation order (lower comes first, default `0`) |
| `cover` | `image \| url` | Yes | Cover image (relative path like `./morning.jpg` or remote `https://` URL) |
| `gallery` | `(image \| url)[]` | No | Multi-image gallery (supports multiple local assets or remote URLs; cover duplicates are removed automatically) |
| `credits` | `Record<string, string>` | No | Flexible key-value credits, e.g. `{ Modeling: "...", Render: "..." }` |
| `links` | `{ label, url }[]` | No | Related external links |
| `draft` | `boolean` | No | Excludes the work from builds when `true` (default `false`) |

> [!NOTE]
> The bundled sample images (`src/assets/hero.jpg` and sample work renders) are AI-generated demo assets included to showcase the layout, image optimization pipeline, and lightbox. Replace them freely with your own works.

## Deployment

### GitHub Pages (Built-in Workflow)

The repository includes [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml):

1. Push your repository to GitHub on the `main` branch.
2. Go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow sets `SITE_URL` and `BASE_PATH` automatically for `https://<owner>.github.io/<repo>/`. If deploying to a root `<owner>.github.io` repository, set `BASE_PATH` to `/`.

### Vercel / Cloudflare Pages

Works out of the box on static hosting platforms:

- **Build command**: `npm run build`
- **Output directory**: `dist`
- **Environment variable**: Set `SITE_URL=https://your-domain.com` so canonical links, OpenGraph image URLs, and `sitemap-index.xml` resolve to your domain.

## License

Licensed under the **[GNU General Public License v3.0](LICENSE)** (`GPL-3.0-only`), © 2026 UnC1ear.
