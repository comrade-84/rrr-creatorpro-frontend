<template>
  <div
    @click="toggle"
    class="flex items-center justify-between px-3 py-2 border rounded-lg bg-white shadow-sm cursor-pointer hover:border-gray-400 transition"
  >
    <slot />
  </div>
</template>

<script setup>
import { inject } from "vue"

const toggle = inject("toggleSelect")
</script>
