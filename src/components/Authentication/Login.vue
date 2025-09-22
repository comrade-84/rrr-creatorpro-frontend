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
            <div class="space-y-2">
              <label for="email" class="block text-sm font-medium text-gray-700"> Email </label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                v-model="email"
                required
                class="h-11 w-full px-3 rounded-lg bg-white border border-gray-300 focus:border-violet-500 focus:ring focus:ring-violet-500/20 transition-all"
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
                class="h-11 w-full px-3 rounded-lg bg-white border border-gray-300 focus:border-violet-500 focus:ring focus:ring-violet-500/20 transition-all"
              />
            </div>

            <button
              type="submit"
              class="w-full h-11 mt-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-medium transition-colors"
            >
              Sign In
            </button>
          </form>

          <div class="text-center mt-6">
            <router-link to="/forgot-password"
              type="button"
              
              class="text-violet-600 hover:text-violet-700 text-sm font-medium"
            >
              Forgot Password?
            </router-link>
          </div>

          <div class="text-center mt-6 pt-6 border-t border-gray-200">
            <p class="text-gray-600">
              Don't have an account?
              <router-link to="/sign-up"
                class="text-violet-600 hover:text-violet-700 font-medium ml-1"
              >
                Sign Up
              </router-link>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LoginPage',
  data() {
    return {
      email: '',
      password: '',
    }
  },
  methods: {
    handleSubmit() {
      // Simulate login success
      this.onNavigate('login')
    },
  },
}
</script>
