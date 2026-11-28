<template>
  <article class="also-card">
    <NuxtLink :to="`/product/${product.slug}`" class="also-card__photo">
      <img :src="product.image" :alt="product.name">
      <span class="also-card__go" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M4 11h12" stroke="currentColor" stroke-width="1.4" />
          <path d="M12 6.5L16.5 11L12 15.5" stroke="currentColor" stroke-width="1.4" />
        </svg>
      </span>
    </NuxtLink>
    <h3 class="also-card__name">
      <NuxtLink :to="`/product/${product.slug}`">{{ product.name }}</NuxtLink>
    </h3>
    <p class="also-card__price" :class="{ 'also-card__price--sale': product.oldPrice }">
      <s v-if="product.oldPrice">{{ product.oldPrice }}₽</s>
      <strong v-if="product.oldPrice">{{ product.price }}₽</strong>
      <template v-else>{{ product.price }}₽</template>
    </p>
    <button
      type="button"
      class="also-card__cart"
      :class="{ 'is-added': added }"
      :aria-pressed="added"
      @click="added = !added"
    >
      {{ added ? 'Добавлено' : 'В корзину' }}
      <svg v-if="added" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 12.5L9.2 17L19 7" stroke="currentColor" stroke-width="1.6" />
      </svg>
    </button>
  </article>
</template>

<script setup>
defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const added = ref(false)
</script>
