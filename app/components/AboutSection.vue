<script setup lang="ts">
import { about } from '~/data/content'

const root = useTemplateRef<HTMLElement>('root')
useScrollReveal(root)
</script>

<template>
  <section id="about" ref="root" aria-labelledby="about-title" class="py-24 sm:py-32">
    <UContainer class="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
      <h2 id="about-title" data-reveal class="font-display text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
        {{ about.title }}
      </h2>
      <div class="space-y-8">
        <p v-for="paragraph in about.paragraphs" :key="paragraph" data-reveal class="text-xl leading-relaxed text-slate-700 sm:text-2xl">
          {{ paragraph }}
        </p>
        <p data-reveal class="border-l-4 border-teal-500 pl-5 font-display text-lg font-semibold text-navy-950">
          {{ about.highlight }}
        </p>
      </div>
    </UContainer>
  </section>
</template>
