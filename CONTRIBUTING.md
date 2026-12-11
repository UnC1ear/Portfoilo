# 贡献指南 / Contributing

感谢对 Portfolio 的关注与贡献！本项目遵循 **GNU GPL v3.0** 协议开源，所有提交的贡献也将以相同协议发布。

## 开发环境

1. 确保本地已安装 **Node.js >= 22**。
2. Fork 本仓库并安装依赖：

```bash
npm install
npm run dev
```

## 提交前检查

在发起 Pull Request 前，请确保以下两项检查均通过且无报错：

```bash
npm run check
npm run build
```

## 提交信息规范

建议使用清晰简洁的 [Conventional Commits](https://www.conventionalcommits.org/) 格式：

- `feat:` 新增功能或配置项
- `fix:` 修复问题或兼容性缺陷
- `docs:` 文档与注释更新
- `style:` 样式调整（不影响业务逻辑）
- `refactor:` 代码重构
- `chore:` 构建脚本、依赖或 CI 配置调整

---

Thank you for your interest in contributing to Portfolio! All contributions are licensed under the **GNU GPL v3.0**.

## Development Setup

1. Ensure **Node.js >= 22** is installed (`.nvmrc` targets Node 24) and follow [`.editorconfig`](.editorconfig) formatting rules (2-space indentation, LF line endings).
2. Fork the repository, install dependencies, and start the dev server:

```bash
npm install
npm run dev
```

## Pre-PR Checks

Before opening a Pull Request, make sure both checks pass without errors or warnings:

```bash
npm run check
npm run build
```

## Commit Convention

Please follow [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `chore:`).
