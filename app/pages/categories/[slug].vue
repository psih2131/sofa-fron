<template>
  <div class="catalog-page">
    <div class="container">
      <nav
        class="crumbs"
        aria-label="Хлебные крошки"
        v-motion
        :initial="crumbsMotion.initial"
        :visibleOnce="crumbsMotion.visibleOnce"
      >
        <NuxtLink to="/">Главная /</NuxtLink>
        <NuxtLink to="/categories">Категории /</NuxtLink>
        <span>Каталог</span>
      </nav>
    </div>

    <div
      class="catalog-page__banner"
      v-motion
      :initial="bannerMotion.initial"
      :visibleOnce="bannerMotion.visibleOnce"
    >
      <img :src="headerImage" alt="">
      <div class="catalog-page__banner-title">
        <div class="container">
          <h1>{{ category.headline || category.title }}</h1>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="catalog-page__layout">
        <CatalogAside
          v-model="maxPrice"
          :current="category.slug"
          v-motion
          :initial="asideMotion.initial"
          :visibleOnce="asideMotion.visibleOnce"
        />

        <div class="catalog-page__main">
          <div
            class="catalog-page__sort"
            v-motion
            :initial="sortMotion.initial"
            :visibleOnce="sortMotion.visibleOnce"
          >
            <span>Сортировать:</span>
            <div ref="sortRoot" class="catalog-sort" :class="{ 'is-open': sortOpen }">
              <button
                type="button"
                class="catalog-sort__toggle"
                :aria-expanded="sortOpen"
                aria-haspopup="listbox"
                @click="sortOpen = !sortOpen"
              >
                <span>Цена (по {{ sortAsc ? 'возрастанию' : 'убыванию' }})</span>
                <svg class="catalog-sort__chevron" width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M7 4.5L12.5 10L7 15.5" stroke="currentColor" stroke-width="1.4" />
                </svg>
              </button>
              <ul class="catalog-sort__menu" role="listbox" aria-label="Сортировка">
                <li>
                  <button
                    type="button"
                    class="catalog-sort__option"
                    :class="{ 'is-current': sortAsc }"
                    role="option"
                    :aria-selected="sortAsc"
                    @click="chooseSort(true)"
                  >
                    Цена (по возрастанию)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    class="catalog-sort__option"
                    :class="{ 'is-current': !sortAsc }"
                    role="option"
                    :aria-selected="!sortAsc"
                    @click="chooseSort(false)"
                  >
                    Цена (по убыванию)
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div v-if="pageItems.length" class="catalog-page__grid">
            <ProductCard
              v-for="(item, index) in pageItems"
              :key="item.id"
              :product="item"
              :initially-added="item.id === 1 && page === 1"
              v-motion
              :initial="cardMotions[index].initial"
              :visibleOnce="cardMotions[index].visibleOnce"
            />
          </div>
          <div
            v-else
            class="catalog-page__empty"
            v-motion
            :initial="emptyMotion.initial"
            :visibleOnce="emptyMotion.visibleOnce"
          >
            <p class="catalog-page__empty-range">0 — {{ formatPrice(maxPrice) }}</p>
            <h2>В этом диапазоне цен ничего нет</h2>
            <p class="catalog-page__empty-note">Сдвиньте ползунок вправо или верните весь диапазон, чтобы увидеть товары раздела.</p>
            <button type="button" @click="maxPrice = 20000">Сбросить цену</button>
          </div>

          <nav
            v-if="pageCount > 1"
            class="pager"
            aria-label="Страницы каталога"
            v-motion
            :initial="pagerMotion.initial"
            :visibleOnce="pagerMotion.visibleOnce"
          >
            <button
              type="button"
              class="pager__prev"
              aria-label="Предыдущая страница"
              :disabled="page === 1"
              @click="page -= 1"
            >
              <svg width="31" height="15" viewBox="0 0 31 15" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M0 7.36426L0 8.36426H29.6985V7.36426V6.36426L0 6.36426L0 7.36426ZM30.4056 8.07136C30.7961 7.68084 30.7961 7.04768 30.4056 6.65715L24.0416 0.29319C23.6511 -0.0973344 23.0179 -0.0973344 22.6274 0.29319C22.2369 0.683714 22.2369 1.31688 22.6274 1.7074L28.2843 7.36426L22.6274 13.0211C22.2369 13.4116 22.2369 14.0448 22.6274 14.4353C23.0179 14.8259 23.6511 14.8259 24.0416 14.4353L30.4056 8.07136Z" fill="black"/>
              </svg>
            </button>
            <template v-for="n in pageCount" :key="n">
              <span v-if="n > 1" class="pager__slash">/</span>
              <button
                type="button"
                class="pager__page"
                :class="{ 'is-current': n === page }"
                @click="page = n"
              >
                {{ String(n).padStart(2, '0') }}
              </button>
            </template>
            <button
              type="button"
              class="pager__next"
              aria-label="Следующая страница"
              :disabled="page === pageCount"
              @click="page += 1"
            >
              <svg width="31" height="15" viewBox="0 0 31 15" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M0 7.36426L0 8.36426H29.6985V7.36426V6.36426L0 6.36426L0 7.36426ZM30.4056 8.07136C30.7961 7.68084 30.7961 7.04768 30.4056 6.65715L24.0416 0.29319C23.6511 -0.0973344 23.0179 -0.0973344 22.6274 0.29319C22.2369 0.683714 22.2369 1.31688 22.6274 1.7074L28.2843 7.36426L22.6274 13.0211C22.2369 13.4116 22.2369 14.0448 22.6274 14.4353C23.0179 14.8259 23.6511 14.8259 24.0416 14.4353L30.4056 8.07136Z" fill="black"/>
              </svg>
            </button>
          </nav>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { findCategory, formatPrice, products } from '~/utils/catalog'
import headerImage from '~/assets/images/cat-header.jpg'

const crumbsMotion = useReveal()
const bannerMotion = useReveal(80)
const asideMotion = useReveal(140)
const sortMotion = useReveal(180)
const emptyMotion = useReveal(200)
const pagerMotion = useReveal(120)

const route = useRoute()
const maxPrice = ref(20000)
const sortAsc = ref(true)
const sortOpen = ref(false)
const sortRoot = ref(null)
const page = ref(1)
const perPage = 6
const cardMotions = Array.from({ length: perPage }, (_, index) => useReveal(80 + (index % 2) * 100))

const category = computed(() => {
  return findCategory(route.params.slug) || {
    slug: route.params.slug,
    title: 'Каталог',
    headline: 'Каталог',
    image: products[0].image,
  }
})

const visibleProducts = computed(() => {
  const list = products.filter(item => item.price <= maxPrice.value)
  return [...list].sort((a, b) => sortAsc.value ? a.price - b.price : b.price - a.price)
})

const pageCount = computed(() => Math.max(1, Math.ceil(visibleProducts.value.length / perPage)))

const pageItems = computed(() => {
  const start = (page.value - 1) * perPage
  return visibleProducts.value.slice(start, start + perPage)
})

function chooseSort(asc) {
  sortAsc.value = asc
  sortOpen.value = false
}

function closeSort(event) {
  if (!sortRoot.value?.contains(event.target)) sortOpen.value = false
}

function onSortKey(event) {
  if (event.key === 'Escape') sortOpen.value = false
}

watch([maxPrice, sortAsc, () => route.params.slug], () => {
  page.value = 1
  sortOpen.value = false
})

watch(pageCount, (count) => {
  if (page.value > count) page.value = count
})

useHead({ title: computed(() => `${category.value.title} — Виктория`) })

onMounted(() => {
  document.addEventListener('pointerdown', closeSort)
  document.addEventListener('keydown', onSortKey)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', closeSort)
  document.removeEventListener('keydown', onSortKey)
})
</script>
