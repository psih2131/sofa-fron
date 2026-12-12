<template>
  <form class="request__card modal-request modal-order" @submit.prevent="submit" @click.stop>
    <h2>Оформить заявку</h2>

    <table class="order-table">
      <thead>
        <tr>
          <th>Товар</th>
          <th>Кол-во</th>
          <th>Цена</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in pageItems" :key="item.slug">
          <td>{{ item.title }}</td>
          <td>{{ item.qty }} шт.</td>
          <td>{{ formatPrice(item.total) }}</td>
        </tr>
      </tbody>
    </table>

    <nav v-if="pageCount > 1" class="order-pager" aria-label="Страницы товаров">
      <button type="button" :disabled="page === 1" @click="page -= 1">Назад</button>
      <span>{{ String(page).padStart(2, '0') }} / {{ String(pageCount).padStart(2, '0') }}</span>
      <button type="button" :disabled="page === pageCount" @click="page += 1">Дальше</button>
    </nav>

    <div class="request__fields">
      <input v-model="form.name" type="text" name="name" placeholder="Имя" required>
      <input v-model="form.phone" type="tel" name="phone" placeholder="Номер телефона" required>
      <input v-model="form.email" type="email" name="email" placeholder="E-mail" required>
    </div>

    <fieldset>
      <legend>Как с Вами связаться?</legend>
      <label v-for="option in options" :key="option.value">
        <input v-model="form.contact" type="radio" name="order-contact" :value="option.value">
        <UiIcon name="check" :size="21" :checked="form.contact === option.value" />
        <span>{{ option.label }}</span>
      </label>
    </fieldset>

    <p v-if="errorText" class="order-error">{{ errorText }}</p>

    <div class="request__submit">
      <button type="submit" class="btn btn--dark" :disabled="pending">Свяжитесь со мной</button>
      <label class="request__consent">
        <input v-model="form.consent" type="checkbox" required>
        <UiIcon name="check" :size="20" :checked="form.consent" />
        <span>Я даю согласие на обработку моих персональных данных в соответствии с Политикой обработки персональных данных.</span>
      </label>
    </div>
  </form>
</template>

<script setup>
import { formatPrice } from '~/utils/catalog'

const { openModal } = useModalStore()
const { items, total } = useCart()
const siteUrl = String(useRuntimeConfig().public.siteUrl || '').replace(/\/$/, '')

const slugs = items.value.map(item => item.slug).filter(Boolean)
const query = {
  'pagination[pageSize]': 100,
  'fields[0]': 'slug',
  'fields[1]': 'article',
}
slugs.forEach((slug, index) => {
  query[`filters[slug][$in][${index}]`] = slug
})

const { data } = await useFetch(siteUrl && slugs.length ? `${siteUrl}/api/products` : null, {
  key: `order-products-${slugs.join(',')}`,
  query,
})

const products = computed(() => {
  const list = Array.isArray(data.value?.data) ? data.value.data : []
  return items.value.map((item) => {
    const remote = list.find(entry => entry.slug === item.slug)
    return {
      ...item,
      article: remote?.article ?? null,
      productId: remote?.documentId || remote?.id || item.id,
    }
  })
})

const page = ref(1)
const perPage = 3
const pageCount = computed(() => Math.max(1, Math.ceil(products.value.length / perPage)))
const pageItems = computed(() => {
  const start = (page.value - 1) * perPage
  return products.value.slice(start, start + perPage)
})

watch(pageCount, (count) => {
  if (page.value > count)
    page.value = count
})

const form = reactive({
  name: '',
  phone: '',
  email: '',
  contact: 'call',
  consent: true,
})

const options = [
  { value: 'call', label: 'Позвоните мне' },
  { value: 'telegram', label: 'Telegram' },
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'max', label: 'MAX' },
]

const pending = ref(false)
const errorText = ref('')

async function submit() {
  if (pending.value || !siteUrl)
    return
  pending.value = true
  errorText.value = ''
  const contact = options.find(option => option.value === form.contact)
  try {
    await $fetch(`${siteUrl}/api/orders`, {
      method: 'POST',
      body: {
        data: {
          name: form.name,
          phone: form.phone,
          email: form.email,
          type_connect: contact?.label || form.contact,
          total_price: String(total.value),
          order_info: products.value.map(item => ({
            id: item.productId,
            article: item.article,
            slug: item.slug,
            title: item.title,
            qty: item.qty,
            price: item.price,
            total: item.total,
          })),
        },
      },
    })
    openModal('thanks')
  }
  catch {
    errorText.value = 'Не удалось отправить заявку. Попробуйте ещё раз.'
  }
  finally {
    pending.value = false
  }
}
</script>
