<template>
  <div class="story">
    <div class="container">
      <nav class="crumbs" aria-label="Хлебные крошки">
        <NuxtLink to="/">Главная /</NuxtLink>
        <span class="is-muted">О нас</span>
      </nav>

      <h1 v-if="title">{{ title }}</h1>

      <div v-if="text" class="story__flow" v-html="text" />

      <img v-if="photo" class="story__photo" :src="photo" :alt="title">

      <div v-if="directionTitle || directionText" class="story__direction">
        <p v-if="directionTitle">{{ directionTitle }}</p>
        <p v-if="directionText">{{ directionText }}</p>
      </div>

      <div v-if="numbers.length" class="story__stats">
        <div v-for="item in numbers" :key="item.id">
          <p v-if="item.value" class="story__value">{{ item.value }}</p>
          <p v-if="item.text">{{ item.text }}</p>
        </div>
      </div>

      <p v-if="quote" class="story__quote">{{ quote }}</p>
    </div>
  </div>
</template>

<script setup>
import { Marked } from 'marked'

const siteUrl = String(useRuntimeConfig().public.siteUrl || '').replace(/\/$/, '')

const { data } = await useFetch(siteUrl ? `${siteUrl}/api/about` : null, {
  key: 'about',
  query: {
    'populate[down_image]': true,
    'populate[numbers]': true,
    'populate[Seo][populate]': '*',
  },
})

const about = data.value?.data || {}

function mediaUrl(url) {
  if (!url)
    return ''
  if (url.startsWith('http'))
    return url
  return `${siteUrl}${url.startsWith('/') ? url : `/${url}`}`
}

function escapeAttr(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

const parser = new Marked({ async: false, gfm: true, breaks: true })
parser.use({
  renderer: {
    image({ href, title, text }) {
      const src = mediaUrl(href)
      if (!src)
        return ''
      const titleAttr = title ? ` title="${escapeAttr(title)}"` : ''
      return `<img class="story__float" src="${escapeAttr(src)}" alt="${escapeAttr(text)}"${titleAttr}>`
    },
  },
})

const title = about.title || ''
const text = about.text ? parser.parse(about.text) : ''
const photo = mediaUrl(about.down_image?.url)
const directionTitle = about.down_title || ''
const directionText = about.down_subtitle || ''
const quote = about.cursive_text || ''
const numbers = (Array.isArray(about.numbers) ? about.numbers : [])
  .filter(item => item?.value || item?.text)
  .map(item => ({
    id: item.id,
    value: item.value || '',
    text: item.text || '',
  }))

const seo = about.Seo || null

useSeoMeta({
  title: seo?.seo_title || undefined,
  description: seo?.seo_description || undefined,
  keywords: seo?.seo_keywords || undefined,
  robots: seo?.robots || undefined,
  ogTitle: seo?.og_title || undefined,
  ogDescription: seo?.og_description || undefined,
  ogImage: mediaUrl(seo?.og_image?.url) || undefined,
  ogImageAlt: seo?.og_image_alt || undefined,
  ogType: seo?.og_type || undefined,
  ogUrl: seo?.og_url || undefined,
  twitterCard: seo?.twitter_card || undefined,
  twitterTitle: seo?.twitter_title || undefined,
  twitterDescription: seo?.twitter_description || undefined,
  twitterImage: mediaUrl(seo?.twitter_image?.url) || undefined,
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
