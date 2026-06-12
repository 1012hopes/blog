# Kai Notes

一个使用 VitePress + TypeScript + Markdown 搭建的个人博客模板，适合发布技术文章、学习笔记、项目展示和个人介绍。

## 功能

- 首页：头像、昵称、简介、GitHub、邮箱、最新文章、精选项目和技术栈
- 文章：Markdown 内容管理，支持分类、标签、发布时间、更新时间和阅读时间
- 文章详情：代码高亮、右侧目录、底部上一篇 / 下一篇、评论区占位
- 项目页：项目卡片、技术栈、GitHub 链接和在线预览链接
- 关于页：个人介绍、技术栈、学习方向和联系方式
- 主题：VitePress 默认主题扩展，支持深色模式和本地搜索入口

## 目录结构

```txt
.
├─ docs/
│  ├─ .vitepress/
│  │  ├─ config.ts
│  │  └─ theme/
│  │     ├─ index.ts
│  │     ├─ style.css
│  │     ├─ components/
│  │     └─ data/
│  ├─ posts/
│  ├─ public/
│  ├─ index.md
│  ├─ projects.md
│  └─ about.md
├─ package.json
├─ tsconfig.json
└─ README.md
```

## 本地开发

```bash
npm install
npm run docs:dev
```

## 构建

```bash
npm run docs:build
```

构建输出目录：

```txt
docs/.vitepress/dist
```

## Cloudflare Pages 部署

1. Framework preset 选择 `None`。
2. Build command 填写 `npm run docs:build`。
3. Build output directory 填写 `docs/.vitepress/dist`。
4. Node.js 版本建议使用 20 或更高。

## GitHub Pages 部署

可以使用 GitHub Actions 构建并发布 `docs/.vitepress/dist`：

```yaml
name: Deploy VitePress

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run docs:build
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: docs/.vitepress/dist
      - uses: actions/deploy-pages@v4
```

## 修改个人信息

- 导航、站点标题和搜索配置：`docs/.vitepress/config.ts`
- 首页内容：`docs/.vitepress/theme/components/HomeView.vue`
- 项目数据：`docs/.vitepress/theme/data/projects.data.ts`
- 文章内容：`docs/posts/*.md`
- 头像和图标：`docs/public/avatar.svg`、`docs/public/favicon.svg`

## 后续接入

- 评论：在 `ArticleFooter.vue` 的评论区占位处接入 Giscus。
- 搜索：当前启用了 VitePress local search，也保留了文章列表搜索输入位置，可替换为 Algolia。
