<template>
  <div class="header-search" :class="{ 'is-open': open }">
    <div class="header-search__overlay" @click="close" />
    <form class="header-search__slot" @submit.prevent="submit">
      <input
        ref="field"
        v-model="query"
        type="search"
        placeholder="Поиск"
        aria-label="Поиск"
        :aria-expanded="open && Boolean(term)"
        aria-controls="header-search-results"
        autocomplete="off"
        @keydown.esc="close"
      >
      <button type="submit" class="header-search__go" aria-label="Начать поиск">
        <UiIcon name="search" :size="16" />
      </button>
      <div v-if="open && term" id="header-search-results" class="header-search__results">
        <p v-if="pending && !products.length" class="header-search__status">Ищем…</p>
        <p v-else-if="!products.length" class="header-search__status">Ничего не найдено</p>
        <ul v-else>
          <li v-for="product in products" :key="product.slug">
            <NuxtLink :to="`/product/${product.slug}`" class="header-search__item" @click="close">
              <img v-if="product.image" class="header-search__photo" :src="product.image" alt="">
              <span v-else class="header-search__photo" />
              <span class="header-search__body">
                <span class="header-search__name">{{ product.title }}</span>
                <span class="header-search__price" :class="{ 'is-sale': product.oldPrice }">
                  <s v-if="product.oldPrice">{{ formatPrice(product.oldPrice) }}</s>
                  {{ formatPrice(product.price) }}
                </span>
              </span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </form>
    <button
      type="button"
      class="header__icon"
      :aria-label="open ? 'Закрыть поиск' : 'Поиск'"
      :aria-expanded="open"
      @click="toggle"
    >
      <UiIcon :name="open ? 'close' : 'search'" :size="24" />
    </button>
  </div>
</template>

<script setup>
import { formatPrice } from '~/utils/catalog'

const open = ref(false)
const query = ref('')
const term = ref('')
const field = ref(null)
const route = useRoute()
const emit = defineEmits(['open'])
const siteUrl = String(useRuntimeConfig().public.siteUrl || '').replace(/\/$/, '')

let timer = 0

watch(open, value => emit('open', value))

watch(query, (value) => {
  window.clearTimeout(timer)
  const next = value.trim()
  if (!next) {
    term.value = ''
    return
  }
  timer = window.setTimeout(() => {
    term.value = next
  }, 300)
})

watch(() => route.fullPath, () => {
  if (open.value)
    close()
})

const { data, pending } = useFetch(() => {
  if (!siteUrl || !term.value)
    return null
  return `${siteUrl}/api/products`
}, {
  key: 'header-search',
  query: computed(() => ({
    'filters[title][$containsi]': term.value,
    'pagination[pageSize]': 6,
    'fields[0]': 'title',
    'fields[1]': 'slug',
    'fields[2]': 'current_price_rub',
    'fields[3]': 'old_price_rub',
    'populate[0]': 'small_image_for_cart',
  })),
  watch: [term],
})

function mediaUrl(media) {
  const url = media?.formats?.thumbnail?.url || media?.url
  if (!url)
    return ''
  return url.startsWith('http') ? url : `${siteUrl}${url}`
}

const products = computed(() => {
  const list = Array.isArray(data.value?.data) ? data.value.data : []
  return list.map(item => ({
    slug: item.slug,
    title: item.title,
    price: item.current_price_rub,
    oldPrice: item.old_price_rub || null,
    image: mediaUrl(item.small_image_for_cart),
  }))
})

function close() {
  window.clearTimeout(timer)
  open.value = false
  query.value = ''
  term.value = ''
}

async function toggle() {
  if (open.value) {
    close()
    return
  }
  open.value = true
  await nextTick()
  field.value?.focus()
}

function submit() {
  const value = query.value.trim()
  if (!value) {
    field.value?.focus()
    return
  }
  window.clearTimeout(timer)
  term.value = value
}

onBeforeUnmount(() => {
  window.clearTimeout(timer)
})
</script>
