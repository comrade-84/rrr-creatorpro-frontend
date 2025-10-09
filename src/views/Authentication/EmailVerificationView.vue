<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg">
      <div class="text-center">
        <!-- Email Icon -->
        <div
          class="mx-auto h-24 w-24 bg-purple-100 rounded-full flex items-center justify-center mb-4"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-12 w-12 text-purple-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        </div>

        <h2 class="text-2xl font-bold text-purple-600 mb-2">Check Your Email</h2>

        <div class="text-sm text-gray-600 mb-8">
          We've sent a verification link to:<br />
          <span class="font-medium text-gray-900">{{ email }}</span>
        </div>

        <button
          @click="handleVerificationClick"
          :disabled="isLoading"
          class="w-full py-3 px-4 rounded-lg bg-purple-600 text-white font-medium hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed mb-4"
        >
          <span v-if="isLoading" class="flex items-center justify-center">
            <svg
              class="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
              ></circle>
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Verifying...
          </span>
          <span v-else>I've Verified My Email</span>
        </button>

        <button
          @click="handleResendClick"
          :disabled="isResending || remainingTime > 0"
          class="w-full py-3 px-4 rounded-lg border border-purple-600 text-purple-600 font-medium hover:bg-purple-50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed mb-4"
        >
          <span v-if="isResending" class="flex items-center justify-center">
            <svg
              class="animate-spin -ml-1 mr-3 h-5 w-5 text-purple-600"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
              ></circle>
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Resending...
          </span>
          <span v-else-if="remainingTime > 0">
            Resend email in {{ formatTime(remainingTime) }}
          </span>
          <span v-else>Resend Verification Email</span>
        </button>

        <router-link
          to="/log-in"
          class="block text-center text-sm text-purple-600 hover:text-purple-800 font-medium"
        >
          Back to Login
        </router-link>

        <!-- Error Message -->
        <div v-if="error" class="mt-4 text-sm text-red-600 text-center">
          {{ error }}
        </div>

        <!-- Success Message -->
        <div v-if="successMessage" class="mt-4 text-sm text-green-600 text-center">
          {{ successMessage }}
        </div>

        <div class="mt-4 text-xs text-gray-500 text-center border-t pt-4">
          <p>Tip: Check your spam folder if you don't see the email within a few minutes.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import auth from '@/services/apiendpoints'

export default {
  name: 'EmailVerificationView',
  setup() {
    const router = useRouter()
    const route = useRoute()
    const email = ref(route.params.email || localStorage.getItem('pendingVerificationEmail') || '')
    const isLoading = ref(false)
    const isResending = ref(false)
    const error = ref('')
    const successMessage = ref('')
    const cooldownTimer = ref(null)
    const remainingTime = ref(0)

    // Store email in localStorage for persistence
    if (email.value) {
      localStorage.setItem('pendingVerificationEmail', email.value)
    }

    const startCooldown = () => {
      remainingTime.value = 120 // 2 minutes in seconds
      cooldownTimer.value = setInterval(() => {
        if (remainingTime.value > 0) {
          remainingTime.value--
        } else {
          clearInterval(cooldownTimer.value)
          cooldownTimer.value = null
        }
      }, 1000)
    }

    // Format remaining time as MM:SS
    const formatTime = (seconds) => {
      const minutes = Math.floor(seconds / 60)
      const remainingSeconds = seconds % 60
      return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
    }

    onBeforeUnmount(() => {
      if (cooldownTimer.value) {
        clearInterval(cooldownTimer.value)
      }
    })

    return {
      email,
      isLoading,
      isResending,
      error,
      successMessage,
      router,
      remainingTime,
      formatTime,
      startCooldown,
    }
  },
  methods: {
    async handleVerificationClick() {
      this.isLoading = true
      this.error = ''
      this.successMessage = ''

      try {
        const response = await auth.checkEmailVerification(this.email)

        if (response.data.is_verified) {
          this.successMessage = response.data.message || 'Email verified successfully!'
          localStorage.removeItem('pendingVerificationEmail')

          // Show success message before redirecting
          await new Promise((resolve) => setTimeout(resolve, 2000))
          this.router.push('/log-in')
        } else {
          this.error =
            'Email not verified yet. Please check your email and click the verification link.'
        }
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to verify email. Please try again.'
      } finally {
        this.isLoading = false
      }
    },

    async handleResendClick() {
      if (this.remainingTime > 0) return

      this.isResending = true
      this.error = ''
      this.successMessage = ''

      try {
        if (!this.email) {
          throw new Error('Email not found. Please try logging in again.')
        }
        await auth.resendVerification(this.email)
        this.successMessage = 'Verification email has been resent!'
        this.startCooldown() // Start the cooldown timer after successful resend
      } catch (err) {
        this.error =
          err.response?.data?.message ||
          err.message ||
          'Failed to resend verification email. Please try again.'
      } finally {
        this.isResending = false
      }
    },
  },
}
</script>
