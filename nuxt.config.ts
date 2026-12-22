import { contact, seo, site } from './app/data/content'

if (!contact.whatsapp) console.warn('[content] contact.whatsapp is empty: the WhatsApp buttons only scroll to the contact section.')
if (!site.url) console.warn('[content] site.url is empty: sitemap and social image use a placeholder domain.')

export default defineNuxtConfig({
  modules: ['@nuxt/ui', '@nuxt/image', '@tresjs/nuxt'],
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },
  app: {
    head: {
      htmlAttrs: { lang: seo.lang },
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', sizes: '32x32', href: '/favicon.ico' }
      ],
      meta: [{ name: 'theme-color', content: '#070d24' }]
    }
  },
  // the design has one fixed look: dark hero, light sections
  ui: { colorMode: false },
  tres: { devtools: false },
  // self-hosted; the kiosk draws its printed text with these families too
  fonts: {
    families: [
      { name: 'Sora', provider: 'google', weights: [600, 700, 800], styles: ['normal'], subsets: ['latin'], global: true },
      { name: 'DM Sans', provider: 'google', weights: [400, 500, 700], styles: ['normal'], subsets: ['latin'], global: true }
    ]
  },
  // inline SVG, so icons are already in the generated HTML
  icon: { mode: 'svg', clientBundle: { scan: true } },
  image: { format: ['webp'] },
  nitro: { prerender: { routes: ['/', '/sitemap.xml', '/robots.txt'] } },
  vite: {
    // one shared copy of Three.js for the hero and the kiosk
    resolve: { dedupe: ['three'] }
  }
})
