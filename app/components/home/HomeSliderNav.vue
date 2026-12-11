<template>
  <div class="slider-nav">
    <button type="button" class="slider-nav__arrow slider-nav__arrow--prev" aria-label="Предыдущие" @click="$emit('slide', -1)">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M7 4.5L12.5 10L7 15.5" stroke="currentColor" stroke-width="1.4" />
      </svg>
    </button>
    <div class="slider-nav__pagination" :class="pager"></div>
    <button type="button" class="slider-nav__arrow slider-nav__arrow--next" aria-label="Следующие" @click="$emit('slide', 1)">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M7 4.5L12.5 10L7 15.5" stroke="currentColor" stroke-width="1.4" />
      </svg>
    </button>
  </div>
</template>

<script setup>
defineProps({
  pager: {
    type: String,
    required: true,
  },
})

defineEmits(['slide'])
</script>
