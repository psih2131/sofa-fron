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
</script>
