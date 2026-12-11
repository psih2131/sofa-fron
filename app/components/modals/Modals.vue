<template>
  <Transition name="modal">
    <div v-if="modalName" class="modal-shade" @click="closeModal">
      <div class="modal-window" @click.stop>
        <button type="button" class="modal-close" aria-label="Закрыть" @click="closeModal">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.5" />
          </svg>
        </button>
        <ModalRequest v-if="modalName === 'request'" />
        <ModalOrder v-if="modalName === 'order'" />
        <ModalContact v-if="modalName === 'contact'" />
        <ModalThanks v-if="modalName === 'thanks'" />
      </div>
    </div>
  </Transition>
</template>

<script setup>
import ModalRequest from './ModalRequest.vue'
import ModalOrder from './ModalOrder.vue'
import ModalContact from './ModalContact.vue'
import ModalThanks from './ModalThanks.vue'

const modal = useModalStore()
const { modalName } = storeToRefs(modal)
const { closeModal } = modal

function onKeydown(event) {
  if (event.key === 'Escape')
    closeModal()
}

watch(modalName, (name) => {
  if (!import.meta.client)
    return

  document.body.style.overflow = name ? 'hidden' : ''
})

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>
