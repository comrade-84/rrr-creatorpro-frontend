<template>
  <div class="h-screen flex overflow-hidden">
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
          <h1 class="text-4xl font-bold mb-4">Welcome Back</h1>
          <p class="text-lg opacity-90">Sign in to continue your journey</p>
        </div>
      </div>
    </div>

    <!-- Right Login Form -->
    <div class="w-full lg:w-1/2 flex items-center justify-center p-6">
      <div class="w-full max-w-md">
        <div class="bg-white rounded-2xl shadow-2xl p-8">
          <div class="text-center mb-8">
            <h2
              class="text-3xl font-bold bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-transparent"
            >
              Sign In
            </h2>
            <p class="text-gray-500 mt-2">Enter your credentials to access your account</p>
          </div>

          <form @submit.prevent="handleSubmit" class="space-y-4">
            <!-- Error Alert -->
            <div v-if="error" class="p-3 rounded-lg bg-red-50 text-red-600 text-sm">
              {{ error }}
            </div>

            <div class="space-y-2">
              <label for="email" class="block text-sm font-medium text-gray-700"> Email </label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                v-model="email"
                required
                :disabled="isLoading"
                class="h-11 w-full px-3 rounded-lg bg-white border border-gray-300 focus:border-violet-500 focus:ring focus:ring-violet-500/20 transition-all disabled:bg-gray-50 disabled:cursor-not-allowed"
              />
            </div>

            <div class="space-y-2">
              <label for="password" class="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                v-model="password"
                required
                :disabled="isLoading"
                class="h-11 w-full px-3 rounded-lg bg-white border border-gray-300 focus:border-violet-500 focus:ring focus:ring-violet-500/20 transition-all disabled:bg-gray-50 disabled:cursor-not-allowed"
              />
            </div>

            <button
              type="submit"
              :disabled="isLoading"
              class="w-full h-11 mt-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-medium transition-colors disabled:bg-violet-400 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              <svg
                v-if="isLoading"
                class="animate-spin h-5 w-5 text-white"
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
              <span>{{ isLoading ? 'Signing In...' : 'Sign In' }}</span>
            </button>

            <div class="relative my-6">
              <div class="absolute inset-0 flex items-center">
                <div class="w-full border-t border-gray-300"></div>
              </div>
              <div class="relative flex justify-center text-sm">
                <span class="px-2 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>

            <button
              type="button"
              @click="handleGoogleLogin"
              class="w-full h-11 mt-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 font-medium transition-colors flex items-center justify-center space-x-2"
            >
              <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                />
                <path
                  fill="#4285F4"
                  d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                />
                <path
                  fill="#FBBC05"
                  d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                />
                <path
                  fill="#34A853"
                  d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>
          </form>

          <div class="text-center mt-6">
            <router-link
              to="/forgot-password"
              type="button"
              class="text-violet-600 hover:text-violet-700 text-sm font-medium"
            >
              Forgot Password?
            </router-link>
          </div>

          <div class="text-center mt-6 pt-6 border-t border-gray-200">
            <p class="text-gray-600">
              Don't have an account?
              <router-link
                to="/sign-up"
                class="text-violet-600 hover:text-violet-700 font-medium ml-1"
              >
                Sign Up
              </router-link>
            </p>
          </div>
        </div>
      </div>
    </div>
    <Toaster position="top-right" richColors />
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/auth'
import { ref } from 'vue'
import { toast, Toaster } from 'vue-sonner'
import 'vue-sonner/style.css'

export default {
  name: 'LoginPage',
  components: {
    Toaster,
  },
  setup() {
    const authStore = useAuthStore()
    const email = ref('')
    const password = ref('')
    const error = ref('')
    const isLoading = ref(false)

    const handleSubmit = async () => {
      try {
        isLoading.value = true
        error.value = ''

        await authStore.login({
          email: email.value,
          password: password.value,
        })

        // Navigation will be handled by the store based on user role
        toast.success('Login successful!')
      } catch (err) {
        error.value = err.message || 'Login failed. Please try again.'
      } finally {
        isLoading.value = false
      }
    }

    const handleGoogleLogin = () => {
      try {
        // Direct redirect to backend's Google OAuth endpoint
        window.location.href = 'http://127.0.0.1:8000/api/auth/google/redirect'
      } catch (err) {
        error.value = 'Google login failed. Please try again.'
      }
    }

    return {
      email,
      password,
      error,
      isLoading,
      handleSubmit,
      handleGoogleLogin,
    }
  },
}
</script>
