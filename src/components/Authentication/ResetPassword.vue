<template>
  <div
    class="min-h-screen flex flex-col lg:flex-row overflow-hidden bg-gradient-to-br from-violet-600 via-blue-600 to-purple-600 lg:bg-none"
  >
    <!-- Left Illustration Panel -->
    <div
      class="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-violet-600 via-blue-600 to-purple-600 relative overflow-hidden"
    >
      <div class="absolute inset-0 bg-black/20"></div>
      <img
        src="https://images.unsplash.com/photo-1754344457472-65bbb924d5e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdyYWRpZW50JTIwcHVycGxlJTIwYmx1ZSUyMGdvbGQlMjBkaWdpdGFsfGVufDF8fHx8MTc1NzQ5MzU3NXww&ixlib=rb-4.1.0&q=80&w=1080"
        alt="Abstract gradient illustration"
        class="w-full h-full object-cover mix-blend-overlay"
      />
      <div class="absolute inset-0 flex items-center justify-center">
        <div class="text-center text-white px-8">
          <h1 class="text-4xl font-bold mb-4">Reset Password</h1>
          <p class="text-lg opacity-90">Choose a strong password for your account</p>
        </div>
      </div>
    </div>

    <!-- Right Reset Password Form -->
    <div class="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-6 md:p-8">
      <div class="w-full max-w-md">
        <div class="bg-white/95 lg:bg-white rounded-2xl shadow-2xl p-6 sm:p-8">
          <div class="flex flex-col items-center mb-6">
            <div
              class="w-14 h-14 sm:w-16 sm:h-16 bg-violet-100 rounded-full flex items-center justify-center mb-4"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-7 w-7 sm:h-8 sm:w-8 text-violet-600"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0110 0v4"></path>
              </svg>
            </div>
            <h2
              class="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-transparent"
            >
              Reset Password
            </h2>
            <p class="text-gray-500 mt-2 text-center text-sm sm:text-base">
              Choose a strong password for your account
            </p>
          </div>

          <form @submit.prevent="handleSubmit" class="space-y-4">
            <div class="space-y-2">
              <label for="password" class="block text-sm font-medium text-gray-700">
                New Password
              </label>
              <div class="relative">
                <input
                  :type="showPassword ? 'text' : 'password'"
                  id="password"
                  v-model="password"
                  placeholder="Enter your new password"
                  required
                  class="h-11 w-full px-3 rounded-lg bg-white border border-gray-300 focus:border-violet-500 focus:ring focus:ring-violet-500/20 transition-all"
                />
                <button
                  type="button"
                  @click="togglePassword('password')"
                  class="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-5 w-5 text-gray-400"
                    :class="{ 'text-violet-600': showPassword }"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path
                      v-if="showPassword"
                      d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                    ></path>
                    <line v-if="showPassword" x1="12" y1="12" x2="12" y2="12"></line>
                    <path
                      v-if="!showPassword"
                      d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"
                    ></path>
                    <line v-if="!showPassword" x1="1" y1="1" x2="23" y2="23"></line>
                  </svg>
                </button>
              </div>
            </div>

            <div class="space-y-2">
              <label for="confirmPassword" class="block text-sm font-medium text-gray-700">
                Confirm New Password
              </label>
              <div class="relative">
                <input
                  :type="showConfirmPassword ? 'text' : 'password'"
                  id="confirmPassword"
                  v-model="confirmPassword"
                  placeholder="Confirm your new password"
                  required
                  class="h-11 w-full px-3 rounded-lg bg-white border border-gray-300 focus:border-violet-500 focus:ring focus:ring-violet-500/20 transition-all"
                />
                <button
                  type="button"
                  @click="togglePassword('confirm')"
                  class="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-5 w-5 text-gray-400"
                    :class="{ 'text-violet-600': showConfirmPassword }"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path
                      v-if="showConfirmPassword"
                      d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                    ></path>
                    <line v-if="showConfirmPassword" x1="12" y1="12" x2="12" y2="12"></line>
                    <path
                      v-if="!showConfirmPassword"
                      d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"
                    ></path>
                    <line v-if="!showConfirmPassword" x1="1" y1="1" x2="23" y2="23"></line>
                  </svg>
                </button>
              </div>
            </div>

            <button
              type="submit"
              :disabled="isLoading"
              class="w-full h-11 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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
                Resetting...
              </span>
              <span v-else>Reset Password</span>
            </button>

            <!-- Error Message -->
            <div v-if="error" class="mt-4 text-sm text-red-600 text-center">
              {{ error }}
            </div>
          </form>

          <div class="mt-6 p-4 bg-yellow-50 rounded-lg space-y-1">
            <p class="text-yellow-800 font-medium text-sm">Password Requirements:</p>
            <ul class="text-yellow-700 text-sm space-y-1">
              <li class="flex items-center space-x-2">
                <span class="text-yellow-500">•</span>
                <span>At least 8 characters long</span>
              </li>
              <li class="flex items-center space-x-2">
                <span class="text-yellow-500">•</span>
                <span>Contains both letters and numbers</span>
              </li>
              <li class="flex items-center space-x-2">
                <span class="text-yellow-500">•</span>
                <span>Avoid common passwords</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import auth from '@/services/apiendpoints'

export default {
  name: 'ResetPasswordPage',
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
  data() {
    return {
      password: '',
      confirmPassword: '',
      showPassword: false,
      showConfirmPassword: false,
      isLoading: false,
      error: '',
    }
  },
  created() {
    // Check if we have the required parameters
    if (!this.$route.query.token || !this.$route.query.email) {
      this.$router.push('/forgot-password')
      return
    }

    // Decode the email from the URL if needed
    const decodedEmail = decodeURIComponent(this.$route.query.email)

    // Verify token and email match props
    if (this.token !== this.$route.query.token || this.email !== decodedEmail) {
      this.error = 'Invalid reset password link.'
      return
    }
  },
  methods: {
    togglePassword(field) {
      if (field === 'password') {
        this.showPassword = !this.showPassword
      } else {
        this.showConfirmPassword = !this.showConfirmPassword
      }
    },
    validatePassword() {
      // At least 8 characters
      if (this.password.length < 8) {
        return 'Password must be at least 8 characters long'
      }

      // Contains both letters and numbers
      if (!/(?=.*[A-Za-z])(?=.*\d)/.test(this.password)) {
        return 'Password must contain both letters and numbers'
      }

      // Passwords match
      if (this.password !== this.confirmPassword) {
        return 'Passwords do not match'
      }

      return null
    },
    async handleSubmit() {
      this.error = ''
      const validationError = this.validatePassword()
      if (validationError) {
        this.error = validationError
        return
      }

      this.isLoading = true
      try {
        await auth.resetPassword({
          email: this.email,
          token: this.token,
          password: this.password,
          password_confirmation: this.confirmPassword,
        })

        // Navigate to success page
        this.$router.push('/reset-success')
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to reset password. Please try again.'
      } finally {
        this.isLoading = false
      }
    },
  },
}
</script>
