<template>
  <div
    @click="selectValue(value)"
    class="px-3 py-2 cursor-pointer hover:bg-gray-100"
  >
    <slot />
  </div>
</template>

<script setup>
import { inject } from "vue"

defineProps({
  value: {
    type: String,
    required: true,
  },
})

const selectValue = inject("selectValue")
</script>
