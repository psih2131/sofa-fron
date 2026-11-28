import sale from '~/assets/images/sale.jpg'
import cat1 from '~/assets/images/cat-1.jpg'

export function useCart() {
  const items = useState('cart-items', () => [
    {
      id: 'klassik-1',
      slug: 'klassik',
      title: 'КЛАССИК ТУМБА',
      price: 3750,
      qty: 1,
      image: sale,
      color: '#C9B59A',
    },
    {
      id: 'klassik-2',
      slug: 'klassik',
      title: 'КЛАССИК ТУМБА',
      price: 3750,
      qty: 1,
      image: cat1,
      color: '#6B5344',
    },
  ])

  const count = computed(() => items.value.length)

  const total = computed(() => items.value.reduce((sum, item) => sum + item.price * item.qty, 0))

  function changeQty(id, delta) {
    const item = items.value.find(entry => entry.id === id)
    if (!item) return
    item.qty = Math.max(1, item.qty + delta)
  }

  function remove(id) {
    items.value = items.value.filter(entry => entry.id !== id)
  }

  function add(product) {
    items.value.push({
      id: `${product.slug}-${Date.now()}`,
      slug: product.slug,
      title: product.title,
      price: product.price,
      qty: 1,
      image: product.images?.[0] || product.image,
      color: product.color || '#C9B59A',
    })
  }

  return { items, count, total, changeQty, remove, add }
}
