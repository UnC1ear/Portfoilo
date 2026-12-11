# 安全策略 / Security Policy

## 支持的版本 / Supported Versions

当前仅针对 `main` 分支及最新 `1.x` 版本提供安全修复。

Security updates are provided for the `main` branch (`1.x`).

## 内置安全机制 / Built-in Security Controls

- **纯静态输出**：无服务端运行时、数据库或用户认证接口，攻击面极小。
- **链接协议白名单**：Content Collections Schema（`src/content.config.ts`）强制作品 `cover`、`gallery`（远程地址）与 `links[].url` 仅允许 `http:` / `https:` 协议；`src/lib/url.ts`、`SocialLinks.astro`、作品详情页及灯箱脚本均会校验并拒绝 `javascript:`、`data:`、`file:` 与 `//` 协议相对地址。
- **配置颜色校验**：`src/lib/color.ts` 在构建期校验 `siteConfig.accentColor` 与 `siteConfig.accentColorDark`，防止非法 CSS 值注入。
- **零 `innerHTML` 渲染**：客户端脚本全部采用 `textContent` 与受控 DOM 属性更新。

## 静态托管推荐响应头 / Recommended HTTP Security Headers

由于本系统输出纯静态 HTML/CSS/JS，建议在 Cloudflare Pages、Vercel、Nginx 或反向代理层额外配置以下响应头：

```text
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

如需启用严格的 `Content-Security-Policy`（CSP），请注意本项目在 `<head>` 内包含一小段用于无闪烁主题初始化的内联脚本（[`src/layouts/BaseLayout.astro`](src/layouts/BaseLayout.astro)），部署时可通过散列（hash）放行该脚本，或按实际托管环境调整策略。

## 漏洞报告 / Reporting a Vulnerability

如发现潜在安全漏洞，请**不要**直接在公开 Issue 中披露利用细节，建议通过以下方式私密反馈：

1. 在 GitHub 仓库 [`UnC1ear/Portfoilo`](https://github.com/UnC1ear/Portfoilo/security/advisories) 使用 **Report a vulnerability**（Private Vulnerability Reporting）提交报告。
2. 如该功能尚未启用，可通过仓库主页公开联系方式或向维护者发送私密邮件说明复现路径与影响范围。

Please **do not** disclose security vulnerabilities in public GitHub issues. Report them privately via [GitHub Security Advisories](https://github.com/UnC1ear/Portfoilo/security/advisories) or by contacting the maintainer directly with reproduction details.
