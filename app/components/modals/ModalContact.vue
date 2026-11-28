<template>
  <form class="request__card modal-request" @submit.prevent="submit" @click.stop>
    <h2>Оставить заявку</h2>

    <div class="request__fields">
      <input v-model="form.name" type="text" name="name" placeholder="Имя" required>
      <input v-model="form.phone" type="tel" name="phone" placeholder="Номер телефона" required>
      <input v-model="form.email" type="email" name="email" placeholder="E-mail" required>
    </div>

    <fieldset>
      <legend>Как с Вами связаться?</legend>
      <label v-for="option in options" :key="option.value">
        <input v-model="form.contact" type="radio" name="contact-method" :value="option.value">
        <UiIcon name="check" :size="30" :checked="form.contact === option.value" />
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

function submit() {
  openModal('thanks')
}
</script>
