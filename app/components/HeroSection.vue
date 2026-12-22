<script setup lang="ts">
import { hero, whatsappHref } from '~/data/content'

const section = useTemplateRef<HTMLElement>('section')
const reduced = useReducedMotion()
const showScene = ref(false)
const progress = ref(0)
let trigger: { kill: () => void } | undefined
let unmounted = false
let cancel: (() => void) | undefined

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return !!gl
  } catch {
    return false
  }
}

onMounted(() => {
  // the 3D code loads after the headline is on screen
  onNuxtReady(() => {
    if (!unmounted && hasWebGL()) showScene.value = true
  })
  cancel = onFirstInteraction(async () => {
    if (reduced.value) return
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
    if (unmounted) return
    gsap.registerPlugin(ScrollTrigger)
    trigger = ScrollTrigger.create({
      trigger: section.value!,
      start: 'top top+=64',
      end: 'bottom top+=64',
      // the grid is complete while half of the hero is still on screen
      onUpdate: (self) => { progress.value = Math.min(1, self.progress * 2) }
    })
  })
})

onBeforeUnmount(() => {
  unmounted = true
  cancel?.()
  trigger?.kill()
})
</script>

<template>
  <section id="top" ref="section" class="hero relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-navy-950 text-white">
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 -z-10">
      <div
        v-if="showScene"
        class="scene absolute inset-0"
        :style="reduced ? undefined : { transform: `translate3d(0, ${progress * 24}%, 0)` }"
      >
        <LazyHeroScene :progress="progress" :still="reduced" />
      </div>
      <!-- keeps the text readable over the nodes -->
      <div class="shade absolute inset-0" />
    </div>

    <UContainer class="py-20">
      <div class="max-w-3xl">
        <h1 class="font-display text-4xl leading-[1.1] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          {{ hero.headline }}
        </h1>
        <p class="mt-6 max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl">
          {{ hero.subheadline }}
        </p>
        <div class="mt-10 flex flex-col gap-3 sm:flex-row">
          <UButton
            :to="whatsappHref"
            :target="whatsappHref.startsWith('#') ? undefined : '_blank'"
            external
            size="xl"
            icon="i-lucide-message-circle"
            class="justify-center rounded-full px-6"
          >
            {{ hero.primary }}
          </UButton>
          <UButton
            to="#services"
            external
            size="xl"
            color="neutral"
            variant="ghost"
            trailing-icon="i-lucide-arrow-down"
            class="justify-center rounded-full px-6 text-white ring ring-white/30 hover:bg-white/10 active:bg-white/10"
          >
            {{ hero.secondary }}
          </UButton>
        </div>
      </div>
    </UContainer>
  </section>
</template>

<style scoped>
/* also the fallback when WebGL is unavailable */
.hero {
  background-image:
    radial-gradient(60% 70% at 78% 42%, rgb(36 80 230 / 0.28), transparent 70%),
    radial-gradient(45% 55% at 62% 88%, rgb(20 184 166 / 0.18), transparent 70%);
}
.scene {
  animation: appear 1.2s ease both;
}
.shade {
  background: linear-gradient(90deg, rgb(7 13 36 / 0.85) 0%, rgb(7 13 36 / 0.5) 45%, transparent 70%);
}
@media (max-width: 1023px) {
  .shade {
    background: rgb(7 13 36 / 0.55);
  }
}
@keyframes appear {
  from { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .scene { animation: none; }
}
</style>
