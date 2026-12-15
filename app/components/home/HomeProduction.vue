<template>
  <section
    v-if="title || text || image"
    class="production"
    id="production"
    :style="image ? { backgroundImage: `url(${JSON.stringify(image)})` } : null"
  >
    <div class="container production__inner">
      <div
        class="production__copy"
        v-motion
        :initial="copyMotion.initial"
        :visibleOnce="copyMotion.visibleOnce"
      >
        <h2 v-if="title">{{ title }}</h2>
        <div class="production__copy-btn-wrapper">
          <button type="button" class="btn btn--olive2" @click="openModal('contact')">Оставить заявку</button>
        </div>
      </div>
      <p
        v-if="text"
        class="production__text"
        v-motion
        :initial="textMotion.initial"
        :visibleOnce="textMotion.visibleOnce"
      >
        {{ text }}
      </p>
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

const { openModal } = useModalStore()
const copyMotion = useReveal()
const textMotion = useReveal(160)
</script>
