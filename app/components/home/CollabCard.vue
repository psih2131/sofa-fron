<template>
  <article class="collab-card">
    <component :is="product.to ? Link : 'div'" :to="product.to || undefined" class="collab-card__photo">
      <img v-if="product.image" :src="product.image" :alt="product.title">
      <span class="collab-card__go" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M4 11h12" stroke="currentColor" stroke-width="1.4" />
          <path d="M12 6.5L16.5 11L12 15.5" stroke="currentColor" stroke-width="1.4" />
        </svg>
      </span>
    </component>
    <div class="collab-card__body">
      <div>
        <h3 v-if="product.title">{{ product.title }}</h3>
        <p v-if="product.price != null" class="collab-card__price">{{ formatPrice(product.price) }}</p>
      </div>
      <NuxtLink v-if="product.to" :to="product.to" class="btn btn--olive btn--wide">
        Подробнее
        <UiIcon name="arrow" :size="20" />
      </NuxtLink>
    </div>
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
