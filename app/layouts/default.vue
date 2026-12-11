<template>
  <div class="app-wrapper" :class="{ 'app-wrapper--ink': inkBar }">
    <AppHeader />
    <main>
      <slot />
    </main>
    <AppFooter />
    <Modals />
    <Preloader />
    <PageLoader />
    <SocialWidget />
    <CookieConsent />
  </div>
</template>

<script setup>
const route = useRoute()
const inkBar = computed(() => route.path !== '/')
</script>
