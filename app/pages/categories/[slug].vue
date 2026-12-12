<template>
  <CatalogListing
    :current="slug"
    :title="headerTitle"
    :image="headerImageSrc"
    :filters="productFilters"
  />
</template>

<script setup>
const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const siteUrl = String(useRuntimeConfig().public.siteUrl || '').replace(/\/$/, '')

const { data: categoryData } = await useFetch(siteUrl ? `${siteUrl}/api/products-categories` : null, {
  key: () => `product-category-${slug.value}`,
  query: {
    'filters[slug][$eq]': slug,
    'populate[0]': 'image',
    'populate[1]': 'long_image',
  },
  watch: [slug],
})

function mediaUrl(media) {
  const url = media?.url
  if (!url)
    return ''
  return url.startsWith('http') ? url : `${siteUrl}${url}`
}

const remoteCategory = computed(() => {
  const list = categoryData.value?.data
  return Array.isArray(list) ? list[0] || null : null
})

const headerTitle = computed(() => remoteCategory.value?.title || '')

const headerImageSrc = computed(() => {
  if (!remoteCategory.value)
    return ''
  return mediaUrl(remoteCategory.value.long_image) || mediaUrl(remoteCategory.value.image)
})

const productFilters = computed(() => ({
  'filters[products_categories][slug][$eq]': slug.value,
}))
</script>
