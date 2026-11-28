<template>
  <div class="dealers">
    <div class="container">
      <article v-for="(place, index) in dealers" :key="`${place.city}-${index}`" class="dealer">
        <h2>{{ place.city }}</h2>
        <p v-if="place.info" v-html="linkify(place.info)" />
      </article>
    </div>
  </div>
</template>

<script setup>
import { dealers } from '~/utils/dealers'

useHead({ title: 'Где купить — Виктория' })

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
