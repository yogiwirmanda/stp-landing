# Landing Page Spec: Solusi Teknologi Profesional

Version 0.2, 22 December 2026. Adds the bank sampah kiosk 3D model (section 4.3).

## 1. Goal

A single-page company landing page that shows what we build and gets visitors to contact us.

- **Audience:** schools, communities, farmers and businesses that need a website or web application.
- **Primary action:** Free Consultation / Chat on WhatsApp.
- **Secondary action:** See Our Services.

**Out of scope:** CCTV and network services (still plans), blog, CMS, user login.

## 2. Tech stack

| Area | Choice |
| --- | --- |
| Framework | Nuxt (Vue 3, TypeScript), static generation |
| UI | Nuxt UI with Tailwind CSS |
| 3D hero | Three.js through TresJS (`@tresjs/nuxt`, `@tresjs/cientos`) |
| 3D kiosk | Plain Three.js in a ready-made Vue component (section 4.3) |
| Scroll and UI animation | GSAP with ScrollTrigger |
| Images | `@nuxt/image` |

Use the current stable versions and lock them in the lockfile. The kiosk was built and tested with `three@0.160.0`; if TresJS needs a newer version, install one shared version and check the kiosk's lighting again.

## 3. Visual direction (proposed)

- Dark navy hero, light sections below.
- Accent colours: electric blue and teal.
- Large headlines, generous spacing, rounded cards.
- Replace these with the company logo colours if they exist.

## 4. 3D and animation

### 4.1 Hero scene: "connected system"

A slowly rotating network of glowing nodes and lines around a central core. It stands for separate tasks joined into one system.

- Low-poly geometry and instanced meshes; no downloaded models needed.
- About 150 nodes on desktop, 60 on mobile.
- Camera shifts slightly with the pointer.
- On scroll, nodes gather into a flat grid as the hero leaves the screen.
- Canvas sits behind the text and does not block clicks.

### 4.2 Section animation

| Section | Effect |
| --- | --- |
| About | Text fades and slides up |
| Services | Cards tilt in 3D on hover (CSS transform) |
| Our work: bank sampah | Interactive 3D kiosk (section 4.3) |
| Our work: other projects | Cards reveal one by one; screenshot shown in a tilted device frame |
| How we work | A line draws through the four steps on scroll |
| Contact | Gentle gradient movement behind the button |

Only the hero and the bank sampah kiosk use WebGL. Everything else uses CSS or GSAP.

### 4.3 Bank sampah kiosk model

A 3D model of the real machine: a printed casing with a recessed black touchscreen, standing on a green trolley scale with casters. It is built in code, so there is no model file to download.

**Files**

| File | Put it in |
| --- | --- |
| `WasteBankKiosk.client.vue` | `app/components/` |
| `kioskModel.ts` | `app/utils/three/` |

**Setup**

```bash
npm install three@0.160.0
npm install -D @types/three@0.160.0
```

```vue
<WasteBankKiosk>
  <template #fallback>
    <img src="/images/bank-sampah-kiosk.webp" alt="Bank sampah kiosk with touchscreen and scale">
  </template>
</WasteBankKiosk>
```

**Behaviour**

- Three.js downloads only when the section is within 300 px of the screen (about 170 KB gzipped, shared with the hero).
- The kiosk sways slowly until the visitor drags it. Turn this off with `:sway="false"`.
- Dragging sideways rotates it. The mouse wheel and vertical swipes keep scrolling the page.
- The background is transparent, so it takes the colour of the section.
- Load the Sora and DM Sans fonts on the page, because the printed text uses them.

**Changing the model**

- Sizes are in the `S` object at the top of `createKioskModel()`, in metres.
- Printed artwork and the screen are canvas drawings: `headTex`, `bandTex`, `lowerTex` and `screenTex`. Replace them with image textures when the original print files arrive.

**Estimated from one front photo:** overall size, sides, back, depth and screen menu.

### 4.4 Performance and accessibility rules

- Load 3D client-side only and lazily: the hero after the headline is visible, the kiosk when it is near the screen.
- Show a static gradient or image if WebGL is unavailable.
- With `prefers-reduced-motion`, show a still frame and skip scroll effects.
- Cap pixel ratio at 1.5.
- Pause each 3D scene when it is off screen or the tab is hidden, so the two never render together unless both are visible.
- All text is real HTML, never drawn inside the canvas.

## 5. Page structure and copy

### 5.1 Navigation

Sticky bar: logo, About, Services, Our Work, How We Work, Contact, and a "Free Consultation" button. Collapses to a menu on mobile.

### 5.2 Hero

- **Headline:** Professional Technology Solutions for Your Business
- **Subheadline:** Solusi Teknologi Profesional builds company profile websites and web applications for schools, communities and businesses, so daily work gets simpler.
- **Buttons:** Free Consultation, See Our Services

### 5.3 About us

Solusi Teknologi Profesional is an IT solutions company that helps businesses use technology with confidence. From your online presence to the systems behind your daily work, we study what you need and recommend what fits your budget.

One partner, one point of contact, for your website and your application.

### 5.4 Services

1. **Company profile website:** Make a strong first impression online. We design fast, mobile-friendly websites that present your business, services and contacts clearly.
2. **Custom web applications:** Still handling work on paper or in scattered spreadsheets? We build a system around the way your team works.

### 5.5 Our work

**Featured project: Bank sampah.** Two columns on desktop: 3D kiosk on one side, text on the other. On mobile, the kiosk sits above the text.

- **Title:** Bank sampah (waste bank) kiosk and system
- **Text:** A touchscreen kiosk with a built-in scale. Weigh the waste, record the deposit and keep member balances in one system.
- **Client:** Graha Sembrani

The other projects follow as cards.

| Project | Description | Asset needed |
| --- | --- | --- |
| School registration system | Students register online, and school staff manage applicant data in one place. | Screenshot |
| Cattle estrus monitoring system | Track each cow's estrus cycle, so farmers can plan insemination at the right time. | Screenshot (copy to be confirmed) |
| Mindful Self-Compassion training website | Indonesian-language training with short lessons, guided meditations, articles and reflection questionnaires. Link: https://mindfulself-compassion.id/ | Screenshot |

Remove or blur personal data in all screenshots.

### 5.6 Why choose us

- **Solutions that fit:** recommendations based on your needs and budget.
- **One partner:** website and application handled by the same team.
- **Clear communication:** you know the scope and cost before work starts.
- **Support after handover:** we help when you have questions or problems.

### 5.7 How we work

1. **Consult:** you tell us your needs.
2. **Analyze and propose:** we review your requirements and send a quotation.
3. **Build:** we do the work on the agreed schedule.
4. **Hand over and support:** we show you how to use it and stay available.

### 5.8 Closing call to action

- **Headline:** Ready to upgrade your business technology?
- **Text:** Tell us what you need. We will help you choose the right solution.
- **Button:** Chat on WhatsApp

### 5.9 Footer

WhatsApp `[number]`, email `[email]`, address `[address]`, hours `[hours]`.

Footer line: Solusi Teknologi Profesional. Websites and web applications.

## 6. Components

```
app/
  pages/index.vue
  components/
    AppHeader.vue
    HeroSection.vue
    HeroScene.client.vue
    AboutSection.vue
    ServicesSection.vue
    WorkSection.vue
    WasteBankKiosk.client.vue   (provided)
    WhySection.vue
    ProcessSection.vue
    CtaSection.vue
    AppFooter.vue
  composables/
    useReducedMotion.ts
    useScrollReveal.ts
  utils/
    three/
      kioskModel.ts             (provided)
  data/
    content.ts
```

Keep all copy in `data/content.ts`, so a Bahasa Indonesia version is easy to add.

## 7. SEO

- **Page title:** Solusi Teknologi Profesional | Website and Application Development
- **Meta description:** Company profile websites and web applications, from school registration to waste bank systems. Contact Solusi Teknologi Profesional for a consultation.
- Add Open Graph image, sitemap and favicon.

## 8. Acceptance criteria

- [ ] Layout works from 360 px to 1920 px wide.
- [ ] Lighthouse mobile: Performance 85+, Accessibility 95+, SEO 95+.
- [ ] Hero animation stays smooth (target 50+ fps) on a mid-range phone.
- [ ] The kiosk loads only when near the screen, and dragging it does not block page scrolling on a phone.
- [ ] Page is fully readable and usable without WebGL.
- [ ] Reduced-motion setting is respected.
- [ ] WhatsApp buttons open a chat with the correct number.

## 9. Open items

- Logo and brand colours.
- Contact details and domain name.
- Cattle estrus, school registration and MSC screenshots.
- Kiosk: original print design, a side photo, real measurements and a screenshot of the real menu.
- Kiosk: still image for the fallback.
- Confirm the bank sampah text matches what the system does.
- Graha Sembrani's permission to show their name and logo.
- Confirm the free consultation and after-handover support.
- Decide the language: English, Bahasa Indonesia or both.
