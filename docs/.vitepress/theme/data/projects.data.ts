import { defineLoader } from 'vitepress'

export interface ProjectItem {
  name: string
  description: string
  tech: string[]
  github: string
  demo: string
  featured?: boolean
}

export default defineLoader({
  load(): ProjectItem[] {
    return [
      {
        name: 'Edge Notes',
        description: '面向技术写作者的 Markdown 知识库，支持标签、全文搜索和自动发布。',
        tech: ['VitePress', 'TypeScript', 'Cloudflare Pages'],
        github: 'https://github.com/your-name/edge-notes',
        demo: 'https://example.com',
        featured: true
      },
      {
        name: 'Dev Radar',
        description: '聚合工程学习资料和项目进度的个人仪表盘，帮助沉淀长期学习路径。',
        tech: ['Vue', 'Vite', 'LocalStorage'],
        github: 'https://github.com/your-name/dev-radar',
        demo: 'https://example.com',
        featured: true
      },
      {
        name: 'Tiny UI Lab',
        description: '记录组件设计、微交互和前端工程实践的小型实验场。',
        tech: ['CSS', 'Vue SFC', 'Design System'],
        github: 'https://github.com/your-name/tiny-ui-lab',
        demo: 'https://example.com'
      }
    ]
  }
})
