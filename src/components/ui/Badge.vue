<template>
  <span
    :class="[
      'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
      variantClasses,
      className
    ]"
  >
    <slot />
  </span>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  variant: { type: String, default: "default" },
  className: { type: String, default: "" },
});

const variantClasses = computed(() => {
  switch (props.variant) {
    case "secondary":
      return "bg-secondary text-secondary-foreground hover:bg-secondary/80";
    case "destructive":
      return "bg-destructive text-destructive-foreground hover:bg-destructive/80";
    case "outline":
      return "text-foreground";
    default:
      return "bg-primary text-primary-foreground hover:bg-primary/80";
  }
});
</script>
