<template>
  <form class="request__card modal-request modal-order" @submit.prevent="openModal('thanks')" @click.stop>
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
        <tr v-for="item in items" :key="item.name">
          <td>{{ item.name }}</td>
          <td>{{ item.qty }} шт.</td>
          <td>{{ item.price }}</td>
        </tr>
      </tbody>
    </table>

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

    <div class="request__submit">
      <button type="submit" class="btn btn--dark">Свяжитесь со мной</button>
      <label class="request__consent">
        <input v-model="form.consent" type="checkbox" required>
        <UiIcon name="check" :size="20" :checked="form.consent" />
        <span>Я даю согласие на обработку моих персональных данных в соответствии с Политикой обработки персональных данных.</span>
      </label>
    </div>
  </form>
</template>

<script setup>
const { openModal } = useModalStore()

const items = [
  { name: 'Классик тумба', qty: 1, price: '3 750 ₽' },
  { name: 'НЕО-2', qty: 2, price: '24 600 ₽' },
  { name: 'Тумба', qty: 1, price: '10 500 ₽' },
]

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
</script>
