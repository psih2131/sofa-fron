<template>
  <div ref="root" class="social-widget" :class="{ 'is-open': open }">
    <button
      type="button"
      class="social-widget__shade"
      tabindex="-1"
      :aria-hidden="!open"
      aria-label="Закрыть контакты"
      @click="open = false"
    />
    <div id="social-widget-list" class="social-widget__list">
      <div class="social-widget__list-inner">
        <a
          v-for="item in items"
          :key="item.id"
          class="social-widget__item"
          :href="item.link || undefined"
          :target="isExternal(item.link) ? '_blank' : undefined"
          :rel="isExternal(item.link) ? 'noopener noreferrer' : undefined"
          :tabindex="open ? 0 : -1"
        >
          <span class="social-widget__icon" aria-hidden="true" v-html="item.svg_code_icon" />
          <span class="social-widget__copy">
            <span class="social-widget__title">{{ item.title }}</span>
            <span class="social-widget__note">{{ item.value }}</span>
          </span>
        </a>
      </div>
    </div>

    <button
      type="button"
      class="social-widget__toggle"
      :aria-expanded="open"
      aria-controls="social-widget-list"
      @click="open = !open"
    >
      <span class="social-widget__pulse" aria-hidden="true" />
      <span class="social-widget__pulse social-widget__pulse--delay" aria-hidden="true" />
      <svg class="social-widget__glyph social-widget__glyph--chat" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 16.2V9.2A2.2 2.2 0 0 1 9.2 7h5.6A2.2 2.2 0 0 1 17 9.2v4.2a2.2 2.2 0 0 1-2.2 2.2H10l-3 2.2v-1.6Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" />
      </svg>
      <svg class="social-widget__glyph social-widget__glyph--close" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 7l10 10M17 7L7 17" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
      </svg>
      <span class="sr-only">{{ open ? 'Закрыть контакты' : 'Открыть контакты' }}</span>
    </button>
  </div>
</template>

<script setup>
const open = ref(false)
const root = ref(null)

const siteUrl = String(useRuntimeConfig().public.siteUrl || '').replace(/\/$/, '')

const { data } = await useFetch(siteUrl ? `${siteUrl}/api/contacts-widget` : null, {
  key: 'contacts-widget',
  query: { populate: 'contact_item' },
})

const items = computed(() => {
  const list = data.value?.data?.contact_item
  return Array.isArray(list) ? list.filter(Boolean) : []
})

function isExternal(link) {
  return /^https?:\/\//i.test(link || '')
}

function onPointerDown(event) {
  if (!root.value?.contains(event.target))
    open.value = false
}

function onKeydown(event) {
  if (event.key === 'Escape')
    open.value = false
}

onMounted(() => {
  document.addEventListener('pointerdown', onPointerDown)
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onPointerDown)
  window.removeEventListener('keydown', onKeydown)
})
</script>
