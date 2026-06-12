import { createContentLoader } from 'vitepress'
import type { ContentData } from 'vitepress'

export interface PostItem {
  title: string
  description: string
  url: string
  sortDate: string
  date: string
  updated: string
  category: string
  tags: string[]
  readingTime: string
  featured: boolean
}

interface PostFrontmatter {
  title?: string
  description?: string
  date?: string
  updated?: string
  category?: string
  tags?: string[]
  readingTime?: string
  featured?: boolean
}

function formatDate(value?: string) {
  if (!value) return ''
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(new Date(value))
}

function estimateReadingTime(src = '') {
  const withoutCode = src.replace(/```[\s\S]*?```/g, '')
  const latinWords = withoutCode.match(/[A-Za-z0-9_-]+/g)?.length ?? 0
  const cjkChars = withoutCode.match(/[\u4e00-\u9fa5]/g)?.length ?? 0
  const minutes = Math.max(1, Math.ceil((latinWords + cjkChars / 2) / 220))
  return `${minutes} 分钟`
}

function normalizePost(post: ContentData): PostItem {
  const frontmatter = post.frontmatter as PostFrontmatter

  return {
    title: frontmatter.title ?? '未命名文章',
    description: frontmatter.description ?? post.excerpt ?? '',
    url: post.url,
    sortDate: frontmatter.updated ?? frontmatter.date ?? '',
    date: formatDate(frontmatter.date),
    updated: formatDate(frontmatter.updated ?? frontmatter.date),
    category: frontmatter.category ?? 'Notes',
    tags: frontmatter.tags ?? [],
    readingTime: frontmatter.readingTime ?? estimateReadingTime(post.src),
    featured: Boolean(frontmatter.featured)
  }
}

export default createContentLoader('posts/*.md', {
  includeSrc: true,
  excerpt: true,
  transform(raw) {
    return raw
      .filter((post) => post.url !== '/posts/')
      .map(normalizePost)
      .sort((a, b) => +new Date(b.sortDate) - +new Date(a.sortDate))
  }
})
