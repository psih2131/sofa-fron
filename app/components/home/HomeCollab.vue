<template>
  <section v-if="hasContent" class="collab" id="collab">
    <div class="marquee" aria-hidden="true">
      <div class="marquee__track">
        <span v-for="n in 16" :key="n">коллаборация</span>
      </div>
    </div>

    <div class="container">
      <div v-if="title || text || buttonLink || image" class="collab__main">
        <div
          class="collab__copy"
          v-motion
          :initial="copyMotion.initial"
          :visibleOnce="copyMotion.visibleOnce"
        >
          <h2 v-if="title" v-html="title" />
          <div v-if="text" class="collab__text" v-html="text" />
          <component
            :is="linkTag(buttonLink)"
            v-if="buttonLink"
            class="btn btn--olive"
            v-bind="linkAttrs(buttonLink)"
          >
            Выбрать изделие
            <UiIcon name="arrow" :size="20" />
          </component>
        </div>
        <img
          v-if="image"
          class="collab__photo"
          :src="image"
          :alt="plainTitle"
          v-motion
          :initial="photoMotion.initial"
          :visibleOnce="photoMotion.visibleOnce"
        >
      </div>

      <div v-if="perks.length" class="collab__perks">
        <div
          v-for="(perk, index) in perks"
          :key="`${perk.text}-${index}`"
          class="collab__perk"
          v-motion
          :initial="perkMotions[index].initial"
          :visibleOnce="perkMotions[index].visibleOnce"
        >
          <img v-if="perk.image" :src="perk.image" alt="">
          <p v-if="perk.text">{{ perk.text }}</p>
        </div>
      </div>

      <div v-if="products.length" class="collab__slider-wrap">
        <ClientOnly>
          <swiper-container
            :ref="setupCollab"
            class="collab__slider"
            init="false"
          >
            <swiper-slide v-for="(item, index) in products" :key="item.slug || item.title">
              <div
                v-motion
                :initial="cardMotions[index].initial"
                :visibleOnce="cardMotions[index].visibleOnce"
              >
                <HomeCollabCard :product="item" />
              </div>
            </swiper-slide>
          </swiper-container>
        </ClientOnly>
        <button type="button" class="collab__arrow collab__arrow--prev" aria-label="Предыдущие изделия" @click="slideCollab(-1)">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M7 4.5L12.5 10L7 15.5" stroke="currentColor" stroke-width="1.4" />
          </svg>
        </button>
        <button type="button" class="collab__arrow collab__arrow--next" aria-label="Следующие изделия" @click="slideCollab(1)">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M7 4.5L12.5 10L7 15.5" stroke="currentColor" stroke-width="1.4" />
          </svg>
        </button>
      </div>
      <HomeSliderNav v-if="products.length" pager="collab__pagination" @slide="slideCollab" />
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  text: {
    type: String,
    default: '',
  },
  buttonLink: {
    type: String,
    default: '',
  },
  image: {
    type: String,
    default: '',
  },
  perks: {
    type: Array,
    default: () => [],
  },
  products: {
    type: Array,
    default: () => [],
  },
})

const collabRef = ref(null)

function setupCollab(el) {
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
      pagination: { el: '.collab__pagination', clickable: true },
    })
    el.initialize()
    collabRef.value = el
  })
}

function slideCollab(direction) {
  const swiper = collabRef.value?.swiper
  if (!swiper) return
  if (direction < 0) swiper.slidePrev()
  else swiper.slideNext()
}

function isExternal(link) {
  return /^https?:\/\//i.test(link || '')
}

const Link = resolveComponent('NuxtLink')

function linkTag(link) {
  return isExternal(link) ? 'a' : Link
}

function linkAttrs(link) {
  if (isExternal(link))
    return { href: link, target: '_blank', rel: 'noopener noreferrer' }
  return { to: link }
}

const copyMotion = useReveal()
const photoMotion = useReveal(160)
const perkMotions = props.perks.map((_, index) => useReveal(200 + index * 120))
const cardMotions = props.products.map((_, index) => useReveal(index * 140))
const plainTitle = computed(() => props.title.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim())
const hasContent = computed(() => Boolean(
  props.title || props.text || props.buttonLink || props.image || props.perks.length || props.products.length,
))
</script>
