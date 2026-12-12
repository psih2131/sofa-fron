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
</script>
