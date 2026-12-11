import cat1 from '~/assets/images/cat-1.jpg'
import cat2 from '~/assets/images/cat-2.jpg'
import cat3 from '~/assets/images/cat-3.jpg'
import cat4 from '~/assets/images/cat-4.jpg'
import hero1 from '~/assets/images/hero-1.jpg'
import hero2 from '~/assets/images/hero-2.jpg'
import hero3 from '~/assets/images/hero-3.jpg'
import sale from '~/assets/images/sale.jpg'
import colab from '~/assets/images/colab-main.jpg'
import pr1 from '~/assets/images/pr-1.jpg'
import pr2 from '~/assets/images/pr-2.jpg'
import pr3 from '~/assets/images/pr-3.jpg'
import pr4 from '~/assets/images/pr-4.jpg'
import pr5 from '~/assets/images/pr-5.jpg'
import pr6 from '~/assets/images/pr-6.jpg'

const productPhotos = [pr1, pr2, pr3, pr4, pr5, pr6]

export const catalogLinks = [
  { slug: 'all', label: 'ВСЕ', title: 'Каталог', headline: 'Каталог', image: hero1 },
  { slug: 'novinki', label: 'НОВИНКИ', title: 'Новинки', headline: 'Новинки\nсезона', image: hero1 },
  { slug: 'sale', label: 'РАСПРОДАЖА', title: 'Распродажа', headline: 'Распродажа\nсо склада', image: sale },
  { slug: 'gostinaya', label: 'МЕБЕЛЬ ДЛЯ ГОСТИНОЙ', title: 'Мебель для гостиной', headline: 'Гостиная\nдля тёплого дома', image: cat1 },
  { slug: 'spalnya', label: 'МЕБЕЛЬ ДЛЯ СПАЛЬНИ', title: 'Мебель для спальни', headline: 'Спальня\nдля тихого отдыха', image: cat2 },
  { slug: 'brooklyn', label: 'НАБОР МОДУЛЬНОЙ МЕБЕЛИ «БРУКЛИН»', title: 'Набор модульной мебели «БРУКЛИН»', headline: 'Модули\n«Бруклин»', image: hero2 },
  { slug: 'unity', label: 'НАБОР МОДУЛЬНОЙ МЕБЕЛИ «ЮНИТИ»', title: 'Набор модульной мебели «Юнити»', headline: 'Модули\n«Юнити»', image: hero3 },
  { slug: 'rabota', label: 'МЕБЕЛЬ ДЛЯ РАБОТЫ\nИ УЧЁБЫ', title: 'Работа и учёба', headline: 'Для работы\nи учёбы', image: cat4 },
  { slug: 'prihozhaya', label: 'МЕБЕЛЬ ДЛЯ ПРИХОЖЕЙ', title: 'Мебель для прихожей', headline: 'Прихожая\nс первого шага', image: cat3 },
  { slug: 'collab', label: 'КОЛЛАБОРАЦИЯ', title: 'Коллаборация', headline: 'Коллаборация \nc  Виктория & Дом Макраме', image: colab },
]

export const categoryBoard = [
  { slug: 'gostinaya', title: 'Мебель для гостиной', image: cat1, size: 'narrow' },
  { slug: 'spalnya', title: 'Мебель для спальни', image: cat2, size: 'wide' },
  { slug: 'brooklyn', title: 'Набор модульной мебели «БРУКЛИН»', image: hero2, banner: true },
  { slug: 'prihozhaya', title: 'Мебель для прихожей', image: cat3, size: 'wide', label: 'top' },
  { slug: 'rabota', title: 'Работа и учёба', image: cat4, size: 'narrow' },
  { slug: 'brooklyn', title: 'Набор модульной мебели «БРУКЛИН»', image: hero3, banner: true, tone: 'olive' },
]

const productDescription = {
  lead: 'Элегантный журнальный стол — стильный и функциональный предмет мебели для современной гостиной, сочетающий в себе практичность и изысканный дизайн.',
  advantagesTitle: 'Практические преимущества:',
  advantages: [
    'Компактность и мобильность',
    'Легкость в уходе',
    'Долговечность материалов',
    'Вместительность при небольших размерах',
    'Возможность использования в разных зонах гостиной',
  ],
  outro: 'Не упустите возможность сделать ваш интерьер более функциональным и уютным с нашей мебелью!',
}

const productSpecs = [
  'Корпус',
  'ЛДСП 16 мм',
  'Фасад',
  'ЛДСП 16 мм',
  'Кромка',
  'ПВХ 0,4 мм',
  'Фурнитура',
  'Шариковые направляющие',
  'Габариты (ВхГхШ)',
  '520 × 530 × 330 мм',
  'Вес',
  '18 кг',
]

const gallery = productPhotos

export const showcaseProduct = {
  slug: 'klassik',
  name: 'Тумба',
  title: 'КЛАССИК ТУМБА',
  shortName: 'Классик',
  price: 3750,
  oldPrice: 5200,
  sku: '7832665',
  categorySlug: 'gostinaya',
  categoryTitle: 'Мебель для гостиной',
  type: 'Журнальный стол',
  image: sale,
  images: gallery,
  colors: ['#C9B59A', '#6B5344', '#E4D3C1'],
  description: productDescription,
  specs: productSpecs,
}

export const products = [
  {
    id: 1,
    slug: showcaseProduct.slug,
    name: showcaseProduct.name,
    price: showcaseProduct.price,
    image: pr1,
    isNew: true,
  },
  ...Array.from({ length: 11 }, (_, index) => ({
    id: index + 2,
    slug: `tumba-${index + 2}`,
    name: 'Тумба',
    price: 12000,
    oldPrice: index < 2 ? 15000 : undefined,
    isNew: index < 1 || (index >= 2 && index < 4),
    image: productPhotos[(index + 1) % productPhotos.length],
  })),
]

export const relatedProducts = [
  { slug: 'krovat-1', name: 'Кровать', price: 3750, image: cat2 },
  { slug: 'krovat-2', name: 'Кровать', price: 3750, image: hero2 },
  { slug: 'krovat-3', name: 'Кровать', price: 3750, image: hero3 },
  { slug: 'krovat-4', name: 'Кровать', price: 3750, image: cat3 },
  { slug: 'krovat-5', name: 'Кровать', price: 3750, image: cat4 },
]

export function findCategory(slug) {
  return catalogLinks.find(item => item.slug === slug)
}

export function findProduct(slug) {
  if (slug === showcaseProduct.slug) return showcaseProduct

  const related = relatedProducts.find(item => item.slug === slug)
  const listed = products.find(item => item.slug === slug)
  const source = related || listed
  if (!source) return null

  return {
    ...showcaseProduct,
    slug: source.slug,
    name: source.name,
    title: source.name.toUpperCase(),
    shortName: source.name,
    price: source.price,
    oldPrice: source.oldPrice,
    image: source.image,
    images: productPhotos,
  }
}

export function formatPrice(value) {
  return `${Number(value).toLocaleString('ru-RU')}₽`
}
