import { defineSitemapEventHandler } from '#imports'

export default defineSitemapEventHandler(() => {
    return [
        { loc: '/', _sitemap: 'pages' },
        { loc: '/about', _sitemap: 'pages' },
        { loc: '/where', _sitemap: 'pages' },
        { loc: '/categories', _sitemap: 'pages' },
        { loc: '/categories/sale', _sitemap: 'pages' },
        { loc: '/categories/novinki', _sitemap: 'pages' },
        { loc: '/categories/all', _sitemap: 'pages' },
    ]
})
