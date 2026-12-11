<template>
  <section class="cats" id="categories">
    <div class="container">
      <h2
        class="sec-title sec-title--center"
        v-motion
        :initial="titleMotion.initial"
        :visibleOnce="titleMotion.visibleOnce"
      >КАТЕГОРИИ</h2>

      <div class="cats__slider-wrap">
        <ClientOnly>
          <swiper-container
            :ref="setupCats"
            class="cats__slider"
            init="false"
          >
            <swiper-slide v-for="(item, index) in items" :key="item.title">
              <NuxtLink
                class="cat-card"
                :to="item.to"
                v-motion
                :initial="cardMotions[index].initial"
                :visibleOnce="cardMotions[index].visibleOnce"
              >
                <img :src="item.image" :alt="item.title">
                <span class="cat-card__bar">
                  <span class="cat-card__name">{{ item.title }}</span>
                  <svg width="50" height="15" viewBox="0 0 50 15" fill="none" aria-hidden="true">
                    <path d="M0 7.36377V8.36377H50V7.36377V6.36377H0V7.36377ZM50.7071 8.07088C51.0976 7.68035 51.0976 7.04719 50.7071 6.65666L44.3431 0.292702C43.9526 -0.0978227 43.3195 -0.0978227 42.9289 0.292702C42.5384 0.683226 42.5384 1.31639 42.9289 1.70692L48.5858 7.36377L42.9289 13.0206C42.5384 13.4111 42.5384 14.0443 42.9289 14.4348C43.3195 14.8254 43.9526 14.8254 44.3431 14.4348L50.7071 8.07088Z" fill="white" />
                  </svg>
                </span>
              </NuxtLink>
            </swiper-slide>
          </swiper-container>
        </ClientOnly>
        <button type="button" class="cats__arrow cats__arrow--prev" aria-label="Предыдущие категории" @click="slideCats(-1)">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M7 4.5L12.5 10L7 15.5" stroke="currentColor" stroke-width="1.4" />
          </svg>
        </button>
        <button type="button" class="cats__arrow cats__arrow--next" aria-label="Следующие категории" @click="slideCats(1)">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M7 4.5L12.5 10L7 15.5" stroke="currentColor" stroke-width="1.4" />
          </svg>
        </button>
      </div>

      <HomeSliderNav pager="cats__pagination" @slide="slideCats" />
    </div>
  </section>
</template>

<script setup>
import cat1 from '~/assets/images/cat-1.jpg'
import cat2 from '~/assets/images/cat-2.jpg'
import cat3 from '~/assets/images/cat-3.jpg'
import cat4 from '~/assets/images/cat-4.jpg'
import hero2 from '~/assets/images/hero-2.jpg'
import hero3 from '~/assets/images/hero-3.jpg'

const items = [
  { title: 'Мебель для гостиной', image: cat1, to: '/categories/gostinaya' },
  { title: 'Мебель для спальни', image: cat2, to: '/categories/spalnya' },
  { title: 'Мебель для прихожей', image: cat3, to: '/categories/prihozhaya' },
  { title: '«Бруклин»', image: hero2, to: '/categories/brooklyn' },
  { title: 'Работа и учёба', image: cat4, to: '/categories/rabota' },
  { title: '«Юнити»', image: hero3, to: '/categories/unity' },
]

const catsRef = ref(null)

function setupCats(el) {
  if (!el || el.swiper) return
  nextTick(() => {
    if (el.swiper) return
    Object.assign(el, {
      slidesPerView: 'auto',
      spaceBetween: 20,
      speed: 500,
      grabCursor: true,
      loop: true,
      watchOverflow: false,
      pagination: { el: '.cats__pagination', clickable: true },
    })
    el.initialize()
    catsRef.value = el
  })
}

function slideCats(direction) {
  const swiper = catsRef.value?.swiper
  if (!swiper) return
  if (direction < 0) swiper.slidePrev()
  else swiper.slideNext()
}

const titleMotion = useReveal()
const cardMotions = items.map((_, index) => useReveal(140 + index * 130))
</script>
