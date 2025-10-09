<template>
  <div class="flex h-screen bg-gray-50">
    <!-- Sidebar -->
    <Sidebar ref="sidebar" />

    <!-- Main Content -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Top Navigation -->
      <TopNavbar @toggle-sidebar="toggleSidebar" />

      <!-- Main Content Area -->
      <main class="flex-1 overflow-x-hidden overflow-y-auto p-6">
        <router-view></router-view>
      </main>
    </div>
  </div>
</template>

<script>
import Sidebar from '@/components/TaskerDashboard/Sidebar.vue'
import TopNavbar from '@/components/TaskerDashboard/TopNavbar.vue'

export default {
  name: 'DashboardView',
  components: {
    Sidebar,
    TopNavbar,
  },
  methods: {
    toggleSidebar() {
      if (this.$refs.sidebar.isOpen) {
        this.$refs.sidebar.closeSidebar()
      } else {
        this.$refs.sidebar.openSidebar()
      }
    },
  },
}
</script>
