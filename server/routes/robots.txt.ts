import { site } from '../../app/data/content'

export default defineEventHandler((event) => {
  setHeader(event, 'content-type', 'text/plain')
  return `User-agent: *\nAllow: /\n${site.url ? `\nSitemap: ${site.url}/sitemap.xml\n` : ''}`
})
