<template>
  <!-- Mobile Overlay -->
  <div
    v-if="isOpen"
    class="fixed inset-0 bg-black bg-opacity-50 lg:hidden z-20"
    @click="closeSidebar"
  ></div>

  <!-- Sidebar -->
  <div
    class="fixed lg:static h-screen bg-white border-r flex flex-col z-30 transition-all duration-300"
    :class="[isOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64 lg:translate-x-0']"
  >
    <div class="p-4 flex items-center gap-2">
      <!-- Close button for mobile -->
      <button
        class="lg:hidden absolute right-2 top-2 p-2 text-gray-500 hover:text-gray-700"
        @click="closeSidebar"
      >
        <X class="w-5 h-5" />
      </button>

      <div class="w-8 h-8 bg-purple-600 rounded-md flex items-center justify-center text-white">
        T
      </div>
      <div>
      <img src="/src/assets/logo.png" class="rounded-full w-20 h-20 object-cover" alt="Logo">
        <h2 class="font-semibold">TaskerPro</h2>
        <p class="text-xs text-gray-500">Social Growth</p>
      </div>
    </div>

    <nav class="flex-1 p-4">
      <router-link
        v-for="(item, index) in menuItems"
        :key="index"
        :to="item.path"
        class="flex items-center gap-3 p-3 rounded-lg mb-2 hover:bg-purple-50"
        :class="{ 'bg-gradient-to-r from-purple-600 to-blue-500 text-white': isActive(item.path) }"
      >
        <component :is="item.icon" class="w-5 h-5" />
        <span>{{ item.name }}</span>
      </router-link>
    </nav>

    <div class="p-4 mt-auto">
      <div class="bg-gray-50 rounded-lg p-4">
        <h3 class="font-medium text-gray-900">Upgrade to Pro</h3>
        <p class="text-sm text-gray-500 mt-1">Get access to premium tasks and higher earnings</p>
        <button
          class="w-full mt-3 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm"
        >
          Upgrade Now
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import {
  LayoutGrid,
  ClipboardList,
  ScrollText,
  LineChart,
  Settings,
  FileText,
  X,
} from 'lucide-vue-next'

export default {
  name: 'Sidebar',
  components: {
    LayoutGrid,
    ClipboardList,
    ScrollText,
    LineChart,
    Settings,
    FileText,
    X,
  },
  data() {
    return {
      isOpen: false,
      menuItems: [
        {
          name: 'Dashboard',
          path: '/tasker-dashboard',
          icon: 'LayoutGrid',
        },
        {
          name: 'Available Tasks',
          path: '/tasker-dashboard/available-tasks',
          icon: 'ClipboardList',
        },
        {
          name: 'My Tasks',
          path: '/tasker-dashboard/my-tasks',
          icon: 'ScrollText',
        },
        {
          name: 'Earnings',
          path: '/tasker-dashboard/earnings',
          icon: 'LineChart',
        },
        {
          name: 'Settings',
          path: '/tasker-dashboard/settings',
          icon: 'Settings',
        },
        {
          name: 'Reports',
          path: '/tasker-dashboard/reports',
          icon: 'FileText',
        },
      ],
    }
  },
  methods: {
    isActive(path) {
      return this.$route.path === path
    },
    openSidebar() {
      this.isOpen = true
      document.body.style.overflow = 'hidden'
    },
    closeSidebar() {
      this.isOpen = false
      document.body.style.overflow = 'auto'
    },
  },
  mounted() {
    // Close sidebar when route changes on mobile
    this.$watch(
      () => this.$route.path,
      () => {
        if (window.innerWidth < 1024) {
          this.closeSidebar()
        }
      },
    )
  },
}
</script>
