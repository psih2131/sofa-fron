<template>
  <section class="cats" id="categories">
    <div class="container">
      <h2
        class="sec-title sec-title--center"
        v-motion
        :initial="titleMotion.initial"
        :visibleOnce="titleMotion.visibleOnce"
      >КАТЕГОРИИ</h2>

      <ClientOnly>
        <swiper-container
          ref="catsRef"
          class="cats__slider"
          slides-per-view="auto"
          space-between="20"
          grab-cursor="true"
          speed="500"
          watch-overflow="true"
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

      <HomeSliderLine :slider="catsRef" />
    </div>
  </section>
</template>

<script setup>
import cat1 from '~/assets/images/cat-1.jpg'
import cat2 from '~/assets/images/cat-2.jpg'
import cat3 from '~/assets/images/cat-3.jpg'
import cat4 from '~/assets/images/cat-4.jpg'

const items = [
  { title: 'Гостиная', image: cat1, to: '/categories/gostinaya' },
  { title: 'Спальня', image: cat2, to: '/categories/spalnya' },
  { title: 'Прихожая', image: cat3, to: '/categories/prihozhaya' },
  { title: 'Бруклин', image: cat4, to: '/categories/brooklyn' },
  { title: 'Кухня', image: cat1, to: '/categories' },
  { title: 'Детская', image: cat2, to: '/categories' },
]

const catsRef = ref(null)
const titleMotion = useReveal()
const cardMotions = items.map((_, index) => useReveal(140 + index * 130))
</script>
