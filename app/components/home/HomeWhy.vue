<template>
  <section class="why" id="why">
    <div class="container">
      <h2
        class="sec-title sec-title--center"
        v-motion
        :initial="reveal.initial"
        :visibleOnce="reveal.visibleOnce"
      >ПОЧЕМУ ВЫБИРАЮТ НАС</h2>

      <div class="why__grid">
        <article
          v-for="(item, index) in items"
          :key="item.num"
          class="why__item"
          :class="{ 'why__item--flip': item.flip }"
          v-motion
          :initial="itemMotions[index].initial"
          :visibleOnce="itemMotions[index].visibleOnce"
        >
          <img v-if="item.image" class="why__photo" :src="item.image" :alt="item.title">
          <div class="why__copy">
            <div>
              <p class="why__num">{{ item.num }}</p>
              <h3>{{ item.title }}</h3>
            </div>
            <p>{{ item.text }}</p>
          </div>
          <NuxtLink v-if="item.catalog" to="/categories" class="why__catalog">
            <span class="why__catalog-top">
              <span>В каталог</span>
              <svg width="49" height="8" viewBox="0 0 49 8" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 3.68213V4.18213H48V3.68213V3.18213H0V3.68213ZM48.3536 4.03568C48.5488 3.84042 48.5488 3.52384 48.3536 3.32858L45.1716 0.146595C44.9763 -0.0486672 44.6597 -0.0486672 44.4645 0.146595C44.2692 0.341857 44.2692 0.65844 44.4645 0.853702L47.2929 3.68213L44.4645 6.51056C44.2692 6.70582 44.2692 7.0224 44.4645 7.21766C44.6597 7.41293 44.9763 7.41293 45.1716 7.21766L48.3536 4.03568Z" fill="#EDE5D8"/>
              </svg>

            </span>
            <span class="why__catalog-bottom">
              <div class="why__catalog-bottom-line" ></div>
              <svg width="59" height="59" viewBox="0 0 59 59" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6.62074 5.19602C6.28551 4.30208 5.7268 3.60369 4.9446 3.10085C4.16241 2.54214 3.31037 2.09517 2.30469 2.09517H0V0H21.1193V2.26278H18.6051C17.6553 2.26278 16.8731 2.45833 16.2585 2.84943C15.6439 3.24053 15.3366 3.77131 15.3366 4.44176C15.3366 4.66525 15.3925 4.94461 15.5043 5.27983L30.9247 49.8651L46.5128 5.53125C46.6245 5.08428 46.6804 4.77699 46.6804 4.60937C46.6804 3.88305 46.3731 3.32433 45.7585 2.93324C45.1998 2.48627 44.5014 2.26278 43.6634 2.26278H40.8139V0H59V2.26278H56.3182C55.3125 2.26278 54.4186 2.54214 53.6364 3.10085C52.8542 3.65956 52.2955 4.41383 51.9602 5.36364L32.517 59H26.3991L6.62074 5.19602Z" fill="#EDE5D8"/>
              </svg>

            </span>
          </NuxtLink>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import who1 from '~/assets/images/who-1.jpg'
import who2 from '~/assets/images/who-2.jpg'
import who3 from '~/assets/images/who-3.jpg'

const items = [
  {
    num: '01',
    title: 'Собственное производство',
    text: 'Контролируем каждый этап — от выбора материалов до сборки готовой мебели.',
    image: who1,
  },
  {
    num: '02',
    title: 'Качественные материалы',
    text: 'Используем только качественные материалы и фурнитуру от проверенных производителей, чтобы мебель служила долго и сохраняла свой внешний вид',
    image: who2,
  },
  {
    num: '03',
    title: 'Индивидуальная упаковка',
    text: 'Благодаря качественной упаковке из трехслойного гофрокартона мы обеспечиваем более безопасную транспортировку и хранение без риска повреждения изделия',
    image: who3,
    flip: true,
  },
  {
    num: '04',
    title: 'Соблюдаем сроки',
    text: 'Чётко планируем производство и придерживаемся согласованных сроков изготовления и доставки.',
    catalog: true,
    flip: true,
  },
]

const reveal = useReveal()
const itemMotions = items.map((_, index) => useReveal(120 + index * 100))
</script>
