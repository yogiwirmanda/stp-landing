<script setup lang="ts">
import { why } from '~/data/content'

const root = useTemplateRef<HTMLElement>('root')
useScrollReveal(root)
</script>

<template>
  <section id="why" ref="root" aria-labelledby="why-title" class="bg-slate-50 py-24 sm:py-32">
    <UContainer>
      <h2 id="why-title" data-reveal class="font-display text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
        {{ why.title }}
      </h2>
      <ul class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="item in why.items" :key="item.title" data-reveal class="rounded-3xl bg-white p-7 ring ring-slate-200">
          <UIcon :name="item.icon" class="size-8 text-teal-700" />
          <h3 class="mt-4 font-display text-lg font-semibold text-navy-950">
            {{ item.title }}
          </h3>
          <p class="mt-2 leading-relaxed text-slate-600">
            {{ item.text }}
          </p>
        </li>
      </ul>
    </UContainer>
  </section>
</template>
