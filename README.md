# Solusi Teknologi Profesional landing page

Nuxt 4, Nuxt UI, TresJS and GSAP, built as a static site. The spec is `landing-page-spec.md`.

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # static site in .output/public, upload that folder to the host
npm run typecheck
```

## Before publishing

All text and settings are in `app/data/content.ts`.

- `contact`: WhatsApp number, email, address, hours. Without a number, the WhatsApp buttons only scroll to the contact section.
- `site.url`: the domain, used by the sitemap, canonical link and social image.
- `work.projects`: put screenshots in `public/images/` and set `image` and `alt`. Remove personal data first.

Placeholders still to replace: the logo (`app/components/AppLogo.vue`, `public/favicon.*`), brand colours
(`app/assets/css/main.css`), the social image (`public/og-image.png`) and the kiosk still image
(`public/images/bank-sampah-kiosk.png`, rendered from the 3D model).

`three` is pinned to 0.160.0, the version the kiosk was built with. The hero and the kiosk share it.
