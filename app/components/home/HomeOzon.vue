<template>
  <section v-if="title || buttonLink || visibleCards.length" class="ozon" id="ozon">
    <div class="container">
      <div
        class="ozon__head"
        v-motion
        :initial="headMotion.initial"
        :visibleOnce="headMotion.visibleOnce"
      >
        <h2 v-if="title">{{ title }}</h2>
        <component
          :is="linkTag(buttonLink)"
          v-if="buttonLink"
          class="ozon__go ozon__go--desk"
          v-bind="linkAttrs(buttonLink)"
        >
          Перейти на Ozon
          <div class="ozon__go-icon-wrapper">
            <svg width="23" height="24" viewBox="0 0 23 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0.724609 22.9282L1.4493 23.6173L22.2998 1.68894L21.5751 0.999868L20.8504 0.310795L-8.32677e-05 22.2392L0.724609 22.9282ZM22.5748 0.97468C22.5609 0.42257 22.1021 -0.013726 21.5499 0.000184384L12.5528 0.226872C12.0007 0.240782 11.5644 0.699633 11.5783 1.25174C11.5922 1.80385 12.0511 2.24015 12.6032 2.22624L20.6006 2.02474L20.8021 10.0222C20.816 10.5743 21.2749 11.0106 21.827 10.9967C22.3791 10.9828 22.8154 10.5239 22.8015 9.97183L22.5748 0.97468Z" fill="#35271E"/>
            </svg>
          </div>
        </component>
      </div>

      <div class="ozon__cols">
        <div v-if="cards[0]?.image || cards[0]?.link" class="ozon__col">
          <component
            :is="linkTag(cards[0].link)"
            class="ozon__card ozon__card--tall"
            v-bind="linkAttrs(cards[0].link)"
            v-motion
            :initial="cardMotions[0].initial"
            :visibleOnce="cardMotions[0].visibleOnce"
          >
            <img v-if="cards[0].image" :src="cards[0].image" alt="">
            <span v-if="cards[0].link" class="ozon__round">
              <svg width="23" height="24" viewBox="0 0 23 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0.724609 22.9282L1.4493 23.6173L22.2998 1.68894L21.5751 0.999868L20.8504 0.310795L-8.32677e-05 22.2392L0.724609 22.9282ZM22.5748 0.97468C22.5609 0.42257 22.1021 -0.013726 21.5499 0.000184384L12.5528 0.226872C12.0007 0.240782 11.5644 0.699633 11.5783 1.25174C11.5922 1.80385 12.0511 2.24015 12.6032 2.22624L20.6006 2.02474L20.8021 10.0222C20.816 10.5743 21.2749 11.0106 21.827 10.9967C22.3791 10.9828 22.8154 10.5239 22.8015 9.97183L22.5748 0.97468Z" fill="#35271E"/>
              </svg>
            </span>
          </component>
        </div>
        <div v-if="cards[1]?.text || cards[1]?.image || cards[1]?.link" class="ozon__col">
          <p v-if="cards[1].text">{{ cards[1].text }}</p>
          <component
            :is="linkTag(cards[1].link)"
            v-if="cards[1].image || cards[1].link"
            class="ozon__card ozon__card--mid"
            v-bind="linkAttrs(cards[1].link)"
            v-motion
            :initial="cardMotions[1].initial"
            :visibleOnce="cardMotions[1].visibleOnce"
          >
            <img v-if="cards[1].image" :src="cards[1].image" alt="">
            <span v-if="cards[1].link" class="ozon__round">
              <svg width="23" height="24" viewBox="0 0 23 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0.724609 22.9282L1.4493 23.6173L22.2998 1.68894L21.5751 0.999868L20.8504 0.310795L-8.32677e-05 22.2392L0.724609 22.9282ZM22.5748 0.97468C22.5609 0.42257 22.1021 -0.013726 21.5499 0.000184384L12.5528 0.226872C12.0007 0.240782 11.5644 0.699633 11.5783 1.25174C11.5922 1.80385 12.0511 2.24015 12.6032 2.22624L20.6006 2.02474L20.8021 10.0222C20.816 10.5743 21.2749 11.0106 21.827 10.9967C22.3791 10.9828 22.8154 10.5239 22.8015 9.97183L22.5748 0.97468Z" fill="#35271E"/>
              </svg>
            </span>
          </component>
        </div>
        <div v-if="cards[2]?.text || cards[2]?.image || cards[2]?.link" class="ozon__col">
          <p v-if="cards[2].text">{{ cards[2].text }}</p>
          <component
            :is="linkTag(cards[2].link)"
            v-if="cards[2].image || cards[2].link"
            class="ozon__card ozon__card--short"
            v-bind="linkAttrs(cards[2].link)"
            v-motion
            :initial="cardMotions[2].initial"
            :visibleOnce="cardMotions[2].visibleOnce"
          >
            <img v-if="cards[2].image" :src="cards[2].image" alt="">
            <span v-if="cards[2].link" class="ozon__round">
              <svg width="23" height="24" viewBox="0 0 23 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0.724609 22.9282L1.4493 23.6173L22.2998 1.68894L21.5751 0.999868L20.8504 0.310795L-8.32677e-05 22.2392L0.724609 22.9282ZM22.5748 0.97468C22.5609 0.42257 22.1021 -0.013726 21.5499 0.000184384L12.5528 0.226872C12.0007 0.240782 11.5644 0.699633 11.5783 1.25174C11.5922 1.80385 12.0511 2.24015 12.6032 2.22624L20.6006 2.02474L20.8021 10.0222C20.816 10.5743 21.2749 11.0106 21.827 10.9967C22.3791 10.9828 22.8154 10.5239 22.8015 9.97183L22.5748 0.97468Z" fill="#35271E"/>
              </svg>
            </span>
          </component>
        </div>
      </div>
      <component
        :is="linkTag(buttonLink)"
        v-if="buttonLink"
        class="ozon__go ozon__go--mob"
        v-bind="linkAttrs(buttonLink)"
      >
        Перейти на Ozon
        <div class="ozon__go-icon-wrapper">
          <svg width="23" height="24" viewBox="0 0 23 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0.724609 22.9282L1.4493 23.6173L22.2998 1.68894L21.5751 0.999868L20.8504 0.310795L-8.32677e-05 22.2392L0.724609 22.9282ZM22.5748 0.97468C22.5609 0.42257 22.1021 -0.013726 21.5499 0.000184384L12.5528 0.226872C12.0007 0.240782 11.5644 0.699633 11.5783 1.25174C11.5922 1.80385 12.0511 2.24015 12.6032 2.22624L20.6006 2.02474L20.8021 10.0222C20.816 10.5743 21.2749 11.0106 21.827 10.9967C22.3791 10.9828 22.8154 10.5239 22.8015 9.97183L22.5748 0.97468Z" fill="#35271E"/>
          </svg>
        </div>
      </component>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  buttonLink: {
    type: String,
    default: '',
  },
  cards: {
    type: Array,
    default: () => [],
  },
})

const headMotion = useReveal()
const cardMotions = [0, 1, 2].map(index => useReveal(120 + index * 140))

const visibleCards = computed(() => props.cards.filter(card => card?.image || card?.link || card?.text))

function isExternal(link) {
  return /^https?:\/\//i.test(link || '')
}

const Link = resolveComponent('NuxtLink')

function linkTag(link) {
  if (!link)
    return 'div'
  return isExternal(link) ? 'a' : Link
}

function linkAttrs(link) {
  if (!link)
    return {}
  if (isExternal(link))
    return { href: link, target: '_blank', rel: 'noopener noreferrer' }
  return { to: link }
}
</script>
