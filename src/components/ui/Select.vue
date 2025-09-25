<template>
  <div class="relative inline-block" ref="selectRef">
    <slot />
  </div>
</template>

<script setup>
import { ref, provide, onMounted, onBeforeUnmount } from "vue"

const isOpen = ref(false)
const selectedValue = ref("")

// toggle dropdown
const toggleSelect = () => {
  isOpen.value = !isOpen.value
}

// set value
const selectValue = (value) => {
  selectedValue.value = value
  isOpen.value = false
}

// close dropdown when clicking outside
const selectRef = ref(null)

const handleClickOutside = (event) => {
  if (selectRef.value && !selectRef.value.contains(event.target)) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener("click", handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener("click", handleClickOutside)
})

// provide state/functions to child components
provide("isOpen", isOpen)
provide("selectedValue", selectedValue)
provide("toggleSelect", toggleSelect)
provide("selectValue", selectValue)
</script>
