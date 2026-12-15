<template>
  <article class="product-card">
    <NuxtLink :to="`/product/${product.slug}`" class="product-card__photo">
      <span v-if="product.isNew || product.oldPrice" class="product-card__badges">
        <span v-if="product.isNew" class="product-card__badge product-card__badge--new">New</span>
        <span v-if="product.oldPrice" class="product-card__badge product-card__badge--sale">Sale</span>
      </span>
      <img v-if="product.image" :src="product.image" :alt="product.name">
      <span class="product-card__go" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M4 11h12" stroke="currentColor" stroke-width="1.4" />
          <path d="M12 6.5L16.5 11L12 15.5" stroke="currentColor" stroke-width="1.4" />
        </svg>
      </span>
    </NuxtLink>
    <h2 class="product-card__name">
      <NuxtLink :to="`/product/${product.slug}`">{{ product.name }}</NuxtLink>
    </h2>
    <p class="product-card__price" :class="{ 'product-card__price--sale': product.oldPrice }">
      <s v-if="product.oldPrice">{{ formatPrice(product.oldPrice) }}</s>
      <strong v-if="product.oldPrice">{{ formatPrice(product.price) }}</strong>
      <template v-else>{{ formatPrice(product.price) }}</template>
    </p>
    <button
      v-if="product.inStock === false"
      type="button"
      class="product-card__cart is-out"
      disabled
    >
      Нет в наличии
    </button>
    <button
      v-else
      type="button"
      class="product-card__cart"
      :class="{ 'is-added': added }"
      :aria-pressed="added"
      @click="add(product)"
    >
      {{ added ? 'Добавлено' : 'В корзину' }}
      <svg v-if="added" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 12.5L9.2 17L19 7" stroke="currentColor" stroke-width="1.6" />
      </svg>
    </button>
  </article>
</template>

<script setup>
import { formatPrice } from '~/utils/catalog'

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const { add, has } = useCart()
const added = computed(() => has(props.product))
</script>
