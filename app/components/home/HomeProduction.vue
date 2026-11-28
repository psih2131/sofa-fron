<template>
  <section class="production" id="production">
    <div class="container production__inner">
      <div class="production__copy">
        <h2>Своё производство&nbsp;- гарантия качества и сроков</h2>
        <div class="production__copy-btn-wrapper">
          <button type="button" class="btn btn--olive2" @click="openModal('contact')">Оставить заявку</button>
        </div>

      </div>
      <p class="production__text">
        Контролируем качество мебели на каждом этапе. Сертификаты на мебель и надёжная упаковка гарантируют безопасность и соответствие стандартам.
      </p>
    </div>
  </section>
</template>


<script setup>
const { openModal } = useModalStore()
</script>