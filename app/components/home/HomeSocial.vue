<template>
  <section v-if="showVk || showInstagram" class="where" id="where">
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
          <component
            :is="linkTag(vk.href)"
            v-if="showVk"
            class="where__card"
            v-bind="linkAttrs(vk.href)"
            v-motion
            :initial="cardMotions[0].initial"
            :visibleOnce="cardMotions[0].visibleOnce"
          >
            <span class="where__info">
              <span class="where__name">ВКонтакте</span>
              <i />
            </span>
            <span v-if="vk.image" class="where__photo">
              <img :src="vk.image" alt="ВКонтакте">
            </span>
          </component>
          <component
            :is="linkTag(instagram.href)"
            v-if="showInstagram"
            class="where__card where__card--ig"
            v-bind="linkAttrs(instagram.href)"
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
            <span v-if="instagram.image" class="where__photo">
              <img :src="instagram.image" alt="Instagram">
            </span>
          </component>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  vk: {
    type: Object,
    default: () => ({ href: '', image: '' }),
  },
  instagram: {
    type: Object,
    default: () => ({ href: '', image: '' }),
  },
})

const titleMotion = useReveal()
const leadMotion = useReveal(100)
const cardMotions = [0, 1].map(index => useReveal(180 + index * 140))

const showVk = computed(() => Boolean(props.vk?.href || props.vk?.image))
const showInstagram = computed(() => Boolean(props.instagram?.href || props.instagram?.image))

function isExternal(link) {
  return /^https?:\/\//i.test(link || '')
}

const Link = resolveComponent('NuxtLink')

function linkTag(link) {
  if (!link)
    return 'div'
  return isExternal(link) ? 'a' : Link
}

function linkAttrs(link) {
  if (!link)
    return {}
  if (isExternal(link))
    return { href: link, target: '_blank', rel: 'noopener noreferrer' }
  return { to: link }
}
</script>
