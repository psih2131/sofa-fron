<template>
  <section v-if="items.length" class="stats" aria-label="О фабрике в цифрах">
    <div class="stats__row">
      <div
        v-for="(item, index) in items"
        :key="`${item.value}-${item.label}-${index}`"
        class="stats__item"
        v-motion
        :initial="motions[index].initial"
        :visibleOnce="motions[index].visibleOnce"
      >
        <p v-if="item.value" class="stats__value">{{ item.value }}</p>
        <p v-if="item.label" class="stats__label">{{ item.label }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
})

const motions = props.items.map((_, index) => useReveal(index * 120))
</script>
