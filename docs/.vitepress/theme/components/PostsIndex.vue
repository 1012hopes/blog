<script setup lang="ts">
import { computed, ref } from 'vue'
import { data as posts } from '../data/posts.data'

const selectedCategory = ref('全部')

const categories = computed(() => {
  return ['全部', ...Array.from(new Set(posts.map((post) => post.category)))]
})

const filteredPosts = computed(() => {
  if (selectedCategory.value === '全部') return posts
  return posts.filter((post) => post.category === selectedCategory.value)
})
</script>

<template>
  <main class="listing-shell">
    <header class="page-hero slim">
      <p class="eyebrow">Writing Archive</p>
      <h1>文章</h1>
      <p>技术文章、学习笔记和项目复盘会持续沉淀在这里。</p>
      <label class="search-slot">
        <span>Search</span>
        <input type="search" placeholder="搜索文章（预留）" disabled />
      </label>
    </header>

    <div class="archive-layout">
      <aside class="category-panel" aria-label="文章分类">
        <p>分类</p>
        <button
          v-for="category in categories"
          :key="category"
          :class="{ active: selectedCategory === category }"
          type="button"
          @click="selectedCategory = category"
        >
          {{ category }}
        </button>
      </aside>

      <section class="archive-list" aria-label="文章列表">
        <article v-for="post in filteredPosts" :key="post.url" class="archive-card">
          <a :href="post.url">
            <div class="archive-meta">
              <span>{{ post.date }}</span>
              <span>{{ post.readingTime }}</span>
            </div>
            <h2>{{ post.title }}</h2>
            <p>{{ post.description }}</p>
            <div class="tag-row">
              <span v-for="tag in post.tags" :key="tag">{{ tag }}</span>
            </div>
          </a>
        </article>
      </section>
    </div>
  </main>
</template>
