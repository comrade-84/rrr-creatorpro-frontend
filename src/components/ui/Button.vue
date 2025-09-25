<template>
  <button
    :class="[
      'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background',
      variantClasses,
      sizeClasses,
      className
    ]"
    v-bind="$attrs"
  >
    <slot />
  </button>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  variant: { type: String, default: "default" },
  size: { type: String, default: "default" },
  className: { type: String, default: "" },
});

const variantClasses = computed(() => {
  switch (props.variant) {
    case "destructive":
      return "bg-destructive text-destructive-foreground hover:bg-destructive/90";
    case "outline":
      return "border border-input bg-background hover:bg-accent hover:text-accent-foreground";
    case "secondary":
      return "bg-secondary text-secondary-foreground hover:bg-secondary/80";
    case "ghost":
      return "hover:bg-accent hover:text-accent-foreground";
    case "link":
      return "underline-offset-4 hover:underline text-primary";
    default:
      return "bg-primary text-primary-foreground hover:bg-primary/90";
  }
});

const sizeClasses = computed(() => {
  switch (props.size) {
    case "sm":
      return "h-9 rounded-md px-3";
    case "lg":
      return "h-11 rounded-md px-8";
    case "icon":
      return "h-10 w-10";
    default:
      return "h-10 px-4 py-2";
  }
});
</script>
