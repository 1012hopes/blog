<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vitepress'
import { data as posts } from '../data/posts.data'

const route = useRoute()

const currentIndex = computed(() => posts.findIndex((post) => post.url === route.path))
const olderPost = computed(() => posts[currentIndex.value + 1])
const newerPost = computed(() => posts[currentIndex.value - 1])
</script>

<template>
  <footer class="article-extra">
    <nav class="article-nav" aria-label="上一篇和下一篇文章">
      <a v-if="olderPost" :href="olderPost.url">
        <span>上一篇</span>
        <strong>{{ olderPost.title }}</strong>
      </a>
      <a v-if="newerPost" :href="newerPost.url">
        <span>下一篇</span>
        <strong>{{ newerPost.title }}</strong>
      </a>
    </nav>

    <section class="comment-placeholder" aria-label="评论区">
      <p class="eyebrow">Comments</p>
      <h2>评论区</h2>
      <p>这里预留给 Giscus。接入后可以把仓库 Discussions 与文章评论关联起来。</p>
    </section>
  </footer>
</template>
