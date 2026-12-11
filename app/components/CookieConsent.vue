<template>
  <Transition name="cookie">
    <aside v-if="visible" class="cookie" role="region" aria-label="Согласие на cookie">
      <div class="cookie__inner">
        <div class="cookie__copy">
          <p class="cookie__eyebrow">Конфиденциальность</p>
          <p class="cookie__text">
            Мы используем <NuxtLink to="/documents/cookies">cookies</NuxtLink>
            и обрабатываем персональные данные, чтобы сайт работал корректно и заявки доходили до нас.
            Продолжая пользоваться сайтом, вы соглашаетесь с
            <NuxtLink to="/documents/privacy">политикой конфиденциальности</NuxtLink>.
          </p>
        </div>
        <div class="cookie__actions">
          <button type="button" class="cookie__btn cookie__btn--decline" @click="dismiss">Отклонить</button>
          <button type="button" class="cookie__btn cookie__btn--accept" @click="dismiss">Принять</button>
        </div>
      </div>
    </aside>
  </Transition>
</template>

<script setup>
const visible = ref(false)
const storageKey = 'cookie-consent'

function dismiss() {
  sessionStorage.setItem(storageKey, '1')
  visible.value = false
}

onMounted(() => {
  if (sessionStorage.getItem(storageKey) !== '1')
    visible.value = true
})
</script>
