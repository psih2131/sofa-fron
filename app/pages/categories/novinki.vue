<template>
  <CatalogListing
    current="novinki"
    :title="title"
    :image="image"
    :filters="filters"
  />
</template>

<script setup>
import { findCategory } from '~/utils/catalog'

const category = findCategory('novinki')
const title = category?.headline || ''
const image = category?.image || ''
const publishedSince = new Date()
publishedSince.setMonth(publishedSince.getMonth() - 1)
const filters = {
  'filters[publishedAt][$gte]': publishedSince.toISOString(),
}

useSeoMeta({
  title: 'Новинки — мебельная фабрика Виктория',
  description: 'Новые модели мебели фабрики Виктория за последний месяц.',
  keywords: 'новинки мебели, новая мебель, фабрика Виктория',
  robots: 'index, follow',
  ogTitle: 'Новинки — мебельная фабрика Виктория',
  ogDescription: 'Новые модели мебели фабрики Виктория за последний месяц.',
  ogImage: 'https://www.vic-mebel.ru/share/novinki.jpg',
  ogImageAlt: 'Новинки мебели Виктория',
  ogType: 'website',
  ogUrl: 'https://www.vic-mebel.ru/categories/novinki',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Новинки — мебельная фабрика Виктория',
  twitterDescription: 'Новые модели мебели фабрики Виктория за последний месяц.',
  twitterImage: 'https://www.vic-mebel.ru/share/novinki.jpg',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://www.vic-mebel.ru/categories/novinki' }],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Новинки',
      url: 'https://www.vic-mebel.ru/categories/novinki',
    }),
  }],
})
</script>
