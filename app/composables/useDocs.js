export async function useDocs() {
  const siteUrl = String(useRuntimeConfig().public.siteUrl || '').replace(/\/$/, '')

  const { data } = await useFetch(siteUrl ? `${siteUrl}/api/docs` : null, {
    key: 'docs',
    query: {
      sort: 'id:asc',
      pagination: { pageSize: 100 },
      'populate[Seo][populate]': '*',
    },
  })

  const docs = computed(() => {
    const list = data.value?.data
    return Array.isArray(list) ? list.filter(item => item?.slug) : []
  })

  return { data, docs, siteUrl }
}
