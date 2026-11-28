<template>
  <div v-if="visible" class="page-loader" role="status" aria-live="polite" aria-label="Загрузка страницы">
    <span class="page-loader__spinner" />
  </div>
</template>

<script setup>
const visible = ref(false)
let timer
let stopStart
let stopFinish

function show() {
  clearTimeout(timer)
  visible.value = true
}

function hide() {
  clearTimeout(timer)
  timer = setTimeout(() => {
    visible.value = false
  }, 300)
}

onMounted(() => {
  const nuxtApp = useNuxtApp()
  stopStart = nuxtApp.hook('page:start', show)
  stopFinish = nuxtApp.hook('page:finish', hide)
})

onBeforeUnmount(() => {
  clearTimeout(timer)
  stopStart?.()
  stopFinish?.()
})
</script>
