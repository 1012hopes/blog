<script setup lang="ts">
import { data as posts } from '../data/posts.data'
import { data as projects } from '../data/projects.data'

const latestPosts = posts.slice(0, 3)
const featuredProjects = projects.filter((project) => project.featured).slice(0, 2)
const stack = ['TypeScript', 'Vue', 'Vite', 'Node.js', 'CSS Architecture', 'Cloudflare']
</script>

<template>
  <main class="home-shell">
    <section class="hero-panel">
      <div class="hero-copy">
        <p class="eyebrow">Personal Tech Blog</p>
        <h1>Kai Notes</h1>
        <p class="hero-summary">
          记录前端工程、TypeScript、产品构建与长期学习。这里是我的技术笔记、项目档案和公开思考。
        </p>
        <div class="hero-actions" aria-label="个人链接">
          <a class="brand-button primary" href="https://github.com/your-name" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a class="brand-button" href="mailto:hello@example.com">hello@example.com</a>
        </div>
      </div>
      <div class="profile-card" aria-label="个人信息">
        <img src="/avatar.svg" width="112" height="112" alt="Kai 的头像" />
        <div>
          <p class="profile-name">Kai</p>
          <p class="profile-role">Frontend Engineer / Technical Writer</p>
        </div>
      </div>
    </section>

    <section class="content-band">
      <div class="section-heading">
        <p class="eyebrow">Latest Writing</p>
        <h2>最新文章</h2>
      </div>
      <div class="post-grid">
        <article v-for="post in latestPosts" :key="post.url" class="post-card">
          <a :href="post.url">
            <span>{{ post.category }}</span>
            <h3>{{ post.title }}</h3>
            <p>{{ post.description }}</p>
            <small>{{ post.date }} · {{ post.readingTime }}</small>
          </a>
        </article>
      </div>
    </section>

    <section class="content-band split-band">
      <div>
        <div class="section-heading">
          <p class="eyebrow">Featured Work</p>
          <h2>精选项目</h2>
        </div>
        <div class="project-mini-list">
          <article v-for="project in featuredProjects" :key="project.name" class="project-card compact">
            <h3>{{ project.name }}</h3>
            <p>{{ project.description }}</p>
            <div class="tag-row">
              <span v-for="item in project.tech" :key="item">{{ item }}</span>
            </div>
          </article>
        </div>
      </div>
      <div>
        <div class="section-heading">
          <p class="eyebrow">Toolbox</p>
          <h2>技术栈</h2>
        </div>
        <div class="stack-cloud">
          <span v-for="item in stack" :key="item">{{ item }}</span>
        </div>
      </div>
    </section>
  </main>
</template>
