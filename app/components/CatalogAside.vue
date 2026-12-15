<template>
  <aside class="catalog-aside">
    <button
      type="button"
      class="catalog-aside__toggle"
      :aria-expanded="open"
      aria-controls="catalog-aside-panel"
      @click="open = !open"
    >
      <span class="catalog-aside__toggle-name">Категории</span>
      <span class="catalog-aside__toggle-name catalog-aside__toggle-name--mobile">Фильтр</span>
      <svg class="catalog-aside__chevron" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M7 4.5L12.5 10L7 15.5" stroke="currentColor" stroke-width="1.4" />
      </svg>
    </button>

    <div id="catalog-aside-panel" class="catalog-aside__panel" :class="{ 'is-open': open }" :inert="compact && !open ? true : undefined">
      <div class="catalog-aside__panel-inner">
        <div class="catalog-aside__price">
          <div class="catalog-aside__price-head">
            <p>Цена</p>
            <p class="catalog-aside__range">{{ formatPrice(0) }} — {{ formatPrice(maxPrice) }}</p>
          </div>
          <input
            :value="maxPrice"
            type="range"
            min="0"
            :max="priceMax"
            step="100"
            :style="{ '--fill': fill }"
            :aria-valuetext="`${formatPrice(0)} — ${formatPrice(maxPrice)}`"
            aria-label="Максимальная цена"
            @input="maxPrice = Number($event.target.value)"
          >
          <div class="catalog-aside__bounds">
            <span>{{ formatPrice(0) }}</span>
            <span>{{ formatPrice(priceMax) }}</span>
          </div>
        </div>

        <h2 class="catalog-aside__title">{{ title }}</h2>

        <nav class="catalog-aside__nav" aria-label="Категории каталога">
          <NuxtLink
            v-for="item in links"
            :key="item.slug"
            :to="`/categories/${item.slug}`"
            class="catalog-aside__link"
            :class="{ 'is-active': item.slug === current }"
          >
            <span>{{ item.label }}</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M7 4.5L12.5 10L7 15.5" stroke="currentColor" stroke-width="1.4" />
            </svg>
          </NuxtLink>
        </nav>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { formatPrice } from '~/utils/catalog'

const specials = [
  { slug: 'all', label: 'Все' },
  { slug: 'sale', label: 'Распродажа' },
  { slug: 'novinki', label: 'Новинки' },
]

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

const links = computed(() => {
  const list = Array.isArray(data.value?.data) ? data.value.data : []
  const categories = list
    .filter(item => item?.slug && item?.title && !specials.some(special => special.slug === item.slug))
    .sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER))
    .map(item => ({ slug: item.slug, label: capitalize(item.title) }))

  return [...specials, ...categories]
})

function capitalize(text) {
  const value = String(text || '').trim()
  if (!value)
    return ''
  return value.charAt(0).toLocaleUpperCase('ru-RU') + value.slice(1)
}

const props = defineProps({
  title: {
    type: String,
    default: 'Каталог',
  },
  current: {
    type: String,
    default: '',
  },
})

const priceMax = 200000
const maxPrice = defineModel({ type: Number, default: priceMax })
const open = ref(false)
const compact = ref(false)

const fill = computed(() => `${(maxPrice.value / priceMax) * 100}%`)

function syncCompact() {
  compact.value = window.matchMedia('(max-width: 1050px)').matches
}

watch(() => props.current, () => {
  open.value = false
})

onMounted(() => {
  syncCompact()
  window.addEventListener('resize', syncCompact)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', syncCompact)
})
</script>
