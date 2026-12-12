export function useRequestForm() {
  const { openModal } = useModalStore()
  const siteUrl = String(useRuntimeConfig().public.siteUrl || '').replace(/\/$/, '')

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

  const pending = ref(false)
  const errorText = ref('')

  async function submit() {
    if (pending.value || !siteUrl)
      return

    pending.value = true
    errorText.value = ''
    const contact = options.find(option => option.value === form.contact)

    try {
      await $fetch(`${siteUrl}/api/requests`, {
        method: 'POST',
        body: {
          data: {
            name: form.name,
            phone: form.phone,
            email: form.email,
            type_connect: contact?.label || form.contact,
          },
        },
      })
      openModal('thanks')
    }
    catch {
      errorText.value = 'Не удалось отправить заявку. Попробуйте ещё раз.'
    }
    finally {
      pending.value = false
    }
  }

  return { form, options, pending, errorText, submit }
}
