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
</script>
