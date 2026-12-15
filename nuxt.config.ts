// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
      ],
    },
  },
  modules: ['nuxt-swiper', '@pinia/nuxt', '@vueuse/motion/nuxt', '@nuxtjs/sitemap'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/scss/main.scss'],
  runtimeConfig: {
    public: {
      siteUrl: '',
    },
  },

  sitemap: {
    sitemaps: {
      pages: {
        sources: [
          '/api/__sitemap__/urls',
        ],
      },
      'products': {
        sources: [
          '/api/__sitemap__/products',
        ],
      },
      'categories': {
        sources: [
          '/api/__sitemap__/categories',
        ],
      },
    },
  },

})
