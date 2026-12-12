const STORAGE_KEY = 'cart'

export function useCart() {
  const items = useState('cart', () => [])
  const loaded = useState('cart-loaded', () => false)

  const count = computed(() => items.value.length)
  const total = computed(() => items.value.reduce((sum, item) => sum + Number(item.total || 0), 0))

  function read() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      const list = raw ? JSON.parse(raw) : []
      return Array.isArray(list) ? list : []
    }
    catch {
      return []
    }
  }

  function save(list) {
    items.value = list
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  }

  function has(product) {
    const id = product?.id
    const slug = product?.slug
    return items.value.some(item => (id && item.id === id) || (slug && item.slug === slug))
  }

  function add(product) {
    if (!product?.slug || has(product))
      return
    const price = Number(product.price) || 0
    const qty = Math.max(1, Number(product.qty) || 1)
    save([
      ...items.value,
      {
        id: product.id || product.slug,
        slug: product.slug,
        title: product.title || product.name || '',
        qty,
        price,
        total: price * qty,
      },
    ])
  }

  function changeQty(slug, delta) {
    save(items.value.map((item) => {
      if (item.slug !== slug)
        return item
      const qty = Math.max(1, item.qty + delta)
      return { ...item, qty, total: item.price * qty }
    }))
  }

  function remove(slug) {
    save(items.value.filter(item => item.slug !== slug))
  }

  onMounted(() => {
    if (loaded.value)
      return
    loaded.value = true
    items.value = read()
  })

  return { items, count, total, has, add, changeQty, remove }
}
