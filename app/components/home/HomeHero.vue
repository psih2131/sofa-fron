<template>
  <section class="hero" id="top">
    <ClientOnly>
      <swiper-container
        ref="heroRef"
        class="hero__slider"
        loop="true"
        speed="1400"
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
                <p class="hero__subtitle">Современная мебель для гостиной, спальни и прихожей. Собираем её на своём производстве и следим за каждой деталью — от материала до готового изделия.</p>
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
          <img class="hero__bg" :src="hero2" alt="Место, где можно выдохнуть">
          <div class="hero__content">
            <div class="container">
              <div
                class="hero__title-block"
                v-motion
                :initial="heroTitle.initial"
                :visibleOnce="heroTitle.visibleOnce"
              >
                <p class="hero__title">
                  Место,<span><br></span>
                  где можно выдохнуть
                </p>
                <p class="hero__subtitle">Ваш личный уголок комфорта, где можно расслабиться, отвлечься от суеты и восстановить силы. Спокойные формы, тёплые оттенки и мебель, которая остаётся удобной каждый день.</p>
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
          <img class="hero__bg" :src="hero3" alt="Коллаборация Виктория и Дом Макраме">
          <div class="hero__content">
            <div class="container">
              <div
                class="hero__title-block hero__title-block--wide"
                v-motion
                :initial="heroTitle.initial"
                :visibleOnce="heroTitle.visibleOnce"
              >
                <p class="hero__title">
                  Коллаборация<br>
                  Виктория & Дом Макраме
                </p>
                <p class="hero__subtitle">Особую коллекция мебели ручной работы, где авторский дизайн становится частью уникального интерьера.</p>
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

    <button
      type="button"
      class="hero__hit hero__hit--prev"
      aria-label="Предыдущий слайд"
      @pointerdown="onHitDown"
      @pointerup="onHitUp($event, -1)"
    ></button>
    <button
      type="button"
      class="hero__hit hero__hit--next"
      aria-label="Следующий слайд"
      @pointerdown="onHitDown"
      @pointerup="onHitUp($event, 1)"
    ></button>

    <div class="hero__ui">
      <div class="container">
        <button type="button" class="hero__counter" @click="nextSlide" aria-label="Следующий слайд">
          <span class="hero__count">{{ currentLabel }}<span class="hero__count-total">/{{ totalLabel }}</span></span>
          <span class="hero__timer" :key="timerKey" aria-hidden="true">
            <svg viewBox="0 0 44 44">
              <circle class="hero__timer-track" cx="22" cy="22" r="18" />
              <circle class="hero__timer-progress" cx="22" cy="22" r="18" @animationend="onTimerEnd" />
            </svg>
          </span>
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
const timerKey = ref(0)
const slideCount = 3
const currentLabel = computed(() => String(active.value).padStart(2, '0'))
const totalLabel = String(slideCount).padStart(2, '0')
let timerAlive = true

const nextSlide = () => heroRef.value?.swiper?.slideNext()
const prevSlide = () => heroRef.value?.swiper?.slidePrev()
const press = { x: 0, y: 0 }

function onHitDown(event) {
  press.x = event.clientX
  press.y = event.clientY
  event.currentTarget.setPointerCapture(event.pointerId)
}

function onHitUp(event, side) {
  const dx = event.clientX - press.x
  const dy = event.clientY - press.y
  if (Math.abs(dx) < 12 && Math.abs(dy) < 12) {
    if (side < 0) prevSlide()
    else nextSlide()
    return
  }
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
    if (dx < 0) nextSlide()
    else prevSlide()
  }
}

function onTimerEnd(event) {
  if (!timerAlive || event.target !== event.currentTarget) return
  if (!heroRef.value?.swiper) {
    timerKey.value += 1
    return
  }
  nextSlide()
}

onMounted(() => {
  let tries = 0
  const bind = () => {
    const instance = heroRef.value?.swiper
    if (!instance) {
      if (tries++ < 60) requestAnimationFrame(bind)
      return
    }
    instance.on('slideChange', () => {
      const next = instance.realIndex + 1
      if (next === active.value) return
      active.value = next
      timerKey.value += 1
    })
  }
  bind()
})

onBeforeUnmount(() => {
  timerAlive = false
})
</script>
