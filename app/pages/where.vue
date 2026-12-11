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
        v-for="(place, index) in dealers"
        :key="`${place.city}-${index}`"
        class="dealer"
        v-motion
        :initial="dealerMotions[index].initial"
        :visibleOnce="dealerMotions[index].visibleOnce"
      >
        <h2>{{ place.city }}</h2>
        <p v-if="place.info" v-html="linkify(place.info)" />
      </article>
    </div>
  </div>
</template>

<script setup>
import { dealers } from '~/utils/dealers'

useHead({ title: 'Где купить — Виктория' })

const crumbsMotion = useReveal()
const titleMotion = useReveal(80)
const dealerMotions = dealers.map((_, index) => useReveal(index < 6 ? 120 + index * 70 : 40))

function linkify(text) {
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  return escaped.replace(
    /https?:\/\/[^\s<]+|www\.[^\s<]+|vk\.com\/[^\s<]+|[a-zа-яё0-9.-]+\.рф/gi,
    (match) => {
      const clean = match.replace(/\s+/g, '')
      const href = clean.startsWith('http') ? clean : `https://${clean}`
      return `<a href="${href}" target="_blank" rel="noopener noreferrer">${match}</a>`
    },
  )
}
</script>
