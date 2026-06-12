<script setup lang="ts">
import { data as projects } from '../data/projects.data'
</script>

<template>
  <main class="listing-shell">
    <header class="page-hero slim">
      <p class="eyebrow">Selected Projects</p>
      <h1>项目</h1>
      <p>一些可展示的产品、工具和工程实验。</p>
    </header>

    <section class="project-grid" aria-label="项目列表">
      <article v-for="project in projects" :key="project.name" class="project-card">
        <div>
          <h2>{{ project.name }}</h2>
          <p>{{ project.description }}</p>
        </div>
        <div class="tag-row">
          <span v-for="item in project.tech" :key="item">{{ item }}</span>
        </div>
        <div class="project-links">
          <a :href="project.github" target="_blank" rel="noreferrer">GitHub</a>
          <a :href="project.demo" target="_blank" rel="noreferrer">在线预览</a>
        </div>
      </article>
    </section>
  </main>
</template>
