<template>
  <div>
    <ResetPassword :token="token" :email="email" />
  </div>
</template>

<script>
import ResetPassword from '@/components/Authentication/ResetPassword.vue'
export default {
  components: {
    ResetPassword,
  },
  props: {
    token: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
  },
}
</script>

<style scoped></style>
