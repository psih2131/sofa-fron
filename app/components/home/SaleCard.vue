<template>
  <article class="sale-card">
    <NuxtLink :to="`/product/${product.slug}`" class="sale-card__photo">
      <img :src="product.image" :alt="product.name">
      <span class="sale-card__go" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M4 11h12" stroke="currentColor" stroke-width="1.4" />
          <path d="M12 6.5L16.5 11L12 15.5" stroke="currentColor" stroke-width="1.4" />
        </svg>
      </span>
    </NuxtLink>
    <h3 class="sale-card__name">
      <NuxtLink :to="`/product/${product.slug}`">{{ product.name }}</NuxtLink>
    </h3>
    <p class="sale-card__price" :class="{ 'sale-card__price--sale': product.oldPrice }">
      <s v-if="product.oldPrice">{{ product.oldPrice }}₽</s>
      <strong v-if="product.oldPrice">{{ product.price }}₽</strong>
      <template v-else>{{ product.price }}₽</template>
    </p>
    <NuxtLink :to="`/product/${product.slug}`" class="sale-card__more">Подробнее</NuxtLink>
  </article>
</template>

<script setup>
defineProps({
  product: {
    type: Object,
    required: true,
  },
})
</script>
