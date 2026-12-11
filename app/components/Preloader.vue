<template>
  <Transition name="preloader" @after-leave="unlock">
    <div v-if="visible" class="preloader" :class="{ 'is-closing': closing, 'is-reveal': revealing }" role="status" aria-live="polite" aria-label="Загрузка сайта">
      <div class="preloader__scene">
        <img ref="logoRef" class="preloader__logo" src="~/assets/images/header-logo.png" alt="" width="45" height="54">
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
const closing = ref(false)
const revealing = ref(false)
const logoRef = ref(null)
const minTime = 1700
const timeouts = []
let finish
let alive = true

function wait(ms) {
  return new Promise((resolve) => {
    const id = window.setTimeout(resolve, ms)
    timeouts.push(id)
  })
}

function nextFrame() {
  return new Promise((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(resolve))
  })
}

function clearPreloadClasses() {
  document.documentElement.classList.remove('is-preloading', 'is-logo-swap')
}

function unlock() {
  document.body.style.overflow = ''
  clearPreloadClasses()
}

async function flyLogo() {
  const logo = logoRef.value
  const target = document.querySelector('.header__logo img')
  if (!logo || !target) {
    visible.value = false
    return
  }

  const from = logo.getBoundingClientRect()
  const to = target.getBoundingClientRect()
  const preloader = logo.closest('.preloader')
  const fly = logo.cloneNode(true)
  logo.style.visibility = 'hidden'
  fly.style.position = 'fixed'
  fly.style.left = `${from.left}px`
  fly.style.top = `${from.top}px`
  fly.style.width = `${from.width}px`
  fly.style.height = `${from.height}px`
  fly.style.margin = '0'
  fly.style.zIndex = '5'
  fly.style.visibility = 'visible'
  fly.style.transformOrigin = 'top left'
  preloader.appendChild(fly)
  document.documentElement.classList.add('is-preloading')
  closing.value = true

  fly.style.transition = 'transform 0.9s cubic-bezier(0.76, 0, 0.24, 1)'
  await nextFrame()
  if (!alive) return

  const dx = to.left - from.left
  const dy = to.top - from.top
  const sx = from.width ? to.width / from.width : 1
  const sy = from.height ? to.height / from.height : 1
  fly.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`

  await wait(900)
  if (!alive) return

  revealing.value = true
  await wait(460)
  if (!alive) return

  document.documentElement.classList.add('is-logo-swap')
  fly.style.transition = 'opacity 0.4s ease'
  fly.style.opacity = '0'

  await wait(420)
  if (!alive) return
  visible.value = false
}

onMounted(() => {
  const started = performance.now()
  document.body.style.overflow = 'hidden'

  finish = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const min = reduce ? 200 : minTime
    const delay = Math.max(0, min - (performance.now() - started))
    const id = window.setTimeout(async () => {
      if (!alive) return
      if (reduce) {
        visible.value = false
        return
      }
      await flyLogo()
    }, delay)
    timeouts.push(id)
  }

  if (document.readyState === 'complete')
    finish()
  else
    window.addEventListener('load', finish, { once: true })
})

onBeforeUnmount(() => {
  alive = false
  timeouts.forEach(id => window.clearTimeout(id))
  if (finish)
    window.removeEventListener('load', finish)
  unlock()
})
</script>
