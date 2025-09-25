<template>
  <div
    data-slot="card"
    :class="['bg-white text-gray-900 flex flex-col gap-6 rounded-xl border shadow-sm', className]"
  >
    <slot />
  </div>
</template>

<script>
export default {
  name: "Card",
  props: {
    className: {
      type: String,
      default: "",
    },
  },
}

// Subcomponents
export const CardHeader = {
  name: "CardHeader",
  props: { className: { type: String, default: "" } },
  template: `
    <div data-slot="card-header"
         :class="['grid auto-rows-min gap-1.5 px-6 pt-6', className]">
      <slot />
    </div>
  `,
}

export const CardContent = {
  name: "CardContent",
  props: { className: { type: String, default: "" } },
  template: `
    <div data-slot="card-content"
         :class="['px-6 pb-6', className]">
      <slot />
    </div>
  `,
}

export const CardTitle = {
  name: "CardTitle",
  props: { className: { type: String, default: "" } },
  template: `
    <h4 data-slot="card-title"
        :class="['text-lg font-semibold leading-none tracking-tight', className]">
      <slot />
    </h4>
  `,
}
</script>
