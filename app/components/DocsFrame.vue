<template>
  <div class="docs-page">
    <div class="container">
      <nav class="crumbs" aria-label="Хлебные крошки">
        <NuxtLink to="/">Главная /</NuxtLink>
        <NuxtLink to="/documents">Документы /</NuxtLink>
        <span>{{ title }}</span>
      </nav>

      <div class="docs-page__layout">
        <aside class="docs-nav">
          <p>Документы</p>
          <NuxtLink
            v-for="item in documents"
            :key="item.slug"
            :to="`/documents/${item.slug}`"
            :class="{ 'is-active': item.slug === current }"
          >
            {{ item.title }}
          </NuxtLink>
        </aside>

        <article class="docs-sheet">
          <h1>{{ title }}</h1>
          <p class="docs-sheet__meta">Мебельная фабрика «Виктория» · редакция от 27 ноября 2026</p>
          <slot />
        </article>
      </div>
    </div>
  </div>
</template>

<script setup>
import { documents } from '~/utils/documents'

defineProps({
  title: {
    type: String,
    required: true,
  },
  current: {
    type: String,
    required: true,
  },
})
</script>
