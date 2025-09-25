<template>
  <span class="text-gray-700">
    {{ displayValue }}
  </span>
</template>

<script setup>
import { inject, computed } from "vue"

const selectedValue = inject("selectedValue")
const placeholder = defineProps({
  placeholder: {
    type: String,
    default: "Select...",
  },
})

const displayValue = computed(() =>
  selectedValue.value ? selectedValue.value : placeholder.placeholder
)
</script>
