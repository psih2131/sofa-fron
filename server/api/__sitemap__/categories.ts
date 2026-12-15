import { defineSitemapEventHandler } from '#imports'

export default defineSitemapEventHandler(async () => {
    const siteUrl = String(useRuntimeConfig().public.siteUrl || '').replace(/\/$/, '')
    if (!siteUrl)
        return []

    const pageSize = 100
    const urls = []
    let page = 1
    let pageCount = 1

    while (page <= pageCount) {
        const response = await $fetch(`${siteUrl}/api/products-categories`, {
            query: {
                'fields[0]': 'slug',
                'fields[1]': 'updatedAt',
                'pagination[page]': page,
                'pagination[pageSize]': pageSize,
            },
        })
        const list = Array.isArray(response?.data) ? response.data : []
        pageCount = response?.meta?.pagination?.pageCount || 1

        for (const item of list) {
            if (!item?.slug)
                continue
            urls.push({
                loc: `/categories/${item.slug}`,
                lastmod: item.updatedAt,
                _sitemap: 'categories',
            })
        }

        page += 1
    }

    return urls
})
