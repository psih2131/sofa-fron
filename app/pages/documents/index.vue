<template>
  <div class="docs-page">
    <div class="container">
      <nav class="crumbs" aria-label="Хлебные крошки">
        <NuxtLink to="/">Главная /</NuxtLink>
        <span>Документы</span>
      </nav>
      <h1 class="page-title">Документы</h1>
      <p class="docs-index__lead">
        Тексты ниже описывают, как устроены заказы и работа с данными на сайте мебельной фабрики «Виктория».
      </p>
      <div class="docs-index">
        <NuxtLink
          v-for="(item, index) in documents"
          :key="item.slug"
          :to="`/documents/${item.slug}`"
          class="docs-card"
        >
          <span>{{ String(index + 1).padStart(2, '0') }}</span>
          <h2>{{ item.title }}</h2>
          <p>{{ item.lead }}</p>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { documents } from '~/utils/documents'

useHead({ title: 'Документы — Виктория' })
</script>
