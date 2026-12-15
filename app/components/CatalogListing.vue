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
        <span>{{ title }}</span>
      </nav>
    </div>

    <div
      class="catalog-page__banner"
      v-motion
      :initial="bannerMotion.initial"
      :visibleOnce="bannerMotion.visibleOnce"
    >
      <img v-if="image" :src="image" alt="">
      <div class="catalog-page__banner-title">
        <div class="container">
          <h1>{{ title }}</h1>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="catalog-page__layout">
        <CatalogAside
          v-model="maxPrice"
          :current="current"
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
                <span>{{ sortLabel }}</span>
                <svg class="catalog-sort__chevron" width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M7 4.5L12.5 10L7 15.5" stroke="currentColor" stroke-width="1.4" />
                </svg>
              </button>
              <ul class="catalog-sort__menu" role="listbox" aria-label="Сортировка">
                <li>
                  <button
                    type="button"
                    class="catalog-sort__option"
                    :class="{ 'is-current': sortMode === 'date' }"
                    role="option"
                    :aria-selected="sortMode === 'date'"
                    @click="chooseSort('date')"
                  >
                    По дате добавления
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    class="catalog-sort__option"
                    :class="{ 'is-current': sortMode === 'asc' }"
                    role="option"
                    :aria-selected="sortMode === 'asc'"
                    @click="chooseSort('asc')"
                  >
                    Цена (по возрастанию)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    class="catalog-sort__option"
                    :class="{ 'is-current': sortMode === 'desc' }"
                    role="option"
                    :aria-selected="sortMode === 'desc'"
                    @click="chooseSort('desc')"
                  >
                    Цена (по убыванию)
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div v-if="items.length" class="catalog-page__grid">
            <ProductCard
              v-for="(item, index) in items"
              :key="item.id"
              :product="item"
              v-motion
              :initial="cardMotions[index].initial"
              :visibleOnce="cardMotions[index].visibleOnce"
            />
          </div>
          <div
            v-else-if="!pending"
            class="catalog-page__empty"
            v-motion
            :initial="emptyMotion.initial"
            :visibleOnce="emptyMotion.visibleOnce"
          >
            <template v-if="priceLimit < 200000">
              <p class="catalog-page__empty-range">0 — {{ formatPrice(priceLimit) }}</p>
              <h2>В этом диапазоне цен ничего нет</h2>
              <p class="catalog-page__empty-note">Сдвиньте ползунок вправо или верните весь диапазон, чтобы увидеть товары раздела.</p>
              <button type="button" @click="maxPrice = 200000">Сбросить цену</button>
            </template>
            <h2 v-else>В этом разделе пока нет товаров</h2>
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
import { formatPrice } from '~/utils/catalog'

const props = defineProps({
  current: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    default: '',
  },
  image: {
    type: String,
    default: '',
  },
  filters: {
    type: Object,
    default: () => ({}),
  },
})

const crumbsMotion = useReveal()
const bannerMotion = useReveal(80)
const asideMotion = useReveal(140)
const sortMotion = useReveal(180)
const emptyMotion = useReveal(200)
const pagerMotion = useReveal(120)

const siteUrl = String(useRuntimeConfig().public.siteUrl || '').replace(/\/$/, '')
const maxPrice = ref(200000)
const priceLimit = ref(200000)
const sortMode = ref('date')
const sortOpen = ref(false)
const sortLabel = computed(() => {
  if (sortMode.value === 'asc')
    return 'Цена (по возрастанию)'
  if (sortMode.value === 'desc')
    return 'Цена (по убыванию)'
  return 'По дате добавления'
})
const sortRoot = ref(null)
const page = ref(1)
const perPage = 6
const cardMotions = Array.from({ length: perPage }, (_, index) => useReveal(80 + (index % 2) * 100))

const monthAgo = new Date()
monthAgo.setMonth(monthAgo.getMonth() - 1)

let priceTimer
watch(maxPrice, (value) => {
  clearTimeout(priceTimer)
  priceTimer = setTimeout(() => {
    priceLimit.value = value
  }, 300)
})

watch([sortMode, priceLimit, () => props.current], () => {
  page.value = 1
  sortOpen.value = false
}, { flush: 'sync' })

const query = computed(() => ({
  sort: sortMode.value === 'asc'
    ? 'current_price_rub:asc'
    : sortMode.value === 'desc'
      ? 'current_price_rub:desc'
      : 'createdAt:desc',
  'pagination[page]': page.value,
  'pagination[pageSize]': perPage,
  'filters[current_price_rub][$lte]': priceLimit.value,
  'populate[0]': 'small_image_for_cart',
  ...props.filters,
}))

const { data, pending } = await useFetch(siteUrl ? `${siteUrl}/api/products` : null, {
  key: () => `catalog-products-${props.current}`,
  query,
})

function mediaUrl(media) {
  const url = media?.url
  if (!url)
    return ''
  return url.startsWith('http') ? url : `${siteUrl}${url}`
}

const items = computed(() => {
  const list = data.value?.data
  if (!Array.isArray(list))
    return []
  return list.map(item => ({
    id: item.documentId || item.id,
    slug: item.slug,
    name: item.title,
    price: item.current_price_rub,
    oldPrice: item.old_price_rub || null,
    isNew: Boolean(item.publishedAt) && new Date(item.publishedAt) >= monthAgo,
    image: mediaUrl(item.small_image_for_cart),
    inStock: item.in_stock !== false,
  }))
})

const pageCount = computed(() => data.value?.meta?.pagination?.pageCount || 0)

function chooseSort(mode) {
  sortMode.value = mode
  sortOpen.value = false
}

function closeSort(event) {
  if (!sortRoot.value?.contains(event.target))
    sortOpen.value = false
}

function onSortKey(event) {
  if (event.key === 'Escape')
    sortOpen.value = false
}

onMounted(() => {
  document.addEventListener('pointerdown', closeSort)
  document.addEventListener('keydown', onSortKey)
})

onBeforeUnmount(() => {
  clearTimeout(priceTimer)
  document.removeEventListener('pointerdown', closeSort)
  document.removeEventListener('keydown', onSortKey)
})
</script>
