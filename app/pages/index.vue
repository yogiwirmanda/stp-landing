<script setup lang="ts">
import { company, seo, site } from '~/data/content'

const url = site.url || 'https://example.com'

useSeoMeta({
  title: seo.title,
  description: seo.description,
  ogType: 'website',
  ogSiteName: company.name,
  ogTitle: seo.title,
  ogDescription: seo.description,
  ogUrl: site.url ? `${url}/` : undefined,
  ogImage: `${url}/og-image.png`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: seo.imageAlt,
  twitterCard: 'summary_large_image'
})

if (site.url) useHead({ link: [{ rel: 'canonical', href: `${url}/` }] })
</script>

<template>
  <div>
    <AppHeader />
    <main id="main">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WorkSection />
      <WhySection />
      <ProcessSection />
      <CtaSection />
    </main>
    <AppFooter />
  </div>
</template>
