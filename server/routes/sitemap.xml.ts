import { site } from '../../app/data/content'

export default defineEventHandler((event) => {
  setHeader(event, 'content-type', 'application/xml')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${site.url || 'https://example.com'}/</loc></url>
</urlset>
`
})
