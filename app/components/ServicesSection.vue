<script setup lang="ts">
import { services } from '~/data/content'

const root = useTemplateRef<HTMLElement>('root')
useScrollReveal(root)

// the card leans towards the pointer; CSS ignores this for touch and reduced motion
function tilt(event: PointerEvent) {
  const card = event.currentTarget as HTMLElement
  const box = card.getBoundingClientRect()
  card.style.setProperty('--tilt-x', `${((event.clientY - box.top) / box.height - 0.5) * -8}deg`)
  card.style.setProperty('--tilt-y', `${((event.clientX - box.left) / box.width - 0.5) * 8}deg`)
}

function reset(event: PointerEvent) {
  const card = event.currentTarget as HTMLElement
  card.style.removeProperty('--tilt-x')
  card.style.removeProperty('--tilt-y')
}
</script>

<template>
  <section id="services" ref="root" aria-labelledby="services-title" class="bg-slate-50 py-24 sm:py-32">
    <UContainer>
      <h2 id="services-title" data-reveal class="font-display text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
        {{ services.title }}
      </h2>
      <ul class="mt-12 grid gap-6 md:grid-cols-2">
        <li v-for="service in services.items" :key="service.title" data-reveal>
          <article class="card h-full rounded-3xl bg-white p-8 ring ring-slate-200 sm:p-10" @pointermove="tilt" @pointerleave="reset">
            <span class="grid size-14 place-items-center rounded-2xl bg-electric-50 text-electric-700">
              <UIcon :name="service.icon" class="size-7" />
            </span>
            <h3 class="mt-6 font-display text-xl font-semibold text-navy-950 sm:text-2xl">
              {{ service.title }}
            </h3>
            <p class="mt-3 text-lg leading-relaxed text-slate-600">
              {{ service.text }}
            </p>
          </article>
        </li>
      </ul>
    </UContainer>
  </section>
</template>

<style scoped>
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .card {
    transition: transform 0.2s ease-out, box-shadow 0.2s ease-out;
  }
  .card:hover {
    transform: perspective(900px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg)) translateY(-4px);
    box-shadow: 0 24px 48px -24px rgb(11 20 50 / 0.3);
  }
}
</style>
