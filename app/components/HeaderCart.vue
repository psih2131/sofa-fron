<template>
  <NuxtLink to="/cart" class="header-cart header__icon" :aria-label="`Корзина, ${count}`">
    <UiIcon name="cart" :size="24" />
    <span class="header-cart__count">{{ count }}</span>
  </NuxtLink>
</template>

<script setup>
const { count } = useCart()
</script>
