<template>
  <Transition name="preloader" @after-leave="unlock">
    <div v-if="visible" class="preloader" role="status" aria-live="polite" aria-label="Загрузка сайта">
      <div class="preloader__scene">
        <img class="preloader__logo" src="~/assets/images/header-logo.png" alt="" width="45" height="54">
        <p class="preloader__name">Виктория</p>
        <p class="preloader__tag">мебельная фабрика</p>
        <svg class="preloader__sofa" viewBox="0 0 180 72" fill="none" aria-hidden="true">
          <path class="preloader__stroke" d="M24 44V26h132v18" />
          <path class="preloader__stroke" d="M16 36v16h16" />
          <path class="preloader__stroke" d="M164 36v16h-16" />
          <path class="preloader__stroke" d="M24 44h132" />
          <path class="preloader__stroke" d="M40 46c12-14 24-14 36 0s24 14 36 0 24-14 36 0" />
          <path class="preloader__stroke" d="M42 44v16M138 44v16" />
        </svg>
        <span class="preloader__track"><i class="preloader__bar" /></span>
      </div>
    </div>
  </Transition>
</template>

<script setup>
const visible = ref(true)
const minTime = 1700
let timer
let finish

function unlock() {
  document.body.style.overflow = ''
}

onMounted(() => {
  const started = performance.now()
  document.body.style.overflow = 'hidden'

  finish = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const min = reduce ? 200 : minTime
    const wait = Math.max(0, min - (performance.now() - started))
    timer = window.setTimeout(() => {
      visible.value = false
    }, wait)
  }

  if (document.readyState === 'complete')
    finish()
  else
    window.addEventListener('load', finish, { once: true })
})

onBeforeUnmount(() => {
  window.clearTimeout(timer)
  if (finish)
    window.removeEventListener('load', finish)
  unlock()
})
</script>
