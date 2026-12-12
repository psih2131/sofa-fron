<template>
  <div class="cart-page">
    <div class="container">
      <nav
        class="crumbs"
        aria-label="Хлебные крошки"
        v-motion
        :initial="crumbsMotion.initial"
        :visibleOnce="crumbsMotion.visibleOnce"
      >
        <NuxtLink to="/">Главная /</NuxtLink>
        <span>Корзина</span>
      </nav>
      <div
        class="cart-page__title"
        v-motion
        :initial="titleMotion.initial"
        :visibleOnce="titleMotion.visibleOnce"
      >
        <h1>КОРЗИНА</h1>
        <span>({{ count }})</span>
      </div>

      <p
        v-if="!items.length"
        class="cart-page__empty"
        v-motion
        :initial="emptyMotion.initial"
        :visibleOnce="emptyMotion.visibleOnce"
      >
        В корзине пока ничего нет.
        <NuxtLink to="/categories">Перейти в каталог</NuxtLink>
      </p>

      <article
        v-for="(item, index) in rows"
        :key="item.slug"
        class="cart-item"
        v-motion
        :initial="itemMotions[Math.min(index, itemMotions.length - 1)].initial"
        :visibleOnce="itemMotions[Math.min(index, itemMotions.length - 1)].visibleOnce"
      >
        <NuxtLink :to="`/product/${item.slug}`" class="cart-item__media">
          <img v-if="item.image" class="cart-item__photo" :src="item.image" :alt="item.title">
          <span class="cart-item__go" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M4 11h12" stroke="currentColor" stroke-width="1.4" />
              <path d="M12 6.5L16.5 11L12 15.5" stroke="currentColor" stroke-width="1.4" />
            </svg>
          </span>
        </NuxtLink>
        <div class="cart-item__body">
          <div class="cart-item__top">
            <div>
              <h2>
                <NuxtLink :to="`/product/${item.slug}`">{{ item.title }}</NuxtLink>
              </h2>
              <p v-if="item.article" class="cart-item__sku">{{ item.article }}</p>
            </div>
            <p class="cart-item__sum" :class="{ 'is-sale': item.oldPrice }">
              <s v-if="item.oldPrice">{{ formatPrice(item.oldPrice * item.qty) }}</s>
              <strong v-if="item.oldPrice">{{ formatPrice(item.total) }}</strong>
              <template v-else>{{ formatPrice(item.total) }}</template>
            </p>
          </div>
          <div class="cart-item__bottom">
            <div class="cart-qty">
              <button type="button" aria-label="Меньше" @click="changeQty(item.slug, -1)">-</button>
              <span>{{ item.qty }}</span>
              <button type="button" aria-label="Больше" @click="changeQty(item.slug, 1)">+</button>
            </div>
            <button type="button" class="cart-item__remove" aria-label="Удалить из корзины" @click="remove(item.slug)">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M17 8H23C23 7.20435 22.6839 6.44129 22.1213 5.87868C21.5587 5.31607 20.7956 5 20 5C19.2044 5 18.4413 5.31607 17.8787 5.87868C17.3161 6.44129 17 7.20435 17 8ZM15 8C15 6.67392 15.5268 5.40215 16.4645 4.46447C17.4021 3.52678 18.6739 3 20 3C21.3261 3 22.5979 3.52678 23.5355 4.46447C24.4732 5.40215 25 6.67392 25 8H35C35.2652 8 35.5196 8.10536 35.7071 8.29289C35.8946 8.48043 36 8.73478 36 9C36 9.26522 35.8946 9.51957 35.7071 9.70711C35.5196 9.89464 35.2652 10 35 10H32.892L30.504 30.688C30.3352 32.1504 29.6347 33.4997 28.5357 34.4791C27.4368 35.4586 26.0161 35.9999 24.544 36H15.456C13.9839 35.9999 12.5632 35.4586 11.4643 34.4791C10.3653 33.4997 9.6648 32.1504 9.496 30.688L7.108 10H5C4.73478 10 4.48043 9.89464 4.29289 9.70711C4.10536 9.51957 4 9.26522 4 9C4 8.73478 4.10536 8.48043 4.29289 8.29289C4.48043 8.10536 4.73478 8 5 8H15ZM11.482 30.46C11.5949 31.4348 12.0621 32.3341 12.7948 32.9868C13.5276 33.6395 14.4747 34.0001 15.456 34H24.544C25.5253 34.0001 26.4724 33.6395 27.2052 32.9868C27.9379 32.3341 28.4051 31.4348 28.518 30.46L30.878 10H9.122L11.482 30.46ZM17 15C17.2652 15 17.5196 15.1054 17.7071 15.2929C17.8946 15.4804 18 15.7348 18 16V28C18 28.2652 17.8946 28.5196 17.7071 28.7071C17.5196 28.8946 17.2652 29 17 29C16.7348 29 16.4804 28.8946 16.2929 28.7071C16.1054 28.5196 16 28.2652 16 28V16C16 15.7348 16.1054 15.4804 16.2929 15.2929C16.4804 15.1054 16.7348 15 17 15ZM24 16C24 15.7348 23.8946 15.4804 23.7071 15.2929C23.5196 15.1054 23.2652 15 23 15C22.7348 15 22.4804 15.1054 22.2929 15.2929C22.1054 15.4804 22 15.7348 22 16V28C22 28.2652 22.1054 28.5196 22.2929 28.7071C22.4804 28.8946 22.7348 29 23 29C23.2652 29 23.5196 28.8946 23.7071 28.7071C23.8946 28.5196 24 28.2652 24 28V16Z" fill="black"/>
              </svg>
            </button>
          </div>
        </div>
      </article>

      <template v-if="items.length">
        <div
          class="cart-total"
          v-motion
          :initial="totalMotion.initial"
          :visibleOnce="totalMotion.visibleOnce"
        >
          <p>ИТОГО:</p>
          <p>{{ formatPrice(total) }}</p>
        </div>
        <button
          type="button"
          class="cart-submit"
          v-motion
          :initial="submitMotion.initial"
          :visibleOnce="submitMotion.visibleOnce"
          @click="openModal('order')"
        >
          Оформить заявку
          <span class="cart-submit__arrow" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M4 11h12" stroke="currentColor" stroke-width="1.4" />
              <path d="M12 6.5L16.5 11L12 15.5" stroke="currentColor" stroke-width="1.4" />
            </svg>
          </span>
        </button>
      </template>
    </div>
  </div>
</template>

<script setup>
import { formatPrice } from '~/utils/catalog'

const crumbsMotion = useReveal()
const titleMotion = useReveal(80)
const emptyMotion = useReveal(80)
const itemMotions = Array.from({ length: 8 }, (_, index) => useReveal(100 + index * 80))
const totalMotion = useReveal(160)
const submitMotion = useReveal(240)

const { items, count, total, changeQty, remove } = useCart()
const { openModal } = useModalStore()
const siteUrl = String(useRuntimeConfig().public.siteUrl || '').replace(/\/$/, '')
const slugs = computed(() => items.value.map(item => item.slug).filter(Boolean))

const query = computed(() => {
  const params = {
    'pagination[pageSize]': 100,
    'populate[0]': 'small_image_for_cart',
  }
  slugs.value.forEach((slug, index) => {
    params[`filters[slug][$in][${index}]`] = slug
  })
  return params
})

const { data } = await useFetch(() => {
  if (!siteUrl || !slugs.value.length)
    return null
  return `${siteUrl}/api/products`
}, {
  key: 'cart-products',
  query,
  watch: [slugs],
})

function mediaUrl(media) {
  const url = media?.url
  if (!url)
    return ''
  return url.startsWith('http') ? url : `${siteUrl}${url}`
}

const rows = computed(() => {
  const list = Array.isArray(data.value?.data) ? data.value.data : []
  return items.value.map((item) => {
    const remote = list.find(entry => entry.slug === item.slug)
    return {
      ...item,
      image: mediaUrl(remote?.small_image_for_cart),
      article: remote?.article || '',
      oldPrice: remote?.old_price_rub || null,
    }
  })
})
</script>
