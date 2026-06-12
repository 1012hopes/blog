---
title: 用 VitePress 搭建个人博客的工程思路
description: 从内容模型、主题扩展和部署路径三个角度，拆解一个轻量个人博客的搭建方式。
date: 2026-06-01
updated: 2026-06-10
category: Engineering
tags:
  - VitePress
  - TypeScript
  - Static Site
readingTime: 5 分钟
featured: true
---

# 用 VitePress 搭建个人博客的工程思路

<p class="article-meta-line">
  <span>发布于 2026-06-01</span>
  <span>更新于 2026-06-10</span>
  <span>Engineering</span>
  <span>VitePress / TypeScript / Static Site</span>
  <span>5 分钟</span>
</p>

VitePress 很适合搭建个人博客：它保留了 Markdown 写作的低摩擦，同时允许通过 Vue 组件和 TypeScript 配置扩展出完整的站点能力。

## 内容先行

个人博客最重要的是内容模型。文章本身用 Markdown 写作，标题、摘要、分类、标签、发布时间和更新时间放在 frontmatter 中。

```md
---
title: 文章标题
description: 一句话摘要
date: 2026-06-01
updated: 2026-06-10
category: Engineering
tags:
  - VitePress
  - TypeScript
---
```

这种方式让文章详情页保持纯粹，也方便构建期数据加载器生成文章列表。

## 主题扩展

VitePress 默认主题已经处理好了导航、代码高亮、目录、暗色模式和移动端菜单。个人博客不需要从零写一套主题，只需要扩展默认主题：

```ts
import DefaultTheme from 'vitepress/theme'

export default {
  extends: DefaultTheme
}
```

这样可以把精力放在品牌化首页、文章列表、项目卡片和细节样式上。

## 部署路径

静态站点部署到 Cloudflare Pages 或 GitHub Pages 都很直接。构建命令保持为 `npm run docs:build`，输出目录是 `docs/.vitepress/dist`。

<ArticleFooter />
