<script setup lang="ts">
import { work } from '~/data/content'

const root = useTemplateRef<HTMLElement>('root')
useScrollReveal(root)

// The kiosk must be mounted fresh, not hydrated: it reads its template ref in onMounted.
const hydrated = ref(false)
onMounted(() => onNuxtReady(() => { hydrated.value = true }))
</script>

<template>
  <section id="work" ref="root" aria-labelledby="work-title" class="py-24 sm:py-32">
    <UContainer>
      <h2 id="work-title" data-reveal class="font-display text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
        {{ work.title }}
      </h2>

      <article class="mt-12 grid items-center gap-8 rounded-3xl bg-slate-50 p-4 ring ring-slate-200 sm:p-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <div class="kiosk-frame">
            <LazyWasteBankKiosk v-if="hydrated">
              <template #fallback>
                <NuxtImg src="/images/bank-sampah-kiosk.png" :alt="work.featured.imageAlt" class="size-full object-contain" sizes="360px md:600px" loading="lazy" />
              </template>
            </LazyWasteBankKiosk>
            <NuxtImg v-else src="/images/bank-sampah-kiosk.png" :alt="work.featured.imageAlt" class="size-full object-contain" sizes="360px md:600px" loading="lazy" />
          </div>
          <p class="mt-2 text-center text-sm text-slate-600" aria-hidden="true">
            {{ work.featured.hint }}
          </p>
        </div>
        <div data-reveal class="px-2 pb-4 sm:px-0 sm:pb-0 lg:pr-4">
          <h3 class="font-display text-2xl font-bold text-balance text-navy-950 sm:text-3xl">
            {{ work.featured.title }}
          </h3>
          <p class="mt-4 text-lg leading-relaxed text-slate-600">
            {{ work.featured.text }}
          </p>
          <dl v-if="work.featured.client" class="mt-6 flex gap-2 text-base">
            <dt class="text-slate-600">{{ work.featured.clientLabel }}:</dt>
            <dd class="font-semibold text-navy-950">{{ work.featured.client }}</dd>
          </dl>
        </div>
      </article>

      <ul class="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <li v-for="project in work.projects" :key="project.title" data-reveal>
          <article class="flex h-full flex-col overflow-hidden rounded-3xl bg-white ring ring-slate-200">
            <div class="stage overflow-hidden bg-gradient-to-br from-navy-900 to-electric-900 px-6 pt-8">
              <!-- same height as the laptop, with the lower part of the phone out of view -->
              <div v-if="project.device === 'phone'" class="relative aspect-[16/10]">
                <div class="absolute inset-x-0 top-0 mx-auto w-[48%]">
                  <div class="device rounded-[1.75rem] border border-white/25 bg-slate-800 p-1.5 shadow-2xl">
                    <div class="overflow-hidden rounded-[1.4rem] bg-[#1a1c1b]">
                      <div aria-hidden="true" class="flex justify-center py-1.5">
                        <span class="h-3 w-1/3 rounded-full bg-black" />
                      </div>
                      <NuxtImg :src="project.image" :alt="project.alt" class="block w-full" width="480" height="777" loading="lazy" />
                    </div>
                  </div>
                </div>
              </div>
              <div v-else class="device rounded-t-xl border border-b-0 border-white/20 bg-slate-800 p-1.5 pb-0 shadow-2xl">
                <div class="aspect-[16/10] overflow-hidden rounded-t-lg bg-slate-100">
                  <NuxtImg
                    v-if="project.image"
                    :src="project.image"
                    :alt="project.alt"
                    class="size-full object-cover object-top"
                    width="640"
                    height="400"
                    loading="lazy"
                  />
                  <div v-else class="grid size-full place-content-center justify-items-center gap-2 text-slate-600">
                    <UIcon :name="project.icon" class="size-10 text-electric-600" />
                    <span class="text-sm">{{ work.placeholder }}</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="flex grow flex-col p-6">
              <h3 class="font-display text-lg font-semibold text-navy-950">
                {{ project.title }}
              </h3>
              <p class="mt-2 leading-relaxed text-slate-600">
                {{ project.text }}
              </p>
              <div v-if="project.links.length" class="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-4">
                <a
                  v-for="link in project.links"
                  :key="link.label"
                  :href="link.url"
                  target="_blank"
                  rel="noopener"
                  class="inline-flex items-center gap-1.5 font-semibold text-electric-700 hover:underline"
                >
                  {{ link.label }}<span class="sr-only">: {{ project.title }}</span>
                  <UIcon name="i-lucide-arrow-up-right" class="size-4" />
                </a>
              </div>
            </div>
          </article>
        </li>
      </ul>
    </UContainer>
  </section>
</template>

<style scoped>
/* same height as the kiosk component, so nothing jumps when it mounts */
.kiosk-frame {
  height: clamp(420px, 70vh, 640px);
}
.stage {
  perspective: 900px;
}
.device {
  transform: rotateX(8deg) rotateY(-12deg);
  transform-origin: bottom center;
}
@media (prefers-reduced-motion: no-preference) {
  .device {
    transition: transform 0.4s ease;
  }
  article:hover .device {
    transform: rotateX(2deg) rotateY(-3deg);
  }
}
</style>
