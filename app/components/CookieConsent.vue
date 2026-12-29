<template>
  <Transition name="cookie">
    <aside v-if="visible" class="cookie" role="region" aria-label="Согласие на cookie">
      <div class="cookie__inner">
        <div class="cookie__copy">
          <p v-if="title" class="cookie__eyebrow">{{ title }}</p>
          <div v-if="text" class="cookie__text" v-html="text" />
        </div>
        <div class="cookie__actions">
          
          <button type="button" class="cookie__btn cookie__btn--decline" @click="dismiss">Отклонить</button>
          <button type="button" class="cookie__btn cookie__btn--accept" @click="dismiss">Принять</button>
        </div>
      </div>
    </aside>
  </Transition>
</template>

<script setup>
import { marked } from 'marked'

const siteUrl = String(useRuntimeConfig().public.siteUrl || '').replace(/\/$/, '')
const { data } = await useFetch(siteUrl ? `${siteUrl}/api/cookie-widget` : null, {
  key: 'cookie-widget',
})

const widget = data.value?.data || null
const title = widget?.title || ''
const text = widget?.text
  ? marked.parse(widget.text, { async: false, gfm: true, breaks: true })
  : ''

const visible = ref(false)
const storageKey = 'cookie-consent'

function dismiss() {
  sessionStorage.setItem(storageKey, '1')
  visible.value = false
}

onMounted(() => {
  if ((title || text) && sessionStorage.getItem(storageKey) !== '1')
    visible.value = true
})
</script>
