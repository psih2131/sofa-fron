<template>
  <div class="docs-page">
    <div class="container">
      <nav class="crumbs" aria-label="Хлебные крошки">
        <NuxtLink to="/">Главная /</NuxtLink>
        <span>Документы</span>
      </nav>
      <h1 class="page-title">Документы</h1>
      <div class="docs-index">
        <NuxtLink
          v-for="(item, index) in docs"
          :key="item.documentId || item.slug"
          :to="`/documents/${item.slug}`"
          class="docs-card"
        >
          <span>{{ String(index + 1).padStart(2, '0') }}</span>
          <h2>{{ item.nav_title || item.page_title }}</h2>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
const { docs } = await useDocs()
</script>
