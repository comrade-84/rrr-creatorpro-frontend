<template>
  <div>
    <div class="navbar">
        <nav class="sticky top-0 bg-white/90 backdrop-blur-sm border-b border-gray-200/50 shadow-sm z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="h-8 w-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <span class="text-white font-bold text-sm">SG</span>
              </div>
            </div>
            <div class="ml-3">
              <span class="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                SocialGrow
              </span>
            </div>
          </div>

          <div class="hidden md:block">
            <div class="ml-10 flex items-baseline space-x-8">
              <a href="#features" class="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors">
                Features
              </a>
              <a href="#pricing" class="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors">
                Pricing
              </a>
              <a href="#testimonials" class="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors">
                Testimonials
              </a>
              <a href="#contact" class="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors">
                Contact
              </a>
            </div>
          </div>

          
          <div class="flex items-center space-x-4">
            <router-link to="/log-in" variant="outline" class="hidden sm:flex hover:bg-gray-400 p-1 rounded">
              Login
            </router-link>
            <router-link to="/sign-up" class="bg-gradient-to-r from-purple-600 via-blue-600 rounded p-1 to-amber-500 hover:from-purple-700 hover:via-blue-700 hover:to-amber-600 text-white border-0">
              Sign Up
            </router-link>
          </div>
        </div>
      </div>
    </nav>
    </div>
  </div>
</template>

<script>
import Logo from '../Logo.vue'

export default {
  name: 'Navbar',
  components: {
    Logo,
  },
}
</script>

<style scoped></style>
