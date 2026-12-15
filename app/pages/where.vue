<template>
  <div class="dealers">
    <div class="container">
      <nav
        class="crumbs"
        aria-label="Хлебные крошки"
        v-motion
        :initial="crumbsMotion.initial"
        :visibleOnce="crumbsMotion.visibleOnce"
      >
        <NuxtLink to="/">Главная /</NuxtLink>
        <span>Где купить</span>
      </nav>
      <h1
        class="dealers__title"
        v-motion
        :initial="titleMotion.initial"
        :visibleOnce="titleMotion.visibleOnce"
      >ГДЕ КУПИТЬ</h1>
      <article
        v-for="(place, index) in offices"
        :key="place.id"
        class="dealer"
        v-motion
        :initial="dealerMotions[index].initial"
        :visibleOnce="dealerMotions[index].visibleOnce"
      >
        <h2>{{ place.title }}</h2>
        <div v-if="place.text" class="dealer__text" v-html="place.text" />
      </article>
    </div>
  </div>
</template>

<script setup>
import { marked } from 'marked'

const siteUrl = String(useRuntimeConfig().public.siteUrl || '').replace(/\/$/, '')
const { data } = await useFetch(siteUrl ? `${siteUrl}/api/where-buy` : null, {
  key: 'where-buy',
  query: {
    'populate[offices_list]': true,
    'populate[Seo][populate]': '*',
  },
})

const list = data.value?.data?.offices_list
const offices = (Array.isArray(list) ? list : [])
  .filter(item => item?.title || item?.text)
  .map(item => ({
    id: item.id,
    title: item.title || '',
    text: item.text ? marked.parse(item.text, { async: false, gfm: true, breaks: true }) : '',
  }))

const crumbsMotion = useReveal()
const titleMotion = useReveal(80)
const dealerMotions = offices.map((_, index) => useReveal(index < 6 ? 120 + index * 70 : 40))

const seo = data.value?.data?.Seo || null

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
