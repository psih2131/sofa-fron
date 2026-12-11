<template>
  <header class="header" :class="{ 'header--hidden': hidden && !menuOpen && !searchOpen, 'header--open': menuOpen }">
    <div class="header__overlay" @click="closeMenu" />
    <div class="header__bar">
      <NuxtLink to="/" class="header__logo">
        <img v-if="isHome" src="~/assets/images/header-logo.png" alt="Виктория" width="45" height="54">
        <img v-else src="~/assets/images/header-logo-2.png" alt="Виктория" width="45" height="54">
        <span class="header__brand">
          <span class="header__name">Виктория</span>
          <span class="header__tag">мебельная фабрика</span>
        </span>
      </NuxtLink>

      <nav class="header__nav" aria-label="Основное меню">
        <ul class="header__nav-list">
          <li class="header__nav-item"><NuxtLink to="/">Главная</NuxtLink></li>
          <li class="header__nav-item"><NuxtLink to="/about">О нас</NuxtLink></li>
          <li class="header__nav-item"><NuxtLink to="/categories">Каталог</NuxtLink></li>
          <li class="header__nav-item"><NuxtLink to="/categories/sale">Распродажа</NuxtLink></li>
          <li class="header__nav-item"><NuxtLink to="/where">Где купить</NuxtLink></li>
        </ul>
      </nav>

      <div class="header__tools">
        <button type="button" class="header__contact" @click="openModal('contact')">
          Связаться
          <UiIcon name="arrow" :size="20" />
        </button>
        <div class="header__actions">
          <HeaderSearch @open="onSearchOpen" />
          <HeaderCart />
        </div>
        <button
          type="button"
          class="header__burger"
          aria-label="Меню"
          aria-controls="header-menu"
          :aria-expanded="menuOpen"
          @click="toggleMenu"
        >
          <UiIcon name="burger" :size="18" />
        </button>
      </div>
    </div>

    <div id="header-menu" class="header__menu" :aria-hidden="!menuOpen">
      <div class="container">
        <nav class="header__menu-nav" aria-label="Меню">
          <ul class="header__menu-list">
            <li class="header__menu-item"><NuxtLink to="/" exact-active-class="is-current" @click="closeMenu">Главная</NuxtLink></li>
            <li class="header__menu-item"><NuxtLink to="/about" active-class="is-current" @click="closeMenu">О нас</NuxtLink></li>
            <li class="header__menu-item"><NuxtLink to="/categories" active-class="" exact-active-class="" :class="{ 'is-current': isCatalog }" @click="closeMenu">Каталог</NuxtLink></li>
            <li class="header__menu-item"><NuxtLink to="/categories/sale" active-class="is-current" @click="closeMenu">Распродажа</NuxtLink></li>
            <li class="header__menu-item"><NuxtLink to="/where" active-class="is-current" @click="closeMenu">Где купить</NuxtLink></li>
          </ul>
        </nav>
        <button type="button" class="header__contact" @click="onMenuContact">
          Связаться
          <UiIcon name="arrow" :size="20" />
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
const route = useRoute()
const isHome = computed(() => route.path === '/')
const isCatalog = computed(() => {
  const path = route.path
  return path === '/categories' || (path.startsWith('/categories/') && path !== '/categories/sale')
})
const { openModal } = useModalStore()
const hidden = ref(false)
const menuOpen = ref(false)
const searchOpen = ref(false)
let lastScrollY = 0

function onSearchOpen(value) {
  searchOpen.value = value
  if (value) hidden.value = false
}

function closeMenu() {
  menuOpen.value = false
}

function toggleMenu() {
  menuOpen.value = !menuOpen.value
  if (menuOpen.value) hidden.value = false
}

function onMenuContact() {
  closeMenu()
  openModal('contact')
}

function onPageScroll() {
  if (menuOpen.value || searchOpen.value) return

  const currentY = window.scrollY

  if (currentY < 10) {
    hidden.value = false
    lastScrollY = currentY
    return
  }

  if (currentY > lastScrollY) {
    hidden.value = true
  } else if (currentY < lastScrollY) {
    hidden.value = false
  }

  lastScrollY = currentY
}

function onKeydown(event) {
  if (event.key === 'Escape') closeMenu()
}

function onResize() {
  if (window.innerWidth > 940) closeMenu()
}

onMounted(() => {
  lastScrollY = window.scrollY
  window.addEventListener('scroll', onPageScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onPageScroll)
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', onResize)
})
</script>
