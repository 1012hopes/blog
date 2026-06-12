import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import ArticleFooter from './components/ArticleFooter.vue'
import HomeView from './components/HomeView.vue'
import PostsIndex from './components/PostsIndex.vue'
import ProjectsGrid from './components/ProjectsGrid.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ArticleFooter', ArticleFooter)
    app.component('HomeView', HomeView)
    app.component('PostsIndex', PostsIndex)
    app.component('ProjectsGrid', ProjectsGrid)
  }
} satisfies Theme
