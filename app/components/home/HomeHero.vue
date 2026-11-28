<template>
  <section class="hero" id="top">
    <ClientOnly>
      <swiper-container
        ref="heroRef"
        class="hero__slider"
        loop="true"
        speed="700"
      >
        <swiper-slide>
          <img class="hero__bg" :src="hero1" alt="Дом, в котором хочется жить">
          <div class="hero__content">
            <div class="container">
              <div
                class="hero__title-block"
                v-motion
                :initial="heroTitle.initial"
                :visibleOnce="heroTitle.visibleOnce"
              >
                <h1 class="hero__title">
                  Дом,<span><br></span>
                  в котором хочется жить
                </h1>
                <p class="hero__subtitle">Современная мебель для вашего дома</p>
              </div>

              <article
                class="hero__product"
                v-motion
                :initial="heroProduct.initial"
                :visibleOnce="heroProduct.visibleOnce"
              >
                <div class="hero__product-photo">
                  <img :src="wall1" alt="НЕО-2">
                </div>
                <div class="hero__product-info">
                  <div>
                    <p class="hero__product-name">НЕО-2</p>
                    <p class="hero__product-type">стенка</p>
                  </div>
                  <NuxtLink to="/categories/gostinaya" class="hero__more">
                    подробнее
                    <UiIcon name="arrow" :size="20" />
                  </NuxtLink>
                </div>
              </article>

              <span class="hero__pointer" aria-hidden="true">
                <svg width="55" height="58" viewBox="0 0 55 58" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="17" cy="41" r="16.5" stroke="white"/>
                <circle cx="17" cy="41" r="10" fill="white"/>
                <line x1="54.3536" y1="0.353553" x2="27.3536" y2="27.3536" stroke="white"/>
                </svg>

              </span>

              <div
                class="hero__actions"
                v-motion
                :initial="heroActions.initial"
                :visibleOnce="heroActions.visibleOnce"
              >
                <button type="button" class="btn btn--ghost" @click="openModal('request')">Оставить заявку</button>
                <NuxtLink to="/categories" class="btn btn--beige">
                  В каталог
                  <UiIcon name="arrow" :size="20" />
                </NuxtLink>
              </div>
            </div>
          </div>
        </swiper-slide>

        <swiper-slide>
          <img class="hero__bg" :src="hero2" alt="Дом, в котором хочется жить">
          <div class="hero__content">
            <div class="container">
              <div
                class="hero__title-block"
                v-motion
                :initial="heroTitle.initial"
                :visibleOnce="heroTitle.visibleOnce"
              >
                <p class="hero__title">
                  Дом,<br>
                  в котором хочется жить
                </p>
                <p class="hero__subtitle">Современная мебель для вашего дома</p>
              </div>

              <article
                class="hero__product"
                v-motion
                :initial="heroProduct.initial"
                :visibleOnce="heroProduct.visibleOnce"
              >
                <div class="hero__product-photo">
                  <img :src="wall2" alt="НЕО-2">
                </div>
                <div class="hero__product-info">
                  <div>
                    <p class="hero__product-name">НЕО-2</p>
                    <p class="hero__product-type">стенка</p>
                  </div>
                  <NuxtLink to="/categories/gostinaya" class="hero__more">
                    подробнее
                    <UiIcon name="arrow" :size="20" />
                  </NuxtLink>
                </div>
              </article>

              <span class="hero__pointer" aria-hidden="true">
                <UiIcon name="pointer" :size="54" />
              </span>

              <div
                class="hero__actions"
                v-motion
                :initial="heroActions.initial"
                :visibleOnce="heroActions.visibleOnce"
              >
                <button type="button" class="btn btn--ghost" @click="openModal('request')">Оставить заявку</button>
                <NuxtLink to="/categories" class="btn btn--beige">
                  В каталог
                  <UiIcon name="arrow" :size="20" />
                </NuxtLink>
              </div>
            </div>
          </div>
        </swiper-slide>

        <swiper-slide>
          <img class="hero__bg" :src="hero3" alt="Дом, в котором хочется жить">
          <div class="hero__content">
            <div class="container">
              <div
                class="hero__title-block"
                v-motion
                :initial="heroTitle.initial"
                :visibleOnce="heroTitle.visibleOnce"
              >
                <p class="hero__title">
                  Дом,<br>
                  в котором хочется жить
                </p>
                <p class="hero__subtitle">Современная мебель для вашего дома</p>
              </div>

              <article
                class="hero__product"
                v-motion
                :initial="heroProduct.initial"
                :visibleOnce="heroProduct.visibleOnce"
              >
                <div class="hero__product-photo">
                  <img :src="wall3" alt="НЕО-2">
                </div>
                <div class="hero__product-info">
                  <div>
                    <p class="hero__product-name">НЕО-2</p>
                    <p class="hero__product-type">стенка</p>
                  </div>
                  <NuxtLink to="/categories/gostinaya" class="hero__more">
                    подробнее
                    <UiIcon name="arrow" :size="20" />
                  </NuxtLink>
                </div>
              </article>

              <span class="hero__pointer" aria-hidden="true">
                <UiIcon name="pointer" :size="54" />
              </span>

              <div
                class="hero__actions"
                v-motion
                :initial="heroActions.initial"
                :visibleOnce="heroActions.visibleOnce"
              >
                <button type="button" class="btn btn--ghost" @click="openModal('request')">Оставить заявку</button>
                <NuxtLink to="/categories" class="btn btn--beige">
                  В каталог
                  <UiIcon name="arrow" :size="20" />
                </NuxtLink>
              </div>
            </div>
          </div>
        </swiper-slide>
      </swiper-container>
    </ClientOnly>

    <div class="hero__ui">
      <div class="container">
        <button type="button" class="hero__counter" @click="nextSlide" aria-label="Следующий слайд">
          <span>{{ label }}</span>
          <svg width="101" height="15" viewBox="0 0 101 15" fill="none" aria-hidden="true">
            <path d="M0 7.36401L-8.74228e-08 8.36401L100 8.36402L100 7.36402L100 6.36402L8.74228e-08 6.36401L0 7.36401ZM100.707 8.07113C101.098 7.68061 101.098 7.04744 100.707 6.65692L94.3431 0.292954C93.9526 -0.0975703 93.3195 -0.0975704 92.9289 0.292954C92.5384 0.683478 92.5384 1.31664 92.9289 1.70717L98.5858 7.36402L92.9289 13.0209C92.5384 13.4114 92.5384 14.0446 92.9289 14.4351C93.3195 14.8256 93.9526 14.8256 94.3431 14.4351L100.707 8.07113Z" fill="white" />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import hero1 from '~/assets/images/hero-1.jpg'
import hero2 from '~/assets/images/hero-2.jpg'
import hero3 from '~/assets/images/hero-3.jpg'
import wall1 from '~/assets/images/wall-1.png'
import wall2 from '~/assets/images/wall-2.png'
import wall3 from '~/assets/images/wall-3.png'

const { openModal } = useModalStore()
const heroTitle = useReveal(80)
const heroProduct = useReveal(200)
const heroActions = useReveal(320)
const heroRef = ref(null)
const active = ref(1)
const label = computed(() => `${String(active.value).padStart(2, '0')}/`)

const nextSlide = () => heroRef.value?.swiper?.slideNext()

onMounted(() => {
  let tries = 0
  const bind = () => {
    const instance = heroRef.value?.swiper
    if (!instance) {
      if (tries++ < 60) requestAnimationFrame(bind)
      return
    }
    instance.on('slideChange', () => {
      active.value = instance.realIndex + 1
    })
  }
  bind()
})
</script>
