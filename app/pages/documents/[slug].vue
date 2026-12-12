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
</script>
