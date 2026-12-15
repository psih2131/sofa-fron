<template>
  <section
    class="request"
    id="request"
    :style="background ? { backgroundImage: `url(${JSON.stringify(background)})` } : null"
    v-motion
    :initial="reveal.initial"
    :visibleOnce="reveal.visibleOnce"
  >
    <div class="container">
      <form class="request__card" @submit.prevent="submit">
        <h2>Оставить заявку</h2>

        <div class="request__fields">
          <input v-model="form.name" type="text" name="name" placeholder="Имя" required>
          <input v-model="form.phone" type="tel" name="phone" placeholder="Номер телефона" required>
          <input v-model="form.email" type="email" name="email" placeholder="E-mail" required>
        </div>

        <fieldset>
          <legend>Как с Вами связаться?</legend>
          <label v-for="option in options" :key="option.value">
            <input v-model="form.contact" type="radio" name="contact" :value="option.value">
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
            <span>
              Я даю согласие на обработку моих персональных данных в соответствии с
              <NuxtLink to="/documents/privacy" @click.stop>Политикой обработки персональных данных</NuxtLink>.
            </span>
          </label>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup>
defineProps({
  background: {
    type: String,
    default: '',
  },
})

const reveal = useReveal()
const { form, options, pending, errorText, submit } = useRequestForm()
</script>
