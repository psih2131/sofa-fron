<template>
  <section class="where" id="where">
    <div class="container">
      <h2
        class="sec-title sec-title--center"
        v-motion
        :initial="titleMotion.initial"
        :visibleOnce="titleMotion.visibleOnce"
      >ГДЕ НАС НАЙТИ</h2>
      <div class="where__grid">
        <div
          class="where__lead"
          v-motion
          :initial="leadMotion.initial"
          :visibleOnce="leadMotion.visibleOnce"
        >
          <h3>Мы в соц сетях</h3>
          <p>Следите за нашими акциями и обновлениями</p>
        </div>
        <div class="where__links">
          <a
            class="where__card"
            href="https://vk.com"
            target="_blank"
            rel="noopener noreferrer"
            v-motion
            :initial="cardMotions[0].initial"
            :visibleOnce="cardMotions[0].visibleOnce"
          >
            <span class="where__info">
              <span class="where__name">ВКонтакте</span>
              <i />
            </span>
            <span class="where__photo">
              <img src="~/assets/images/vk-img.jpg" alt="ВКонтакте">
            </span>
          </a>
          <a
            class="where__card where__card--ig"
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            v-motion
            :initial="cardMotions[1].initial"
            :visibleOnce="cardMotions[1].visibleOnce"
          >
            <span class="where__info">
              <span class="where__name">Instagram</span>
              <span class="where__note">
                <i />
                <small>*Сервис компании Meta, деятельность которой признана экстремистской и запрещена в России</small>
              </span>
            </span>
            <span class="where__photo">
              <img src="~/assets/images/instagram-img.jpg" alt="Instagram">
            </span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const titleMotion = useReveal()
const leadMotion = useReveal(100)
const cardMotions = [0, 1].map(index => useReveal(180 + index * 140))
</script>
