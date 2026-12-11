<template>
  <section class="about" id="about">
    <div class="container about__grid">
      <div
        class="about__copy"
        v-motion
        :initial="copyMotion.initial"
        :visibleOnce="copyMotion.visibleOnce"
      >
        <div class="about__heading">
          <h2>О НАС</h2>
          <span class="about__line" />
        </div>
        <p>
          Мы создаём мебель с 2007 года, объединяя современные технологии, проверенные материалы и внимание к каждой детали. За это время мы помогли обустроить тысячи домов, квартир и офисов по всей России.
        </p>
        <p>
          На собственном производстве следим за каждым этапом: от выбора материалов и фурнитуры до сборки и упаковки. В каталоге больше ста моделей для гостиной, спальни, кухни и других комнат. Делаем мебель, которая остаётся удобной и выглядит аккуратно каждый день.
        </p>
        <NuxtLink to="/about" class="btn btn--olive about__more about__more--desk">
          Узнать больше
          <UiIcon name="arrow" :size="32" />
        </NuxtLink>
      </div>
      <div
        class="about__photo"
        v-motion
        :initial="photoMotion.initial"
        :visibleOnce="photoMotion.visibleOnce"
      >
        <img src="~/assets/images/about-home.jpg" alt="Производство мебели Виктория">
      </div>
      <NuxtLink to="/about" class="btn btn--olive about__more about__more--mob">
        Узнать больше
        <UiIcon name="arrow" :size="32" />
      </NuxtLink>
    </div>
  </section>
</template>

<script setup>
const copyMotion = useReveal()
const photoMotion = useReveal(160)
</script>
