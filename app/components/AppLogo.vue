<script setup lang="ts">
import { company } from '~/data/content'
</script>

<template>
  <!-- placeholder mark until the company logo arrives -->
  <span class="flex items-center gap-2.5">
    <svg viewBox="0 0 32 32" class="size-8 shrink-0" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#2450e6" />
      <path d="M16 16 8 9M16 16l9-5M16 16l-3 10" stroke="#fff" stroke-width="1.6" />
      <circle cx="16" cy="16" r="4" fill="#fff" />
      <circle cx="8" cy="9" r="2.6" fill="#5eead4" />
      <circle cx="25" cy="11" r="2.6" fill="#5eead4" />
      <circle cx="13" cy="26" r="2.6" fill="#5eead4" />
    </svg>
    <span class="font-display text-sm leading-tight font-bold text-white">
      <span class="block">{{ company.nameLines[0] }}</span>
      <span class="block">{{ company.nameLines[1] }}</span>
    </span>
  </span>
</template>
