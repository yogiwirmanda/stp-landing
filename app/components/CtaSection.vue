<script setup lang="ts">
import { cta, whatsappHref } from '~/data/content'

const root = useTemplateRef<HTMLElement>('root')
useScrollReveal(root)
</script>

<template>
  <section id="contact" ref="root" aria-labelledby="contact-title" class="px-4 pb-24 sm:pb-32">
    <div class="glow mx-auto max-w-(--ui-container) overflow-hidden rounded-[2rem] bg-navy-950 px-6 py-20 text-center text-white sm:px-12">
      <h2 id="contact-title" data-reveal class="mx-auto max-w-2xl font-display text-3xl font-bold text-balance sm:text-4xl">
        {{ cta.headline }}
      </h2>
      <p data-reveal class="mx-auto mt-5 max-w-xl text-lg text-slate-200">
        {{ cta.text }}
      </p>
      <div class="mt-10">
        <UButton
          :to="whatsappHref"
          :target="whatsappHref.startsWith('#') ? undefined : '_blank'"
          external
          size="xl"
          icon="i-lucide-message-circle"
          class="rounded-full bg-white px-8 py-3.5 text-navy-950 hover:bg-slate-100 active:bg-slate-100"
        >
          {{ cta.button }}
        </UButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
.glow {
  position: relative;
  isolation: isolate;
}
.glow::before {
  content: '';
  position: absolute;
  inset: -50%;
  z-index: -1;
  background:
    radial-gradient(35% 35% at 38% 55%, rgb(36 80 230 / 0.75), transparent 70%),
    radial-gradient(30% 30% at 64% 60%, rgb(13 148 136 / 0.6), transparent 70%);
}
@media (prefers-reduced-motion: no-preference) {
  .glow::before {
    animation: drift 12s ease-in-out infinite alternate;
  }
}
@keyframes drift {
  from { transform: translate3d(-8%, -3%, 0) rotate(-6deg); }
  to { transform: translate3d(8%, 3%, 0) rotate(6deg); }
}
</style>
