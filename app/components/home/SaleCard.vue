<template>
  <article class="sale-card">
    <component :is="product.slug ? Link : 'div'" :to="product.slug ? `/product/${product.slug}` : undefined" class="sale-card__photo">
      <span v-if="product.isNew || product.oldPrice" class="product-card__badges">
        <span v-if="product.isNew" class="product-card__badge product-card__badge--new">New</span>
        <span v-if="product.oldPrice" class="product-card__badge product-card__badge--sale">Sale</span>
      </span>
      <img v-if="product.image" :src="product.image" :alt="product.name">
      <span class="sale-card__go" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M4 11h12" stroke="currentColor" stroke-width="1.4" />
          <path d="M12 6.5L16.5 11L12 15.5" stroke="currentColor" stroke-width="1.4" />
        </svg>
      </span>
    </component>
    <h3 v-if="product.name" class="sale-card__name">
      <NuxtLink v-if="product.slug" :to="`/product/${product.slug}`">{{ product.name }}</NuxtLink>
      <template v-else>{{ product.name }}</template>
    </h3>
    <p v-if="product.price != null" class="sale-card__price" :class="{ 'sale-card__price--sale': product.oldPrice }">
      <s v-if="product.oldPrice">{{ formatPrice(product.oldPrice) }}</s>
      <strong v-if="product.oldPrice">{{ formatPrice(product.price) }}</strong>
      <template v-else>{{ formatPrice(product.price) }}</template>
    </p>
    <NuxtLink v-if="product.slug" :to="`/product/${product.slug}`" class="sale-card__more">Подробнее</NuxtLink>
  </article>
</template>

<script setup>
import { formatPrice } from '~/utils/catalog'

const Link = resolveComponent('NuxtLink')

defineProps({
  product: {
    type: Object,
    required: true,
  },
})
</script>
