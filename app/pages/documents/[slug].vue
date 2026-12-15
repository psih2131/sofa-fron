<template>
  <DocsFrame :title="doc.page_title" :current="doc.slug" :items="docs">
    <p v-if="dateText" class="docs-sheet__meta">редакция от {{ dateText }}</p>
    <div v-if="text" class="docs-sheet__body" v-html="text" />
  </DocsFrame>
</template>

<script setup>
import { marked } from 'marked'

definePageMeta({
  key: route => route.fullPath,
})

const route = useRoute()
const { docs } = await useDocs()
const doc = docs.value.find(item => item.slug === route.params.slug) || null

if (!doc)
  throw createError({ statusCode: 404, statusMessage: 'Документ не найден' })

const text = doc.text_content
  ? marked.parse(doc.text_content, { async: false, gfm: true, breaks: true })
  : ''

const dateText = doc.updatedAt
  ? new Date(doc.updatedAt).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
  : ''

const seo = doc.Seo || null
const siteUrl = String(useRuntimeConfig().public.siteUrl || '').replace(/\/$/, '')

function seoMedia(media) {
  const url = media?.url
  if (!url)
    return undefined
  return url.startsWith('http') ? url : `${siteUrl}${url}`
}

useSeoMeta({
  title: seo?.seo_title || undefined,
  description: seo?.seo_description || undefined,
  keywords: seo?.seo_keywords || undefined,
  robots: seo?.robots || undefined,
  ogTitle: seo?.og_title || undefined,
  ogDescription: seo?.og_description || undefined,
  ogImage: seoMedia(seo?.og_image),
  ogImageAlt: seo?.og_image_alt || undefined,
  ogType: seo?.og_type || undefined,
  ogUrl: seo?.og_url || undefined,
  twitterCard: seo?.twitter_card || undefined,
  twitterTitle: seo?.twitter_title || undefined,
  twitterDescription: seo?.twitter_description || undefined,
  twitterImage: seoMedia(seo?.twitter_image),
})

useHead(() => {
  if (!seo)
    return {}
  const link = seo.canonical_url ? [{ rel: 'canonical', href: seo.canonical_url }] : []
  const structured = seo.structured_data
  const script = structured
    ? [{ type: 'application/ld+json', innerHTML: typeof structured === 'string' ? structured : JSON.stringify(structured) }]
    : []
  return { link, script }
})
</script>
