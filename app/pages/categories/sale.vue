<template>
  <CatalogListing
    current="sale"
    :title="title"
    :image="image"
    :filters="filters"
  />
</template>

<script setup>
import { findCategory } from '~/utils/catalog'

const category = findCategory('sale')
const title = category?.headline || ''
const image = category?.image || ''
const filters = {
  'filters[old_price_rub][$notNull]': true,
}

useSeoMeta({
  title: 'Распродажа — мебельная фабрика Виктория',
  description: 'Мебель со скидкой со склада фабрики Виктория. Готовые модели для гостиной, спальни и прихожей.',
  keywords: 'распродажа мебели, мебель со скидкой, фабрика Виктория',
  robots: 'index, follow',
  ogTitle: 'Распродажа — мебельная фабрика Виктория',
  ogDescription: 'Мебель со скидкой со склада фабрики Виктория. Готовые модели для гостиной, спальни и прихожей.',
  ogImage: 'https://www.vic-mebel.ru/share/sale.jpg',
  ogImageAlt: 'Распродажа мебели Виктория',
  ogType: 'website',
  ogUrl: 'https://www.vic-mebel.ru/categories/sale',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Распродажа — мебельная фабрика Виктория',
  twitterDescription: 'Мебель со скидкой со склада фабрики Виктория. Готовые модели для гостиной, спальни и прихожей.',
  twitterImage: 'https://www.vic-mebel.ru/share/sale.jpg',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://www.vic-mebel.ru/categories/sale' }],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Распродажа',
      url: 'https://www.vic-mebel.ru/categories/sale',
    }),
  }],
})
</script>
