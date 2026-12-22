<script setup lang="ts">
import { contact, footer, whatsappHref } from '~/data/content'

const details = [
  { key: 'whatsapp', icon: 'i-lucide-message-circle', href: contact.whatsapp ? whatsappHref : '' },
  { key: 'email', icon: 'i-lucide-mail', href: contact.email ? `mailto:${contact.email}` : '' },
  { key: 'address', icon: 'i-lucide-map-pin', href: '' },
  { key: 'hours', icon: 'i-lucide-clock', href: '' }
] as const
</script>

<template>
  <footer class="bg-navy-950 py-14 text-slate-300">
    <UContainer>
      <AppLogo />
      <dl class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="item in details" :key="item.key">
          <dt class="flex items-center gap-2 font-display text-sm font-semibold text-white">
            <UIcon :name="item.icon" class="size-4 text-teal-300" />
            {{ footer.labels[item.key] }}
          </dt>
          <dd class="mt-2 break-words">
            <a v-if="item.href" :href="item.href" class="hover:text-white hover:underline">{{ contact[item.key] }}</a>
            <template v-else>{{ contact[item.key] || footer.placeholders[item.key] }}</template>
          </dd>
        </div>
      </dl>
      <p class="mt-12 border-t border-white/10 pt-6 text-sm text-slate-400">
        {{ footer.line }}
      </p>
    </UContainer>
  </footer>
</template>
