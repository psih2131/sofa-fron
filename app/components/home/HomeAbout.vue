<template>
  <section v-if="title || text || image" class="about" id="about">
    <div class="container about__grid">
      <div
        class="about__copy"
        v-motion
        :initial="copyMotion.initial"
        :visibleOnce="copyMotion.visibleOnce"
      >
        <div v-if="title" class="about__heading">
          <h2>{{ title }}</h2>
          <span class="about__line" />
        </div>
        <div v-if="text" class="about__text" v-html="text" />
        <NuxtLink to="/about" class="btn btn--olive about__more about__more--desk">
          Узнать больше
          <UiIcon name="arrow" :size="32" />
        </NuxtLink>
      </div>
      <div
        v-if="image"
        class="about__photo"
        v-motion
        :initial="photoMotion.initial"
        :visibleOnce="photoMotion.visibleOnce"
      >
        <img :src="image" :alt="title">
      </div>
      <NuxtLink to="/about" class="btn btn--olive about__more about__more--mob">
        Узнать больше
        <UiIcon name="arrow" :size="32" />
      </NuxtLink>
    </div>
  </section>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: '',
  },
  text: {
    type: String,
    default: '',
  },
  image: {
    type: String,
    default: '',
  },
})

const copyMotion = useReveal()
const photoMotion = useReveal(160)
</script>
