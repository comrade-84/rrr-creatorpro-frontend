<template>
  <div class="w-[240px] h-screen bg-white border-r border-gray-200 flex flex-col">
    <!-- Logo -->
    <div class="p-4">
      <img src="/src/assets/logo.png" class="rounded-full w-20 h-20 object-cover" alt="Logo">
      <h1 class="text-purple-600 text-xl font-bold">CreatorPro</h1>
    </div>

    <!-- Navigation Links -->
    <nav class="flex-1 p-4">
      <ul class="space-y-2">
        <li>
          <router-link
            to="/creator-dashboard"
            class="flex items-center p-2 rounded-lg text-gray-700 hover:bg-purple-50 group"
            :class="{
              'bg-gradient-to-r from-purple-600 to-blue-500 text-white':
                $route.path === '/creator-dashboard',
            }"
          >
            <span class="material-icons mr-3">dashboard</span>
            Dashboard
          </router-link>
        </li>
        <li>
          <router-link
            to="/creator-dashboard/wallet"
            class="flex items-center p-2 rounded-lg text-gray-700 hover:bg-purple-50"
            :class="{
              'bg-gradient-to-r from-purple-600 to-blue-500 text-white':
                $route.path === '/creator-dashboard/wallet',
            }"
          >
            <span class="material-icons mr-3">account_balance_wallet</span>
            Wallet
          </router-link>
        </li>
        <li>
          <router-link
            to="/creator-dashboard/campaigns"
            class="flex items-center p-2 rounded-lg text-gray-700 hover:bg-purple-50"
            :class="{
              'bg-gradient-to-r from-purple-600 to-blue-500 text-white':
                $route.path === '/creator-dashboard/campaigns',
            }"
          >
            <span class="material-icons mr-3">campaign</span>
            Campaigns
          </router-link>
        </li>
        <li>
          <router-link
            to="/creator-dashboard/reports"
            class="flex items-center p-2 rounded-lg text-gray-700 hover:bg-purple-50"
            :class="{
              'bg-gradient-to-r from-purple-600 to-blue-500 text-white':
                $route.path === '/creator-dashboard/reports',
            }"
          >
            <span class="material-icons mr-3">assessment</span>
            Reports
          </router-link>
        </li>
        <li>
          <router-link
            to="/creator-dashboard/settings"
            class="flex items-center p-2 rounded-lg text-gray-700 hover:bg-purple-50"
            :class="{
              'bg-gradient-to-r from-purple-600 to-blue-500 text-white':
                $route.path === '/creator-dashboard/settings',
            }"
          >
            <span class="material-icons mr-3">settings</span>
            Settings
          </router-link>
        </li>
      </ul>
    </nav>
  </div>
</template>

<script>
export default {
  name: 'Sidebar',
}
</script>
