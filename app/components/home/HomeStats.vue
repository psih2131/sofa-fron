<template>
  <section class="stats" aria-label="О фабрике в цифрах">
    <div class="stats__row">
      <div
        v-for="(item, index) in items"
        :key="item.label"
        class="stats__item"
        v-motion
        :initial="motions[index].initial"
        :visibleOnce="motions[index].visibleOnce"
      >
        <p class="stats__value">{{ item.value }}</p>
        <p class="stats__label">{{ item.label }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
const items = [
  { value: '2007', label: 'год основания' },
  { value: '>15000', label: 'довольных клиентов' },
  { value: '>100', label: 'моделей в каталоге' },
]

const motions = items.map((_, index) => useReveal(index * 120))
</script>
