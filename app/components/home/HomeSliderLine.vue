<template>
  <button
    v-show="!locked"
    ref="bar"
    type="button"
    class="line-pager"
    aria-label="Листать"
    @click="seek"
  >
    <i :style="{ transform: `translateX(${shift}px)` }" />
  </button>
</template>

<script setup>
const props = defineProps({
  slider: { type: Object, default: null },
})

const bar = ref(null)
const locked = ref(true)
const shift = ref(0)
const dash = 48

function sync(swiper) {
  if (!swiper || swiper.destroyed) return
  const count = swiper.snapGrid?.length || 1
  locked.value = !!swiper.isLocked || count <= 1
  const width = bar.value?.clientWidth || 200
  const progress = Math.min(1, Math.max(0, swiper.progress || 0))
  shift.value = progress * Math.max(0, width - dash)
}

function bind(el) {
  if (!el?.swiper) return
  const swiper = el.swiper
  swiper.on('progress', sync)
  swiper.on('lock', sync)
  swiper.on('unlock', sync)
  swiper.on('resize', sync)
  swiper.on('update', sync)
  sync(swiper)
}

watch(() => props.slider, (el) => {
  if (!el) return
  if (el.swiper) bind(el)
  else el.addEventListener('init', () => bind(el), { once: true })
}, { immediate: true })

function seek(event) {
  const swiper = props.slider?.swiper
  const track = bar.value
  if (!swiper || swiper.isLocked || !track) return
  const rect = track.getBoundingClientRect()
  const progress = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
  const snaps = swiper.snapGrid || []
  if (!snaps.length) {
    swiper.setProgress(progress, 500)
    return
  }
  const target = progress * snaps[snaps.length - 1]
  let index = 0
  let best = Infinity
  snaps.forEach((snap, i) => {
    const distance = Math.abs(snap - target)
    if (distance < best) {
      best = distance
      index = i
    }
  })
  swiper.slideTo(index, 500)
}
</script>
