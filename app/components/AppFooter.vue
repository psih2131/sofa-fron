<template>
  <footer class="footer">
    <div class="container footer__inner">
      <img
        v-if="logo"
        class="footer__logo"
        :src="logo.src"
        :alt="logo.alt"
        :width="logo.width"
        :height="logo.height"
      >

      <div class="footer__col">
        <p class="footer__title">Меню</p>
        <nav class="footer__links">
          <NuxtLink to="/">Главная</NuxtLink>
          <NuxtLink to="/about">О нас</NuxtLink>
          <NuxtLink to="/categories">Каталог</NuxtLink>
          <NuxtLink to="/categories/sale">Распродажа</NuxtLink>
          <NuxtLink to="/where">Где купить</NuxtLink>
        </nav>
      </div>

      <div class="footer__col footer__col--info">
        <p class="footer__title">Информация</p>
        <div class="footer__links">
          <NuxtLink
            v-for="item in docs"
            :key="item.documentId || item.slug"
            :to="`/documents/${item.slug}`"
          >
            {{ item.nav_title || item.page_title }}
          </NuxtLink>
          <p v-if="infoText" class="footer__note">{{ infoText }}</p>
        </div>
      </div>

      <div v-if="phones.length || email || website" class="footer__col footer__col--contacts">
        <p class="footer__title">Контакты</p>
        <div class="footer__contacts">
          <p v-if="phones.length">
            Тел./Факс
            <template v-for="(phone, index) in phones" :key="phone.id">
              <a :href="phone.phone_link || undefined">{{ phone.phone_value }}</a><template v-if="index < phones.length - 1">; </template><br v-if="index % 2 === 1 && index < phones.length - 1">
            </template>
          </p>
          <p v-if="email">E-mail: <a :href="`mailto:${email}`">{{ email }}</a></p>
          <p v-if="website">
            <a :href="websiteHref" target="_blank" rel="noopener noreferrer">{{ website }}</a>
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
const { docs } = await useDocs()
const siteUrl = String(useRuntimeConfig().public.siteUrl || '').replace(/\/$/, '')

const { data } = await useFetch(siteUrl ? `${siteUrl}/api/footer` : null, {
  key: 'footer',
  query: { populate: '*' },
})

const footer = computed(() => data.value?.data ?? null)

const logo = computed(() => {
  const media = footer.value?.footer_logo
  if (!media?.url)
    return null

  return {
    src: media.url.startsWith('http') ? media.url : `${siteUrl}${media.url}`,
    alt: media.alternativeText || 'Виктория',
    width: media.width || 185,
    height: media.height || 223,
  }
})

const phones = computed(() => {
  const list = footer.value?.footer_phone_item
  if (!Array.isArray(list))
    return []

  return list.filter(item => item?.phone_value || item?.phone_link)
})

const email = computed(() => footer.value?.email || '')
const website = computed(() => footer.value?.website_link || '')
const infoText = computed(() => footer.value?.info_text || '')

const websiteHref = computed(() => {
  if (!website.value)
    return ''
  return /^https?:\/\//i.test(website.value) ? website.value : `https://${website.value}`
})
</script>
