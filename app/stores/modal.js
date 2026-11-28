export const useModalStore = defineStore('modal', () => {
  const modalName = ref('')

  function openModal(name) {
    modalName.value = name
  }

  function closeModal() {
    modalName.value = ''
  }

  return { modalName, openModal, closeModal }
})
