<template>
  <CatalogListing
    current="all"
    :title="title"
    :image="image"
  />
</template>

<script setup>
import { findCategory } from '~/utils/catalog'

const category = findCategory('all')
const title = category?.headline || ''
const image = category?.image || ''

useSeoMeta({
  title: 'Каталог мебели — мебельная фабрика Виктория',
  description: 'Весь каталог мебели фабрики Виктория: гостиные, спальни, прихожие и другие комнаты.',
  keywords: 'каталог мебели, мебель Виктория, купить мебель',
  robots: 'index, follow',
  ogTitle: 'Каталог мебели — мебельная фабрика Виктория',
  ogDescription: 'Весь каталог мебели фабрики Виктория: гостиные, спальни, прихожие и другие комнаты.',
  ogImage: 'https://www.vic-mebel.ru/share/catalog.jpg',
  ogImageAlt: 'Каталог мебели Виктория',
  ogType: 'website',
  ogUrl: 'https://www.vic-mebel.ru/categories/all',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Каталог мебели — мебельная фабрика Виктория',
  twitterDescription: 'Весь каталог мебели фабрики Виктория: гостиные, спальни, прихожие и другие комнаты.',
  twitterImage: 'https://www.vic-mebel.ru/share/catalog.jpg',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://www.vic-mebel.ru/categories/all' }],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Каталог',
      url: 'https://www.vic-mebel.ru/categories/all',
    }),
  }],
})
</script>
