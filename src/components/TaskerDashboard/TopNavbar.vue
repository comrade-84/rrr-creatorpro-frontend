<template>
  <div class="h-16 bg-white border-b px-4 sm:px-6 flex items-center justify-between">
    <Toaster position="top-right" richColors />
    <!-- Hamburger Menu Button -->
    <button class="lg:hidden p-2 -ml-2 text-gray-500 hover:text-gray-700" @click="toggleSidebar">
      <Menu class="w-6 h-6" />
    </button>

    <div class="flex-1 ml-4 lg:ml-0">
      <div class="relative max-w-md">
        <input
          type="text"
          placeholder="Search tasks, campaigns..."
          class="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
        />
        <Search class="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
      </div>
    </div>

    <div class="flex items-center gap-4">
      <!-- Notifications -->
      <button class="relative">
        <Bell class="w-6 h-6 text-gray-500" />
        <span
          class="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center"
        >
          5
        </span>
      </button>

      <!-- User Menu -->
      <div class="relative">
        <button @click="isProfileMenuOpen = !isProfileMenuOpen" class="flex items-center gap-3">
          <div v-if="user?.avatar" class="w-8 h-8 rounded-full overflow-hidden">
            <img :src="user.avatar" :alt="user?.name" class="w-full h-full object-cover" />
          </div>
          <div
            v-else
            class="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white"
          >
            {{ userInitials }}
          </div>
          <span class="font-medium">{{ user?.name || 'Guest' }}</span>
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
</template>

<script>
import { Search, Bell, Menu } from 'lucide-vue-next'
import { useAuthStore } from '@/stores/auth'
import { storeToRefs } from 'pinia'
import { toast, Toaster } from 'vue-sonner'
import 'vue-sonner/style.css'

export default {
  name: 'TopNavbar',
  components: {
    Search,
    Bell,
    Menu,
    Toaster,
  },
  setup() {
    const authStore = useAuthStore()
    const { user } = storeToRefs(authStore)

    return {
      user,
      authStore,
    }
  },
  data() {
    return {
      isProfileMenuOpen: false,
    }
  },
  computed: {
    userInitials() {
      return (
        this.user?.name
          ?.split(' ')
          .map((name) => name[0])
          .join('') || 'G'
      )
    },
  },
  methods: {
    toggleSidebar() {
      this.$emit('toggle-sidebar')
    },
    async handleLogout() {
      try {
        this.isProfileMenuOpen = false
        await this.authStore.logout()
        toast.success('Logged out successfully')
      } catch (error) {
        console.error('Logout failed:', error)
        toast.error('Failed to logout')
      }
    },
  },
}
</script>
