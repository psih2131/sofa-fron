<template>
  <section
    class="partners"
    aria-label="Партнёры"
    v-motion
    :initial="reveal.initial"
    :visibleOnce="reveal.visibleOnce"
  >
    <div class="marquee marquee--partners">
      <div class="marquee__track">
        <img
          v-for="(logo, index) in loop"
          :key="index"
          :src="logo.src"
          :alt="logo.alt"
        >
      </div>
    </div>
  </section>
</template>

<script setup>
import p1 from '~/assets/images/partner-1.png'
import p2 from '~/assets/images/partner-2.png'
import p3 from '~/assets/images/partner-3.png'
import p4 from '~/assets/images/partner-4.png'
import p5 from '~/assets/images/partner-5.png'

const logos = [
  { src: p1, alt: 'Партнёр' },
  { src: p2, alt: 'Партнёр' },
  { src: p3, alt: 'Партнёр' },
  { src: p4, alt: 'Партнёр' },
  { src: p5, alt: 'Партнёр' },
]

const reveal = useReveal()
const loop = [...logos, ...logos, ...logos, ...logos]
</script>
