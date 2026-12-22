<script setup lang="ts">
import { process as content } from '~/data/content'

const root = useTemplateRef<HTMLElement>('root')
useScrollReveal(root)

let revert: (() => void) | undefined
let unmounted = false
let cancel: (() => void) | undefined

onMounted(() => {
  cancel = onFirstInteraction(async () => {
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
    if (unmounted || !root.value) return
    gsap.registerPlugin(ScrollTrigger)

    // without this the line is simply drawn in full
    const media = gsap.matchMedia(root.value)
    media.add({
      across: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
      down: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)'
    }, (context) => {
      const axis = context.conditions?.across ? 'scaleX' : 'scaleY'
      gsap.fromTo('.line-fill', { [axis]: 0 }, {
        [axis]: 1,
        ease: 'none',
        scrollTrigger: { trigger: '.steps', start: 'top 80%', end: 'bottom 55%', scrub: 0.5 }
      })
    })
    revert = () => media.revert()
  })
})

onBeforeUnmount(() => {
  unmounted = true
  cancel?.()
  revert?.()
})
</script>

<template>
  <section id="process" ref="root" aria-labelledby="process-title" class="py-24 sm:py-32">
    <UContainer>
      <h2 id="process-title" data-reveal class="font-display text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
        {{ content.title }}
      </h2>
      <div class="steps relative mt-14">
        <div aria-hidden="true" class="absolute top-6 bottom-6 left-6 w-0.5 -translate-x-1/2 bg-slate-200 lg:top-6 lg:right-[12.5%] lg:bottom-auto lg:left-[12.5%] lg:h-0.5 lg:w-auto lg:translate-x-0 lg:-translate-y-1/2">
          <div class="line-fill size-full origin-top-left bg-gradient-to-b from-electric-600 to-teal-500 lg:bg-gradient-to-r" />
        </div>
        <ol class="relative grid gap-10 lg:grid-cols-4 lg:gap-6">
          <li v-for="(step, index) in content.steps" :key="step.title" class="flex gap-5 lg:flex-col lg:items-center lg:text-center">
            <span aria-hidden="true" class="grid size-12 shrink-0 place-items-center rounded-full bg-navy-950 font-display font-bold text-white ring-8 ring-white">
              {{ index + 1 }}
            </span>
            <div data-reveal class="pt-2 lg:pt-0">
              <h3 class="font-display text-lg font-semibold text-navy-950">
                {{ step.title }}
              </h3>
              <p class="mt-1.5 leading-relaxed text-slate-600">
                {{ step.text }}
              </p>
            </div>
          </li>
        </ol>
      </div>
    </UContainer>
  </section>
</template>
