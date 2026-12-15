<template>
  <section v-if="products.length" class="sale" id="sale">
    <div class="container">
      <h2
        class="sec-title sec-title--center"
        v-motion
        :initial="titleMotion.initial"
        :visibleOnce="titleMotion.visibleOnce"
      >РАСПРОДАЖА</h2>
      <div class="sale__slider-wrap">
        <ClientOnly>
          <swiper-container
            :ref="setupSale"
            class="sale__slider"
            init="false"
          >
            <swiper-slide v-for="(item, index) in products" :key="item.slug">
              <div
                v-motion
                :initial="cardMotions[index].initial"
                :visibleOnce="cardMotions[index].visibleOnce"
              >
                <HomeSaleCard :product="item" />
              </div>
            </swiper-slide>
          </swiper-container>
        </ClientOnly>
        <button type="button" class="sale__arrow sale__arrow--prev" aria-label="Предыдущие товары" @click="slideSale(-1)">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M7 4.5L12.5 10L7 15.5" stroke="currentColor" stroke-width="1.4" />
          </svg>
        </button>
        <button type="button" class="sale__arrow sale__arrow--next" aria-label="Следующие товары" @click="slideSale(1)">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M7 4.5L12.5 10L7 15.5" stroke="currentColor" stroke-width="1.4" />
          </svg>
        </button>
      </div>
      <HomeSliderNav pager="sale__pagination" @slide="slideSale" />
      <NuxtLink
        to="/categories/sale"
        class="btn btn--olive sale__cta"
        v-motion
        :initial="ctaMotion.initial"
        :visibleOnce="ctaMotion.visibleOnce"
      >
        Отправиться за скидками
        <UiIcon name="arrow" :size="20" />
      </NuxtLink>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  products: {
    type: Array,
    default: () => [],
  },
})

const saleRef = ref(null)

function setupSale(el) {
  if (!el || el.swiper) return
  nextTick(() => {
    if (el.swiper) return
    Object.assign(el, {
      slidesPerView: 'auto',
      spaceBetween: 20,
      speed: 500,
      grabCursor: true,
      loop: props.products.length > 3,
      watchOverflow: false,
      pagination: { el: '.sale__pagination', clickable: true },
    })
    el.initialize()
    saleRef.value = el
  })
}

function slideSale(direction) {
  const swiper = saleRef.value?.swiper
  if (!swiper) return
  if (direction < 0) swiper.slidePrev()
  else swiper.slideNext()
}

const titleMotion = useReveal()
const cardMotions = props.products.map((_, index) => useReveal(120 + index * 130))
const ctaMotion = useReveal(120 + props.products.length * 130)
</script>
