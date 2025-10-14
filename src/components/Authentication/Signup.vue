<template>
  <div class="h-screen flex overflow-hidden">
    <!-- Left Illustration Panel -->
    <div
      class="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-purple-600 to-amber-500 relative overflow-hidden"
    >
      <div class="absolute inset-0 bg-black/20"></div>
      <img
        src="https://images.unsplash.com/photo-1754344457472-65bbb924d5e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdyYWRpZW50JTIwcHVycGxlJTIwYmx1ZSUyMGdvbGQlMjBkaWdpdGFsfGVufDF8fHx8MTc1NzQ5MzU3NXww&ixlib=rb-4.1.0&q=80&w=1080"
        alt="Abstract gradient illustration"
        class="w-full h-full object-cover mix-blend-overlay"
      />
      <div class="absolute inset-0 flex items-center justify-center">
        <div class="text-center text-white px-8">
          <h1 class="text-4xl font-bold mb-4">Join Our Platform</h1>
          <p class="text-lg opacity-90">Create your account and start your journey</p>
        </div>
      </div>
    </div>

    <!-- Right Signup Form -->
    <div class="w-full lg:w-1/2 flex items-center justify-center p-6">
      <div class="w-full max-w-md shadow-2xl border-0 bg-white/80 backdrop-blur-sm rounded-2xl">
        <div class="p-6">
          <div class="text-center mb-4">
            <h2
              class="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
              Create Account
            </h2>
            <p class="text-gray-500 mt-2">Join thousands of users on our platform</p>
          </div>

          <!-- Role Selection Toggle -->
          <div class="mb-4">
            <label class="text-base font-medium">I am a:</label>
            <div
              class="flex items-center justify-between p-3 mt-1.5 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border"
            >
              <div class="flex items-center space-x-3">
                <span :class="['font-medium', isCreator ? 'text-purple-600' : 'text-gray-500']">
                  Creator
                </span>
                <input
                  type="checkbox"
                  :checked="!isCreator"
                  @change="toggleRole"
                  class="h-5 w-10 rounded-full appearance-none cursor-pointer border transition-colors bg-gray-300 checked:bg-blue-600"
                />
                <span :class="['font-medium', !isCreator ? 'text-blue-600' : 'text-gray-500']">
                  Tasker
                </span>
              </div>
            </div>
          </div>

          <form @submit.prevent="handleSubmit" class="space-y-3">
            <div class="space-y-1">
              <label for="fullName" class="block text-sm font-medium text-gray-700">
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                placeholder="Enter your full name"
                v-model="formData.fullName"
                required
                class="h-10 w-full px-3 rounded-md bg-white/80 border border-gray-200 focus:border-purple-400 focus:ring focus:ring-purple-400 focus:ring-opacity-50"
              />
            </div>

            <div class="space-y-1.5">
              <label for="email" class="block text-sm font-medium text-gray-700"> Email </label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                v-model="formData.email"
                required
                class="h-10 w-full px-3 rounded-md bg-white/80 border border-gray-200 focus:border-purple-400 focus:ring focus:ring-purple-400 focus:ring-opacity-50"
              />
            </div>

            <div class="space-y-2">
              <label for="password" class="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Create a password"
                v-model="formData.password"
                required
                class="h-10 w-full px-3 rounded-md bg-white/80 border border-gray-200 focus:border-purple-400 focus:ring focus:ring-purple-400 focus:ring-opacity-50"
              />
            </div>

            <div class="space-y-1.5">
              <label for="confirmPassword" class="block text-sm font-medium text-gray-700">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                v-model="formData.confirmPassword"
                required
                class="h-10 w-full px-3 rounded-md bg-white/80 border border-gray-200 focus:border-purple-400 focus:ring focus:ring-purple-400 focus:ring-opacity-50"
              />
            </div>

            <!-- Error Message -->
            <div v-if="error" class="mt-2 text-red-600 text-sm">
              {{ error }}
            </div>

            <button
              type="submit"
              :disabled="isLoading"
              class="w-full h-10 rounded-md bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium mt-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              <span v-if="isLoading" class="mr-2">
                <!-- Loading spinner -->
                <svg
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
              </span>
              {{ isLoading ? 'Creating Account...' : 'Create Account' }}
            </button>
          </form>

          <div class="text-center mt-6 pt-4 border-t border-gray-200">
            <p class="text-gray-500">
              Already have an account?
              <router-link
                to="/log-in"
                class="text-blue-600 hover:text-blue-800 font-medium underline underline-offset-4"
              >
                Sign In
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
import auth from '@/services/apiendpoints'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { toast, Toaster } from 'vue-sonner'
import 'vue-sonner/style.css'

export default {
  components: {
    Toaster,
  },
  name: 'SignUpPage',
  setup() {
    const router = useRouter()
    const authStore = useAuthStore()
    const error = ref('')
    const isLoading = ref(false)

    return {
      error,
      isLoading,
      authStore,
      router,
    }
  },
  data() {
    return {
      formData: {
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
      },
      isCreator: true,
    }
  },
  methods: {
    async handleSubmit() {
      try {
        this.error = ''
        this.isLoading = true

        // Validate passwords match
        if (this.formData.password !== this.formData.confirmPassword) {
          this.error = 'Passwords do not match'
          return
        }

        // Validate password strength
        if (this.formData.password.length < 8) {
          this.error = 'Password must be at least 8 characters long'
          return
        }

        // Prepare registration data
        const registrationData = {
          name: this.formData.fullName,
          email: this.formData.email,
          password: this.formData.password,
          password_confirmation: this.formData.confirmPassword,
          role: this.isCreator ? 'creator' : 'tasker',
        }

        // Register user
        const response = await auth.register(registrationData)

        // Store token and email
        if (response.data.auth_token) {
          localStorage.setItem('token', response.data.auth_token)
          this.authStore.token = response.data.auth_token
        }
        localStorage.setItem('pendingVerificationEmail', this.formData.email)

        // Navigate to email verification page
        await this.router.push({
          name: 'EmailVerification',
          params: { email: this.formData.email },
        })
        // Show success toast
        toast.success('Registration successful! Please verify your email.')
      } catch (err) {
        console.error('Registration error:', err)
        this.error = err.response?.data?.message || 'Registration failed. Please try again.'
      } finally {
        this.isLoading = false
      }
    },
    toggleRole(event) {
      this.isCreator = !event.target.checked
    },
  },
}
</script>
<style scoped></style>
