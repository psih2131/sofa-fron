<template>
  <section class="sale" id="sale">
    <div class="container">
      <h2
        class="sec-title sec-title--center"
        v-motion
        :initial="titleMotion.initial"
        :visibleOnce="titleMotion.visibleOnce"
      >РАСПРОДАЖА</h2>
      <ClientOnly>
        <swiper-container
          ref="saleRef"
          class="sale__slider"
          slides-per-view="auto"
          space-between="20"
          grab-cursor="true"
          speed="500"
          watch-overflow="true"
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
      <HomeSliderLine :slider="saleRef" />
      <NuxtLink
        to="/categories/sale"
        class="btn btn--olive btn--wide sale__cta"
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
import saleImage from '~/assets/images/sale.jpg'

const saleRef = ref(null)

const products = ['klassik', 'tumba-2', 'tumba-3', 'tumba-4'].map(slug => ({
  slug,
  name: 'Тумба',
  image: saleImage,
  price: '10 500',
  oldPrice: '12 300',
}))

const titleMotion = useReveal()
const cardMotions = products.map((_, index) => useReveal(120 + index * 130))
const ctaMotion = useReveal(120 + products.length * 130)
</script>
