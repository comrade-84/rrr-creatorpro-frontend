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
          <p class="text-lg opacity-90">Get back access to your account</p>
        </div>
      </div>
    </div>

    <!-- Right Forgot Password Form -->
    <div class="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-6 md:p-8">
      <div class="w-full max-w-md">
        <div class="bg-white/95 lg:bg-white rounded-2xl shadow-2xl p-6 sm:p-8">
          <!-- Success State -->
          <div v-if="isLinkSent" class="flex flex-col items-center">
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
              Reset Link Sent
            </h2>
            <p class="text-gray-500 mt-2 mb-6 text-center text-sm sm:text-base">
              We've sent password reset instructions to:
            </p>
            <p class="font-medium text-gray-900 mb-6">{{ email }}</p>
            <router-link
              to="/log-in"
              class="w-full h-11 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-medium transition-colors flex items-center justify-center"
            >
              Back to Login
            </router-link>
          </div>

          <!-- Form State -->
          <div v-else class="flex flex-col items-center mb-6">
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
              Forgot Password?
            </h2>
            <p class="text-gray-500 mt-2 text-center text-sm sm:text-base">
              Enter your email to reset your password
            </p>
          </div>

          <template v-if="!isLinkSent">
            <form @submit.prevent="handleSubmit" class="space-y-4">
              <div class="space-y-2">
                <label for="email" class="block text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  v-model="email"
                  required
                  class="h-11 w-full px-3 rounded-lg bg-white border border-gray-300 focus:border-violet-500 focus:ring focus:ring-violet-500/20 transition-all"
                />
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
                  Sending...
                </span>
                <span v-else>Send Reset Link</span>
              </button>

              <!-- Error Message -->
              <div v-if="error" class="mt-4 text-sm text-red-600 text-center">
                {{ error }}
              </div>
            </form>

            <div class="mt-6 text-center">
              <router-link
                to="/log-in"
                class="text-violet-600 hover:text-violet-700 inline-flex items-center text-sm font-medium"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-4 w-4 mr-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
                Back to Login
              </router-link>
            </div>

            <div class="mt-6 p-4 bg-blue-50 rounded-lg">
              <p class="text-blue-700 text-sm">
                <span class="font-semibold">Note:</span> You'll receive an email with instructions
                to reset your password within a few minutes.
              </p>
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import auth from '@/services/apiendpoints'

export default {
  name: 'ForgotPasswordPage',
  data() {
    return {
      email: '',
      isLinkSent: false,
      error: '',
      isLoading: false,
    }
  },
  methods: {
    async handleSubmit() {
      this.error = ''
      this.isLoading = true

      try {
        await auth.forgotPassword({ email: this.email })
        this.isLinkSent = true
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to send reset link. Please try again.'
      } finally {
        this.isLoading = false
      }
    },
  },
}
</script>
