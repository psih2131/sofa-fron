<template>
  <div class="categories-page">
    <div class="container">
      <nav
        class="crumbs"
        aria-label="Хлебные крошки"
        v-motion
        :initial="crumbsMotion.initial"
        :visibleOnce="crumbsMotion.visibleOnce"
      >
        <NuxtLink to="/">Главная /</NuxtLink>
        <span>Категории</span>
      </nav>
      <div class="categories-page__head">
        <h1
          class="categories-page__title"
          v-motion
          :initial="titleMotion.initial"
          :visibleOnce="titleMotion.visibleOnce"
        >КАТЕГОРИИ</h1>
        <NuxtLink
          to="/categories/all"
          class="btn btn--olive categories-page__all"
          v-motion
          :initial="allMotion.initial"
          :visibleOnce="allMotion.visibleOnce"
        >
          Смотреть весь товар
          <UiIcon name="arrow" :size="18" />
        </NuxtLink>
      </div>

      <div class="categories-board">
        <template v-for="group in groups" :key="group.key">
          <div v-if="group.living.length" class="categories-row categories-row--living">
            <NuxtLink
              v-for="item in group.living"
              :key="item.id"
              :to="`/categories/${item.slug}`"
              class="cat-tile"
              v-motion
              :initial="item.motion.initial"
              :visibleOnce="item.motion.visibleOnce"
            >
              <img v-if="item.image" :src="item.image" :alt="item.title">
              <span class="cat-tile__label">
                <span>{{ item.title }}</span>
              </span>
              <div class="cat-go-wrap"><span class="cat-go" aria-hidden="true">
                <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M0.724609 23.3345L1.4493 24.0235L22.6859 1.68911L21.9613 1.00004L21.2366 0.310966L-8.32677e-05 22.6454L0.724609 23.3345ZM22.9609 0.974851C22.947 0.422741 22.4882 -0.013555 21.9361 0.000355323L12.9389 0.227043C12.3868 0.240953 11.9505 0.699803 11.9644 1.25191C11.9783 1.80402 12.4372 2.24032 12.9893 2.22641L20.9868 2.02491L21.1883 10.0224C21.2022 10.5745 21.661 11.0108 22.2131 10.9969C22.7652 10.983 23.2015 10.5241 23.1876 9.972L22.9609 0.974851Z" fill="#35271E" />
                </svg>
              </span></div>
            </NuxtLink>
          </div>

          <NuxtLink
            v-if="group.banner"
            :to="`/categories/${group.banner.slug}`"
            class="cat-banner"
            v-motion
            :initial="group.banner.motion.initial"
            :visibleOnce="group.banner.motion.visibleOnce"
          >
            <div class="cat-banner__head">
              <span>{{ group.banner.title }}</span>
              <div class="cat-go-wrap"><span class="cat-go" aria-hidden="true">
                <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M0.724609 23.3345L1.4493 24.0235L22.6859 1.68911L21.9613 1.00004L21.2366 0.310966L-8.32677e-05 22.6454L0.724609 23.3345ZM22.9609 0.974851C22.947 0.422741 22.4882 -0.013555 21.9361 0.000355323L12.9389 0.227043C12.3868 0.240953 11.9505 0.699803 11.9644 1.25191C11.9783 1.80402 12.4372 2.24032 12.9893 2.22641L20.9868 2.02491L21.1883 10.0224C21.2022 10.5745 21.661 11.0108 22.2131 10.9969C22.7652 10.983 23.2015 10.5241 23.1876 9.972L22.9609 0.974851Z" fill="#35271E" />
                </svg>
              </span></div>
            </div>
            <div class="cat-banner__photo">
              <img v-if="group.banner.longImage" :src="group.banner.longImage" :alt="group.banner.title">
            </div>
          </NuxtLink>

          <div v-if="group.hall.length" class="categories-row categories-row--hall">
            <NuxtLink
              v-for="(item, index) in group.hall"
              :key="item.id"
              :to="`/categories/${item.slug}`"
              class="cat-tile"
              :class="{ 'cat-tile--top': index === 0 }"
              v-motion
              :initial="item.motion.initial"
              :visibleOnce="item.motion.visibleOnce"
            >
              <img v-if="item.image" :src="item.image" :alt="item.title">
              <span class="cat-tile__label">
                <span>{{ item.title }}</span>
              </span>
              <div class="cat-go-wrap"><span class="cat-go" aria-hidden="true">
                <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M0.724609 23.3345L1.4493 24.0235L22.6859 1.68911L21.9613 1.00004L21.2366 0.310966L-8.32677e-05 22.6454L0.724609 23.3345ZM22.9609 0.974851C22.947 0.422741 22.4882 -0.013555 21.9361 0.000355323L12.9389 0.227043C12.3868 0.240953 11.9505 0.699803 11.9644 1.25191C11.9783 1.80402 12.4372 2.24032 12.9893 2.22641L20.9868 2.02491L21.1883 10.0224C21.2022 10.5745 21.661 11.0108 22.2131 10.9969C22.7652 10.983 23.2015 10.5241 23.1876 9.972L22.9609 0.974851Z" fill="#35271E" />
                </svg>
              </span></div>
            </NuxtLink>
          </div>

          <NuxtLink
            v-if="group.bannerOlive"
            :to="`/categories/${group.bannerOlive.slug}`"
            class="cat-banner cat-banner--olive"
            v-motion
            :initial="group.bannerOlive.motion.initial"
            :visibleOnce="group.bannerOlive.motion.visibleOnce"
          >
            <div class="cat-banner__head">
              <span>{{ group.bannerOlive.title }}</span>
              <div class="cat-go-wrap"><span class="cat-go" aria-hidden="true">
                <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M0.724609 23.3345L1.4493 24.0235L22.6859 1.68911L21.9613 1.00004L21.2366 0.310966L-8.32677e-05 22.6454L0.724609 23.3345ZM22.9609 0.974851C22.947 0.422741 22.4882 -0.013555 21.9361 0.000355323L12.9389 0.227043C12.3868 0.240953 11.9505 0.699803 11.9644 1.25191C11.9783 1.80402 12.4372 2.24032 12.9893 2.22641L20.9868 2.02491L21.1883 10.0224C21.2022 10.5745 21.661 11.0108 22.2131 10.9969C22.7652 10.983 23.2015 10.5241 23.1876 9.972L22.9609 0.974851Z" fill="#35271E" />
                </svg>
              </span></div>
            </div>
            <div class="cat-banner__photo">
              <img v-if="group.bannerOlive.longImage" :src="group.bannerOlive.longImage" :alt="group.bannerOlive.title">
            </div>
          </NuxtLink>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
const siteUrl = String(useRuntimeConfig().public.siteUrl || '').replace(/\/$/, '')

const { data } = await useFetch(siteUrl ? `${siteUrl}/api/products-categories` : null, {
  key: 'products-categories',
  query: {
    sort: 'order:asc',
    'pagination[pageSize]': 100,
    'populate[0]': 'image',
    'populate[1]': 'long_image',
  },
})

function mediaUrl(media) {
  const url = media?.url
  if (!url)
    return ''
  return url.startsWith('http') ? url : `${siteUrl}${url}`
}

const list = Array.isArray(data.value?.data) ? data.value.data : []
const categories = list
  .filter(item => item?.slug && item?.title)
  .sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER))
  .map((item, index) => ({
    id: item.documentId || item.id,
    slug: item.slug,
    title: item.title,
    image: mediaUrl(item.image),
    longImage: mediaUrl(item.long_image) || mediaUrl(item.image),
    motion: useReveal(80 + (index % 6) * 100),
  }))

const groups = []
for (let offset = 0; offset < categories.length; offset += 6) {
  const chunk = categories.slice(offset, offset + 6)
  groups.push({
    key: chunk[0].id,
    living: chunk.slice(0, 2),
    banner: chunk[2] || null,
    hall: chunk.slice(3, 5),
    bannerOlive: chunk[5] || null,
  })
}

const crumbsMotion = useReveal()
const titleMotion = useReveal(80)
const allMotion = useReveal(160)

useSeoMeta({
  title: 'Категории мебели — мебельная фабрика Виктория',
  description: 'Категории корпусной мебели фабрики Виктория: гостиная, спальня, прихожая и другие комнаты.',
  keywords: 'категории мебели, мебель для дома, фабрика Виктория',
  robots: 'index, follow',
  ogTitle: 'Категории мебели — мебельная фабрика Виктория',
  ogDescription: 'Категории корпусной мебели фабрики Виктория: гостиная, спальня, прихожая и другие комнаты.',
  ogImage: 'https://www.vic-mebel.ru/share/categories.jpg',
  ogImageAlt: 'Категории мебели Виктория',
  ogType: 'website',
  ogUrl: 'https://www.vic-mebel.ru/categories',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Категории мебели — мебельная фабрика Виктория',
  twitterDescription: 'Категории корпусной мебели фабрики Виктория: гостиная, спальня, прихожая и другие комнаты.',
  twitterImage: 'https://www.vic-mebel.ru/share/categories.jpg',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://www.vic-mebel.ru/categories' }],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Категории',
      url: 'https://www.vic-mebel.ru/categories',
    }),
  }],
})
</script>
