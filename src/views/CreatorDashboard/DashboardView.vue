<template>
  <div class="flex h-screen bg-gray-50">
    <!-- Sidebar -->
    <Sidebar />

    <!-- Main Content -->
    <div class="flex-1 flex flex-col">
      <!-- Top Navbar -->
      <TopNavbar />

      <!-- Main Content Area -->
      <main class="flex-1 overflow-auto mt-16">
        <router-view></router-view>
      </main>
    </div>
  </div>
</template>

<script>
import TopNavbar from '@/components/CreatorsDashboard/TopNavbar.vue'
import Sidebar from '@/components/CreatorsDashboard/Sidebar.vue'

export default {
  name: 'DashboardView',
  components: {
    TopNavbar,
    Sidebar,
  },
}
</script>
