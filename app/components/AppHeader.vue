<script setup lang="ts">
import { nav, whatsappHref } from '~/data/content'

const open = ref(false)
const close = () => { open.value = false }
const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') close() }

onMounted(() => addEventListener('keydown', onKey))
onBeforeUnmount(() => removeEventListener('keydown', onKey))
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-white/10 bg-navy-950/90 backdrop-blur">
    <a href="#main" class="sr-only rounded bg-white px-3 py-2 text-navy-950 focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10">
      {{ nav.skip }}
    </a>
    <UContainer class="flex h-16 items-center justify-between gap-4">
      <a href="#top" :aria-label="nav.home" class="rounded-md" @click="close">
        <AppLogo />
      </a>

      <nav aria-label="Main" class="hidden items-center gap-7 lg:flex">
        <a v-for="link in nav.links" :key="link.href" :href="link.href" class="text-sm font-medium text-slate-300 transition-colors hover:text-white">
          {{ link.label }}
        </a>
      </nav>

      <div class="flex items-center gap-2">
        <UButton
          :to="whatsappHref"
          :target="whatsappHref.startsWith('#') ? undefined : '_blank'"
          external
          class="hidden rounded-full px-4 sm:inline-flex"
        >
          {{ nav.cta }}
        </UButton>
        <UButton
          :icon="open ? 'i-lucide-x' : 'i-lucide-menu'"
          :aria-label="open ? nav.menuClose : nav.menuOpen"
          :aria-expanded="open"
          aria-controls="mobile-menu"
          color="neutral"
          variant="ghost"
          size="xl"
          class="text-white hover:bg-white/10 active:bg-white/10 lg:hidden"
          @click="open = !open"
        />
      </div>
    </UContainer>

    <nav v-show="open" id="mobile-menu" aria-label="Menu" class="border-t border-white/10 lg:hidden">
      <UContainer class="flex flex-col py-3">
        <a v-for="link in nav.links" :key="link.href" :href="link.href" class="py-3 text-base font-medium text-slate-200" @click="close">
          {{ link.label }}
        </a>
        <UButton
          :to="whatsappHref"
          :target="whatsappHref.startsWith('#') ? undefined : '_blank'"
          external
          block
          size="lg"
          class="mt-2 rounded-full sm:hidden"
          @click="close"
        >
          {{ nav.cta }}
        </UButton>
      </UContainer>
    </nav>
  </header>
</template>
