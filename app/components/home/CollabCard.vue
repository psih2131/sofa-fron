<template>
  <article class="collab-card">
    <NuxtLink :to="product.to" class="collab-card__photo">
      <img :src="product.image" :alt="product.title">
      <span class="collab-card__go" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M4 11h12" stroke="currentColor" stroke-width="1.4" />
          <path d="M12 6.5L16.5 11L12 15.5" stroke="currentColor" stroke-width="1.4" />
        </svg>
      </span>
    </NuxtLink>
    <div class="collab-card__body">
      <div>
        <h3>{{ product.title }}</h3>
        <p class="collab-card__price">{{ product.price }}</p>
      </div>
      <NuxtLink :to="product.to" class="btn btn--olive btn--wide">
        Подробнее
        <UiIcon name="arrow" :size="20" />
      </NuxtLink>
    </div>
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
