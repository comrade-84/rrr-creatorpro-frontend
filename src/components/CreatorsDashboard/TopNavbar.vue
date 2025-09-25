<template>
  <nav class="fixed top-0 right-0 left-[240px] bg-white border-b border-gray-200 z-30">
    <div class="px-4 h-16 flex items-center justify-between">
      <!-- Left side with search -->
      <div class="flex-1 max-w-xl">
        <div class="relative">
          <input
            type="text"
            placeholder="Search campaigns, reports..."
            class="w-full h-10 pl-10 pr-4 rounded-lg border border-gray-200 focus:border-violet-500 focus:ring focus:ring-violet-500/20"
          />
          <span class="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
        </div>
      </div>

      <!-- Right side with notifications and profile -->
      <div class="flex items-center space-x-4">
        <!-- Notification Bell -->
        <button class="relative p-2 hover:bg-gray-100 rounded-full">
          <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          <span class="material-icons text-gray-600">notifications</span>
        </button>

        <!-- Profile Menu -->
        <div class="relative">
          <button
            @click="isProfileMenuOpen = !isProfileMenuOpen"
            class="flex items-center space-x-3 hover:bg-gray-100 rounded-lg p-2"
          >
            <div class="w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center">
              <span class="text-sm font-medium text-violet-700">{{ userInitials }}</span>
            </div>
            <div class="hidden sm:block text-left">
              <p class="text-sm font-medium text-gray-700">{{ fullName }}</p>
              <p class="text-xs text-violet-600">CreatorPro</p>
            </div>
            <span class="material-icons text-gray-400">expand_more</span>
          </button>

          <!-- Dropdown Menu -->
          <div
            v-if="isProfileMenuOpen"
            class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1"
          >
            <a
              href="#"
              class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              @click="handleLogout"
            >
              Sign Out
            </a>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'TopNavbar',
  data() {
    return {
      isProfileMenuOpen: false,
      fullName: 'John Doe'
    }
  },
  computed: {
    userInitials() {
      return this.fullName
        .split(' ')
        .map((name) => name[0])
        .join('')
    }
  },
  methods: {
    handleLogout() {
      this.isProfileMenuOpen = false
      // Add logout logic here
    }
  }
}
</script>