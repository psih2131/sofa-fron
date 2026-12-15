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
    'populate[Seo][populate]': '*',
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

const seo = computed(() => remoteCategory.value?.Seo || null)

useSeoMeta({
  title: () => seo.value?.seo_title || undefined,
  description: () => seo.value?.seo_description || undefined,
  keywords: () => seo.value?.seo_keywords || undefined,
  robots: () => seo.value?.robots || undefined,
  ogTitle: () => seo.value?.og_title || undefined,
  ogDescription: () => seo.value?.og_description || undefined,
  ogImage: () => mediaUrl(seo.value?.og_image) || undefined,
  ogImageAlt: () => seo.value?.og_image_alt || undefined,
  ogType: () => seo.value?.og_type || undefined,
  ogUrl: () => seo.value?.og_url || undefined,
  twitterCard: () => seo.value?.twitter_card || undefined,
  twitterTitle: () => seo.value?.twitter_title || undefined,
  twitterDescription: () => seo.value?.twitter_description || undefined,
  twitterImage: () => mediaUrl(seo.value?.twitter_image) || undefined,
})

useHead(() => {
  const current = seo.value
  if (!current)
    return {}
  const link = current.canonical_url ? [{ rel: 'canonical', href: current.canonical_url }] : []
  const structured = current.structured_data
  const script = structured
    ? [{ type: 'application/ld+json', innerHTML: typeof structured === 'string' ? structured : JSON.stringify(structured) }]
    : []
  return { link, script }
})
</script>
