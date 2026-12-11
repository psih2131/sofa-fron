<template>
  <div v-if="product" class="product-page">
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
        <NuxtLink :to="`/categories/${product.categorySlug}`">Каталог /</NuxtLink>
        <NuxtLink :to="`/categories/${product.categorySlug}`">{{ product.categoryTitle }} /</NuxtLink>
        <span class="is-muted">{{ product.type }} /</span>
        <span>{{ product.shortName }}</span>
      </nav>

      <div class="product-page__top">
        <div
          class="product-gallery"
          v-motion
          :initial="galleryMotion.initial"
          :visibleOnce="galleryMotion.visibleOnce"
        >
          <div class="product-gallery__frame">
            <img class="product-gallery__fallback" :src="product.images[active] || product.images[0]" :alt="product.title">
            <ClientOnly>
              <swiper-container
                :key="product.slug"
                ref="galleryRef"
                class="product-gallery__slider"
                init="false"
              >
                <swiper-slide v-for="(image, index) in product.images" :key="index">
                  <img :src="image" :alt="product.title">
                </swiper-slide>
              </swiper-container>
            </ClientOnly>
            <button type="button" class="product-gallery__zoom" aria-label="Открыть на весь экран" @click="openGallery">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M17 2C16.4477 2 16 2.44772 16 3C16 3.55228 16.4477 4 17 4L18.5858 4L14.2929 8.29289C13.9024 8.68342 13.9024 9.31658 14.2929 9.70711C14.6834 10.0976 15.3166 10.0976 15.7071 9.70711L20 5.41422L20 7.00001C20 7.55229 20.4477 8 21 8C21.5523 8 22 7.55229 22 7L22 3C22 2.44772 21.5523 2 21 2H17ZM4 18.5858L4 17C4 16.4477 3.55228 16 3 16C2.44771 16 2 16.4477 2 17L2 21C2 21.5523 2.44772 22 3 22H7C7.55228 22 8 21.5523 8 21C8 20.4477 7.55229 20 7 20H5.41421L9.70711 15.7071C10.0976 15.3166 10.0976 14.6834 9.70711 14.2929C9.31658 13.9024 8.68342 13.9024 8.29289 14.2929L4 18.5858Z" fill="#0D0D0D"/>
              </svg>
            </button>
            <div class="product-gallery__dots">
              <button
                v-for="(image, index) in product.images"
                :key="index"
                type="button"
                class="product-gallery__dot"
                :class="{ 'is-active': index === active }"
                :aria-label="`Фото ${index + 1}`"
                @click="goTo(index)"
              />
            </div>
          </div>

          <div class="product-gallery__thumbs">
            <ClientOnly>
              <swiper-container
                :key="`${product.slug}-thumbs`"
                ref="thumbsRef"
                class="product-gallery__thumbs-slider"
                init="false"
              >
                <swiper-slide v-for="(image, index) in product.images" :key="index">
                  <button
                    type="button"
                    :class="{ 'is-active': index === active }"
                    :aria-label="`Миниатюра ${index + 1}`"
                    @click="goTo(index)"
                  >
                    <img :src="image" :alt="`Фото ${index + 1}`">
                  </button>
                </swiper-slide>
              </swiper-container>
            </ClientOnly>
            <template v-if="product.images.length > 3">
              <button
                type="button"
                class="product-gallery__arrow product-gallery__arrow--prev"
                aria-label="Предыдущие фото"
                :disabled="thumbsAtStart"
                @click="slideThumbs(-1)"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M7 4.5L12.5 10L7 15.5" stroke="currentColor" stroke-width="1.4" />
                </svg>
              </button>
              <button
                type="button"
                class="product-gallery__arrow product-gallery__arrow--next"
                aria-label="Следующие фото"
                :disabled="thumbsAtEnd"
                @click="slideThumbs(1)"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M7 4.5L12.5 10L7 15.5" stroke="currentColor" stroke-width="1.4" />
                </svg>
              </button>
            </template>
          </div>
        </div>

        <div
          class="product-info"
          v-motion
          :initial="infoMotion.initial"
          :visibleOnce="infoMotion.visibleOnce"
        >
          <div class="product-info__top">
            <div class="product-info__heading">
              <h1>{{ product.title }}</h1>
              <p class="product-info__sku">Артикул:{{ product.sku }}</p>
            </div>
            <p class="product-info__price" :class="{ 'product-info__price--sale': product.oldPrice }">
              <s v-if="product.oldPrice">{{ formatPrice(product.oldPrice) }}</s>
              <strong v-if="product.oldPrice">{{ formatPrice(product.price) }}</strong>
              <template v-else>{{ formatPrice(product.price) }}</template>
            </p>

            <div class="product-qty">
              <button type="button" aria-label="Меньше" @click="changeQty(-1)">-</button>
              <span>{{ qty }}</span>
              <button type="button" aria-label="Больше" @click="changeQty(1)">+</button>
            </div>

            <div class="product-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                :aria-selected="tab === 'description'"
                :class="{ 'is-active': tab === 'description' }"
                @click="tab = 'description'"
              >
                Описание
              </button>
              <button
                type="button"
                role="tab"
                :aria-selected="tab === 'specs'"
                :class="{ 'is-active': tab === 'specs' }"
                @click="tab = 'specs'"
              >
                Характеристики
              </button>
            </div>

            <div v-if="tab === 'description'" class="product-tabs__panel" role="tabpanel">
              <p>{{ product.description.lead }}</p>
              <p>{{ product.description.advantagesTitle }}</p>
              <ul>
                <li v-for="item in product.description.advantages" :key="item">{{ item }}</li>
              </ul>
              <p>{{ product.description.outro }}</p>
            </div>
            <dl v-else class="product-specs" role="tabpanel">
              <div v-for="row in specRows" :key="row.label" class="product-specs__row">
                <dt>{{ row.label }}</dt>
                <dd>{{ row.value }}</dd>
              </div>
            </dl>
          </div>

          <div class="product-info__bottom">
            <div class="product-colors" role="listbox" aria-label="Цвет">
              <button
                v-for="(swatch, index) in product.colors"
                :key="swatch"
                type="button"
                role="option"
                :class="{ 'is-active': index === color }"
                :aria-selected="index === color"
                :aria-label="`Цвет ${index + 1}`"
                :style="{ background: swatch }"
                @click="color = index"
              />
            </div>

            <button type="button" class="product-cart" @click="add({ ...product, color: product.colors[color] })">
              В корзину
              <UiIcon name="cart" :size="22" />
            </button>
          </div>
        </div>
      </div>

      <section
        class="product-also"
        v-motion
        :initial="alsoMotion.initial"
        :visibleOnce="alsoMotion.visibleOnce"
      >
        <div class="product-also__head">
          <h2>Также вам может понравиться</h2>
          <i />
        </div>
        <div class="product-also__slider-wrap">
          <ClientOnly>
            <swiper-container
              :ref="setupAlso"
              class="product-also__slider"
              init="false"
            >
              <swiper-slide v-for="(item, index) in alsoSlides" :key="`${item.slug}-${index}`">
                <ProductCard :product="item" />
              </swiper-slide>
            </swiper-container>
          </ClientOnly>
          <div class="product-also__nav">
            <button type="button" class="product-also__arrow product-also__arrow--prev" aria-label="Предыдущие товары" @click="slideAlso(-1)">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M7 4.5L12.5 10L7 15.5" stroke="currentColor" stroke-width="1.4" />
              </svg>
            </button>
            <div class="product-also__pagination"></div>
            <button type="button" class="product-also__arrow product-also__arrow--next" aria-label="Следующие товары" @click="slideAlso(1)">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M7 4.5L12.5 10L7 15.5" stroke="currentColor" stroke-width="1.4" />
              </svg>
            </button>
          </div>
        </div>
        <HomeSliderLine :slider="alsoRef" />
      </section>
    </div>
  </div>
  <div v-else class="product-page">
    <div class="container">
      <p class="product-tabs__panel">Товар не найден.</p>
    </div>
  </div>
</template>

<script setup>
import { findProduct, formatPrice, relatedProducts } from '~/utils/catalog'

const crumbsMotion = useReveal()
const galleryMotion = useReveal(100)
const infoMotion = useReveal(220)
const alsoMotion = useReveal(80)

const route = useRoute()
const { add } = useCart()
const galleryRef = ref(null)
const thumbsRef = ref(null)
const alsoRef = ref(null)
const alsoSlides = relatedProducts
const active = ref(0)
const thumbsAtStart = ref(true)
const thumbsAtEnd = ref(false)
const tab = ref('specs')
const qty = ref(1)
const color = ref(0)

const product = computed(() => findProduct(String(route.params.slug)))

const specRows = computed(() => {
  const lines = product.value?.specs ?? []
  const rows = []
  for (let i = 0; i < lines.length; i += 2)
    rows.push({ label: lines[i], value: lines[i + 1] ?? '' })
  return rows
})

useHead({
  title: computed(() => product.value ? `${product.value.title} — Виктория` : 'Товар — Виктория'),
})

function changeQty(delta) {
  qty.value = Math.max(1, qty.value + delta)
}

function goTo(index) {
  active.value = index
  galleryRef.value?.swiper?.slideTo(index)
}

function slideThumbs(direction) {
  const swiper = thumbsRef.value?.swiper
  if (!swiper) return
  if (direction < 0) swiper.slidePrev()
  else swiper.slideNext()
}

function syncThumbsEdges() {
  const swiper = thumbsRef.value?.swiper
  if (!swiper) return
  thumbsAtStart.value = swiper.isBeginning
  thumbsAtEnd.value = swiper.isEnd
}

async function loadFancybox() {
  const [{ Fancybox }] = await Promise.all([
    import('@fancyapps/ui/dist/fancybox/'),
    import('@fancyapps/ui/dist/fancybox/fancybox.css'),
  ])
  return Fancybox
}

async function openGallery() {
  if (!product.value) return
  const Fancybox = await loadFancybox()
  Fancybox.show(
    product.value.images.map(src => ({ src })),
    { startIndex: active.value },
  )
}

function bindGallery() {
  let frames = 0
  const tick = () => {
    const mainEl = galleryRef.value
    const thumbsEl = thumbsRef.value
    if (mainEl && thumbsEl) {
      if (!thumbsEl.swiper) {
        Object.assign(thumbsEl, {
          slidesPerView: 3,
          spaceBetween: 20,
          watchSlidesProgress: true,
          speed: 500,
        })
        thumbsEl.initialize()
      }
      if (!mainEl.swiper) {
        Object.assign(mainEl, {
          speed: 500,
          thumbs: { swiper: thumbsEl.swiper },
        })
        mainEl.initialize()
      }
      if (mainEl.dataset.bound !== '1') {
        mainEl.dataset.bound = '1'
        mainEl.swiper.on('slideChange', () => {
          active.value = mainEl.swiper.activeIndex
        })
        thumbsEl.swiper.on('slideChange reachBeginning reachEnd', syncThumbsEdges)
        syncThumbsEdges()
      }
      return
    }
    if (frames++ < 90) requestAnimationFrame(tick)
  }
  tick()
}

function setupAlso(el) {
  if (!el || el.swiper)
    return
  alsoRef.value = el
  nextTick(() => {
    if (el.swiper)
      return
    Object.assign(el, {
      slidesPerView: 2,
      spaceBetween: 12,
      speed: 500,
      grabCursor: true,
      loop: true,
      watchOverflow: false,
      pagination: {
        el: '.product-also__pagination',
        clickable: true,
      },
      breakpoints: {
        769: { slidesPerView: 2, spaceBetween: 20 },
        1051: { slidesPerView: 3, spaceBetween: 20 },
        1401: { slidesPerView: 4, spaceBetween: 20 },
      },
    })
    el.initialize()
  })
}

function slideAlso(direction) {
  const swiper = alsoRef.value?.swiper
  if (!swiper)
    return
  if (direction < 0)
    swiper.slidePrev()
  else
    swiper.slideNext()
}

onMounted(bindGallery)

onBeforeUnmount(async () => {
  const Fancybox = await loadFancybox()
  Fancybox.close(true)
})

watch(() => route.params.slug, async () => {
  active.value = 0
  tab.value = 'specs'
  qty.value = 1
  color.value = 0
  await nextTick()
  bindGallery()
})
</script>
