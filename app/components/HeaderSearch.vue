<template>
  <div class="header-search" :class="{ 'is-open': open }">
    <div class="header-search__overlay" @click="close" />
    <form class="header-search__slot" @submit.prevent="submit">
      <input
        ref="field"
        v-model="query"
        type="search"
        placeholder="Поиск"
        aria-label="Поиск"
        @keydown.esc="close"
      >
      <button type="submit" class="header-search__go" aria-label="Начать поиск">
        <UiIcon name="search" :size="16" />
      </button>
    </form>
    <button
      type="button"
      class="header__icon"
      :aria-label="open ? 'Закрыть поиск' : 'Поиск'"
      :aria-expanded="open"
      @click="toggle"
    >
      <UiIcon :name="open ? 'close' : 'search'" :size="24" />
    </button>
  </div>
</template>

<script setup>
const open = ref(false)
const query = ref('')
const field = ref(null)
const router = useRouter()
const emit = defineEmits(['open'])

watch(open, (value) => emit('open', value))

function close() {
  open.value = false
}

async function toggle() {
  open.value = !open.value
  if (!open.value) return
  await nextTick()
  field.value?.focus()
}

function submit() {
  const value = query.value.trim()
  if (!value) {
    field.value?.focus()
    return
  }
  close()
  router.push({ path: '/categories', query: { q: value } })
}
</script>
