# China Geo Website Framework

中国地理网站框架 — 基于 Vite + React + TypeScript 的前端起始项目，面向地理信息展示与扩展，并通过 GitHub Actions 自动部署至 GitHub Pages。

## 本地开发

```bash
npm install
npm run dev
```

## 构建与预览

```bash
npm run build
npm run preview
```

构建产物位于 `dist/`。`vite.config.ts` 使用相对 `base: './'`，可适配 GitHub Pages 项目路径（`https://<user>.github.io/china-geo-website-framework/`）。

## 目录结构

- `src/data/provinces.ts` — 省级行政区占位数据（`Province` 类型定义），后续可扩展完整数据与地理几何。
- `src/components/` — 可复用展示组件。
- `src/App.tsx`、`src/styles.css` — 页面骨架与样式。
- `.github/workflows/deploy.yml` — 推送到 `main` 时构建并部署 GitHub Pages。

## 部署到 GitHub Pages

1. 在 GitHub 仓库 **Settings → Pages → Build and deployment** 中，将 Source 设置为 **GitHub Actions**。
2. 推送到 `main` 后，Actions 会自动构建并发布 `dist/`。
