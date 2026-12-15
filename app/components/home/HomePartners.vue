<template>
  <section
    v-if="logos.length"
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
const props = defineProps({
  logos: {
    type: Array,
    default: () => [],
  },
})

const reveal = useReveal()
const loop = [...props.logos, ...props.logos, ...props.logos, ...props.logos]
</script>
