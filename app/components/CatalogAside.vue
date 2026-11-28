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
          <p>Цена</p>
          <input
            :value="maxPrice"
            type="range"
            min="0"
            max="20000"
            step="100"
            :style="{ '--fill': fill }"
            aria-label="Максимальная цена"
            @input="maxPrice = Number($event.target.value)"
          >
          <div class="catalog-aside__bounds">
            <span>0₽</span>
            <span>20000₽</span>
          </div>
        </div>

        <h2 class="catalog-aside__title">{{ title }}</h2>

        <nav class="catalog-aside__nav" aria-label="Категории каталога">
          <NuxtLink
            v-for="item in catalogLinks"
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
import { catalogLinks } from '~/utils/catalog'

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

const maxPrice = defineModel({ type: Number, default: 20000 })
const open = ref(false)
const compact = ref(false)

const fill = computed(() => `${(maxPrice.value / 20000) * 100}%`)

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
