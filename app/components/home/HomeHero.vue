<template>
  <section v-if="slides.length" class="hero" id="top">
    <ClientOnly>
      <swiper-container
        ref="heroRef"
        class="hero__slider"
        :loop="slides.length > 1 ? 'true' : 'false'"
        speed="1400"
      >
        <swiper-slide v-for="(slide, index) in slides" :key="`${slide.alt}-${index}`">
          <img v-if="slide.image" class="hero__bg" :src="slide.image" :alt="slide.alt">
          <div class="hero__content">
            <div class="container">
              <div
                class="hero__title-block"
                v-motion
                :initial="heroTitle.initial"
                :visibleOnce="heroTitle.visibleOnce"
              >
                <component
                  :is="index === 0 ? 'h1' : 'p'"
                  v-if="slide.title"
                  class="hero__title"
                  v-html="slide.title"
                />
                <p v-if="slide.subtitle" class="hero__subtitle">{{ slide.subtitle }}</p>
              </div>

              <article
                v-if="slide.product"
                class="hero__product"
                v-motion
                :initial="heroProduct.initial"
                :visibleOnce="heroProduct.visibleOnce"
              >
                <div v-if="slide.product.image" class="hero__product-photo">
                  <img :src="slide.product.image" :alt="slide.product.name">
                </div>
                <div class="hero__product-info">
                  <div>
                    <p v-if="slide.product.name" class="hero__product-name">{{ slide.product.name }}</p>
                    <p v-if="slide.product.type" class="hero__product-type">{{ slide.product.type }}</p>
                  </div>
                  <NuxtLink v-if="slide.product.to" :to="slide.product.to" class="hero__more">
                    подробнее
                    <svg width="21" height="8" viewBox="0 0 21 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <path d="M0 3.68164V4.18164H20V3.68164V3.18164H0V3.68164ZM20.3536 4.03519C20.5488 3.83993 20.5488 3.52335 20.3536 3.32809L17.1716 0.146107C16.9763 -0.0491555 16.6597 -0.0491555 16.4645 0.146107C16.2692 0.341369 16.2692 0.657951 16.4645 0.853214L19.2929 3.68164L16.4645 6.51007C16.2692 6.70533 16.2692 7.02191 16.4645 7.21717C16.6597 7.41244 16.9763 7.41244 17.1716 7.21717L20.3536 4.03519Z" fill="white"/>
                    </svg>
                  </NuxtLink>
                </div>
                <span class="hero__pointer" aria-hidden="true">
                  <svg width="55" height="58" viewBox="0 0 55 58" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="17" cy="41" r="16.5" stroke="white"/>
                    <circle cx="17" cy="41" r="10" fill="white"/>
                    <line x1="54.3536" y1="0.353553" x2="27.3536" y2="27.3536" stroke="white"/>
                  </svg>
                </span>
              </article>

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
      v-if="slides.length > 1"
      type="button"
      class="hero__hit hero__hit--prev"
      aria-label="Предыдущий слайд"
      @pointerdown="onHitDown"
      @pointerup="onHitUp($event, -1)"
    ></button>
    <button
      v-if="slides.length > 1"
      type="button"
      class="hero__hit hero__hit--next"
      aria-label="Следующий слайд"
      @pointerdown="onHitDown"
      @pointerup="onHitUp($event, 1)"
    ></button>

    <div v-if="slides.length > 1" class="hero__ui">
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
const props = defineProps({
  slides: {
    type: Array,
    default: () => [],
  },
})

const { openModal } = useModalStore()
const heroTitle = useReveal(80)
const heroProduct = useReveal(200)
const heroActions = useReveal(320)
const heroRef = ref(null)
const active = ref(1)
const timerKey = ref(0)
const currentLabel = computed(() => String(active.value).padStart(2, '0'))
const totalLabel = computed(() => String(props.slides.length).padStart(2, '0'))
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
  if (!heroRef.value?.swiper || props.slides.length < 2) {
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
