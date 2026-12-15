<template>
  <div>
    <HomeHero v-if="heroSlides.length" :slides="heroSlides" />
    <HomeStats v-if="stats.length" :items="stats" />
    <HomeAbout v-if="about" :title="about.title" :text="about.text" :image="about.image" />
    <HomeCategories v-if="categories.length" :items="categories" />
    <HomeWhy v-if="whyItems.length" :items="whyItems" />
    <HomeSale v-if="saleProducts.length" :products="saleProducts" />
    <HomeOzon v-if="ozon" :title="ozon.title" :button-link="ozon.buttonLink" :cards="ozon.cards" />
    <HomeCollab
      v-if="collab"
      :title="collab.title"
      :text="collab.text"
      :button-link="collab.buttonLink"
      :image="collab.image"
      :perks="collab.perks"
      :products="collab.products"
    />
    <HomeProduction
      v-if="production"
      :title="production.title"
      :text="production.text"
      :image="production.image"
    />
    <HomeSocial v-if="social" :vk="social.vk" :instagram="social.instagram" />
    <HomeRequest v-if="showRequest" :background="requestBackground" />
    <HomePartners v-if="partners.length" :logos="partners" />
  </div>
</template>

<script setup>
import { marked } from 'marked'

const siteUrl = String(useRuntimeConfig().public.siteUrl || '').replace(/\/$/, '')

const { data } = await useFetch(siteUrl ? `${siteUrl}/api/home` : null, {
  key: 'home',
  query: {
    'populate[hero_slider][populate][background_image]': true,
    'populate[hero_slider][populate][product_item][populate][0]': 'small_image_for_cart',
    'populate[hero_slider][populate][product_item][populate][1]': 'products_categories',
    'populate[hero_info_number]': true,
    'populate[about_sec][populate]': '*',
    'populate[category_sec][populate][products_categories][populate]': '*',
    'populate[choice_sec][populate]': '*',
    'populate[sale_sec][populate][products_sale][populate][0]': 'small_image_for_cart',
    'populate[ozon_sec][populate]': '*',
    'populate[colab_sec][populate][section_link]': true,
    'populate[colab_sec][populate][colab_icon_item][populate]': '*',
    'populate[colab_sec][populate][product_colabs][populate][0]': 'small_image_for_cart',
    'populate[production_sec][populate]': '*',
    'populate[where_sec][populate]': '*',
    'populate[form_sec][populate]': '*',
    'populate[partners_sec][populate]': '*',
    'populate[Seo][populate]': '*',
  },
})

const home = computed(() => data.value?.data || {})

function mediaUrl(media) {
  const url = media?.url
  if (!url)
    return ''
  return url.startsWith('http') ? url : `${siteUrl}${url}`
}

function stripHtml(value) {
  return String(value || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
}

function richHtml(value) {
  const source = String(value || '').trim()
  if (!source)
    return ''
  return marked.parse(source, { async: false, gfm: true, breaks: true })
}

const monthAgo = new Date()
monthAgo.setMonth(monthAgo.getMonth() - 1)

function mapProduct(item) {
  if (!item?.slug)
    return null
  return {
    slug: item.slug,
    name: item.title || '',
    title: item.title || '',
    image: mediaUrl(item.small_image_for_cart),
    price: item.current_price_rub ?? null,
    oldPrice: item.old_price_rub || null,
    isNew: Boolean(item.publishedAt) && new Date(item.publishedAt) >= monthAgo,
    type: item.products_categories?.[0]?.title || '',
    to: `/product/${item.slug}`,
  }
}

const heroSlides = computed(() => {
  const list = home.value.hero_slider
  if (!Array.isArray(list))
    return []
  return list
    .map(slide => ({
      title: slide?.title || '',
      subtitle: slide?.subtitle || '',
      image: mediaUrl(slide?.background_image),
      alt: stripHtml(slide?.title),
      product: mapProduct(slide?.product_item),
    }))
    .filter(slide => slide.title || slide.subtitle || slide.image || slide.product)
})

const stats = computed(() => {
  const list = home.value.hero_info_number
  if (!Array.isArray(list))
    return []
  return list
    .filter(item => item?.value || item?.text)
    .map(item => ({
      value: item.value || '',
      label: item.text || '',
    }))
})

const about = computed(() => {
  const sec = home.value.about_sec
  if (!sec)
    return null
  const block = {
    title: sec.title || '',
    text: richHtml(sec.text),
    image: mediaUrl(sec.image),
  }
  if (!block.title && !block.text && !block.image)
    return null
  return block
})

const categories = computed(() => {
  const list = home.value.category_sec?.products_categories
  if (!Array.isArray(list))
    return []
  return list
    .filter(item => item?.title)
    .map(item => ({
      title: item.title,
      image: mediaUrl(item.image),
      to: item.slug ? `/categories/${item.slug}` : '',
    }))
})

const whyItems = computed(() => {
  const sec = home.value.choice_sec
  if (!sec)
    return []
  return [
    { num: '01', title: sec.title_1 || '', text: sec.text_1 || '', image: mediaUrl(sec.img_1) },
    { num: '02', title: sec.title_2 || '', text: sec.text_2 || '', image: mediaUrl(sec.img_2) },
    { num: '03', title: sec.titile_3 || '', text: sec.text_3 || '', image: mediaUrl(sec.img_3), flip: true },
    { num: '04', title: sec.title_4 || '', text: sec.text_4 || '', catalog: true, flip: true },
  ].filter(item => item.title || item.text || item.image)
})

const saleProducts = computed(() => {
  const list = home.value.sale_sec?.products_sale
  if (!Array.isArray(list))
    return []
  return list.map(mapProduct).filter(Boolean)
})

const ozon = computed(() => {
  const sec = home.value.ozon_sec
  if (!sec)
    return null
  const cards = [
    { image: mediaUrl(sec.img_1), link: sec.link_1 || '', text: '', variant: 'tall' },
    { image: mediaUrl(sec.img_2), link: sec.link_2 || '', text: String(sec.text_for_img_2 || '').trim(), variant: 'mid' },
    { image: mediaUrl(sec.img_3), link: sec.link_3 || '', text: String(sec.text_for_img_3 || '').trim(), variant: 'short' },
  ]
  const block = {
    title: sec.title_sec || '',
    buttonLink: sec.button_link || '',
    cards,
  }
  const hasCard = cards.some(card => card.image || card.link || card.text)
  if (!block.title && !block.buttonLink && !hasCard)
    return null
  return block
})

const collab = computed(() => {
  const sec = home.value.colab_sec
  if (!sec)
    return null
  const perks = (Array.isArray(sec.colab_icon_item) ? sec.colab_icon_item : [])
    .map(item => ({
      image: mediaUrl(item?.img),
      text: item?.text || '',
    }))
    .filter(item => item.image || item.text)
  const products = (Array.isArray(sec.product_colabs) ? sec.product_colabs : [])
    .map(mapProduct)
    .filter(Boolean)
  const block = {
    title: sec.title_sec || '',
    text: richHtml(sec.text),
    buttonLink: sec.button_link || '',
    image: mediaUrl(sec.section_link),
    perks,
    products,
  }
  if (!block.title && !block.text && !block.buttonLink && !block.image && !perks.length && !products.length)
    return null
  return block
})

const production = computed(() => {
  const sec = home.value.production_sec
  if (!sec)
    return null
  const block = {
    title: sec.title || '',
    text: sec.text || '',
    image: mediaUrl(sec.image),
  }
  if (!block.title && !block.text && !block.image)
    return null
  return block
})

const social = computed(() => {
  const sec = home.value.where_sec
  if (!sec)
    return null
  const vk = { href: sec.VK_link || '', image: mediaUrl(sec.VK_img) }
  const instagram = { href: sec.Instagram_link || '', image: mediaUrl(sec.instagram_img) }
  if (!vk.href && !vk.image && !instagram.href && !instagram.image)
    return null
  return { vk, instagram }
})

const showRequest = computed(() => Boolean(home.value.form_sec))

const requestBackground = computed(() => mediaUrl(home.value.form_sec?.background_image))

const partners = computed(() => {
  const list = home.value.partners_sec
  if (!Array.isArray(list))
    return []
  return list
    .map(item => ({
      src: mediaUrl(item?.logo),
      alt: item?.logo?.alternativeText || 'Партнёр',
    }))
    .filter(item => item.src)
})

useSeoMeta({
  title: () => home.value.Seo?.seo_title || undefined,
  description: () => home.value.Seo?.seo_description || undefined,
  keywords: () => home.value.Seo?.seo_keywords || undefined,
  robots: () => home.value.Seo?.robots || undefined,
  ogTitle: () => home.value.Seo?.og_title || undefined,
  ogDescription: () => home.value.Seo?.og_description || undefined,
  ogImage: () => mediaUrl(home.value.Seo?.og_image) || undefined,
  ogImageAlt: () => home.value.Seo?.og_image_alt || undefined,
  ogType: () => home.value.Seo?.og_type || undefined,
  ogUrl: () => home.value.Seo?.og_url || undefined,
  twitterCard: () => home.value.Seo?.twitter_card || undefined,
  twitterTitle: () => home.value.Seo?.twitter_title || undefined,
  twitterDescription: () => home.value.Seo?.twitter_description || undefined,
  twitterImage: () => mediaUrl(home.value.Seo?.twitter_image) || undefined,
})

useHead(() => {
  const seo = home.value.Seo
  if (!seo)
    return {}
  const link = seo.canonical_url ? [{ rel: 'canonical', href: seo.canonical_url }] : []
  const structured = seo.structured_data
  const script = structured
    ? [{ type: 'application/ld+json', innerHTML: typeof structured === 'string' ? structured : JSON.stringify(structured) }]
    : []
  return { link, script }
})
</script>
