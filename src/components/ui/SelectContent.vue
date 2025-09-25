<template>
  <div
    v-if="isOpen"
    class="absolute mt-1 w-40 bg-white border rounded-lg shadow-lg z-50"
  >
    <slot />
  </div>
</template>

<script setup>
import { inject } from "vue"

const isOpen = inject("isOpen")
</script>
