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
            v-for="item in items"
            :key="item.documentId || item.slug"
            :to="`/documents/${item.slug}`"
            :class="{ 'is-active': item.slug === current }"
          >
            {{ item.nav_title || item.page_title }}
          </NuxtLink>
        </aside>

        <article class="docs-sheet">
          <h1>{{ title }}</h1>
          <slot />
        </article>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: '',
  },
  current: {
    type: String,
    default: '',
  },
  items: {
    type: Array,
    default: () => [],
  },
})
</script>
