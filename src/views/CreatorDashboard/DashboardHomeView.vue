<template>
  <div class="p-4 md:p-6 space-y-4 md:space-y-6">
    <!-- Header Section -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h1 class="text-xl md:text-2xl font-bold text-gray-800">Dashboard Overview</h1>
        <p class="text-gray-500 mt-1">Track your social growth campaigns</p>
      </div>
      <button
        class="w-full sm:w-auto px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-500 text-white rounded-lg flex items-center justify-center sm:justify-start"
      >
        <span class="material-icons mr-2">add</span>
        Create Campaign
      </button>
    </div>

    <!-- Wallet Balance Card -->
    <div
      class="bg-gradient-to-r from-purple-600 via-blue-500 to-orange-400 p-4 md:p-6 rounded-2xl text-white"
    >
      <div class="flex items-center mb-4">
        <span class="material-icons mr-2">account_balance_wallet</span>
        <span class="font-medium">Wallet Balance</span>
      </div>
      <div class="text-2xl md:text-3xl font-bold mb-2">${{ user?.wallet_balance || '0.00' }}</div>
      <div class="text-white/80">Available for campaigns</div>
    </div>

    <!-- Statistics Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
      <!-- Active Campaigns -->
      <div class="bg-white p-6 rounded-xl border border-gray-200">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-medium text-gray-800">Active Campaigns</h3>
          <span class="material-icons text-gray-400">radio_button_checked</span>
        </div>
        <div class="text-3xl font-bold text-gray-900 mb-2">8</div>
        <div class="flex items-center text-green-500">
          <span class="material-icons text-sm mr-1">arrow_upward</span>
          <span>+2 from last month</span>
        </div>
      </div>

      <!-- Completed Campaigns -->
      <div class="bg-white p-6 rounded-xl border border-gray-200">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-medium text-gray-800">Completed Campaigns</h3>
          <span class="material-icons text-gray-400">check_circle</span>
        </div>
        <div class="text-3xl font-bold text-gray-900 mb-2">24</div>
        <div class="flex items-center text-green-500">
          <span class="material-icons text-sm mr-1">arrow_upward</span>
          <span>+4 from last month</span>
        </div>
      </div>

      <!-- Total Spent -->
      <div class="bg-white p-6 rounded-xl border border-gray-200">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-medium text-gray-800">Total Spent</h3>
          <span class="material-icons text-gray-400">trending_up</span>
        </div>
        <div class="text-3xl font-bold text-gray-900 mb-2">$5,248</div>
        <div class="flex items-center text-green-500">
          <span class="material-icons text-sm mr-1">arrow_upward</span>
          <span>+12% from last month</span>
        </div>
      </div>
    </div>

    <!-- Performance Chart -->
    <div class="bg-white p-4 md:p-6 rounded-xl border border-gray-200">
      <h3 class="font-medium text-gray-800 mb-4">Campaign Performance</h3>
      <div class="w-full overflow-x-auto">
        <CampaignChart :chartData="chartData" />
      </div>
    </div>

    <!-- Active Campaigns -->
    <div class="bg-white p-4 md:p-6 rounded-xl border border-gray-200">
      <h3 class="font-medium text-gray-800 mb-4">Active Campaigns</h3>
      <div class="space-y-3 md:space-y-4">
        <div
          v-for="campaign in activeCampaigns"
          :key="campaign.id"
          class="p-4 rounded-lg border border-gray-100"
        >
          <div class="flex items-center">
            <div class="w-8 h-8 flex items-center justify-center">
              <img
                v-if="campaign.platform === 'Instagram'"
                src="@/assets/images/instagram.svg"
                alt="Instagram"
                class="w-6 h-6"
              />
              <img
                v-else-if="campaign.platform === 'Twitter'"
                src="@/assets/images/twitter.svg"
                alt="Twitter"
                class="w-6 h-6"
              />
              <img
                v-else-if="campaign.platform === 'YouTube'"
                src="@/assets/images/youtube.svg"
                alt="YouTube"
                class="w-6 h-6"
              />
            </div>
            <div class="ml-3 flex justify-between flex-grow">
              <div class="flex items-center justify-between mb-1">
                <div>
                  <h4 class="font-medium text-gray-800">{{ campaign.title }}</h4>
                  <p class="text-sm text-gray-500">{{ campaign.platform }}</p>
                </div>
              </div>

              <div class="flex items-center justify-between text-sm mt-3">
                <span
                  :class="{
                    'bg-black text-white': campaign.status === 'active',
                    'bg-gray-100 text-gray-600': campaign.status === 'paused',
                  }"
                  class="px-2 mr-5 py-0.5 rounded-full text-xs capitalize"
                >
                  {{ campaign.status }}
                </span>
                <div>
                  <span class="text-gray-600">Budget</span>
                  <span class="ml-2 text-gray-900 font-medium">${{ campaign.budget }}</span>
                </div>
                <div class="progress ml-5">
                  <div>
                    <span class="text-gray-600">Progress</span>
                    <span class="ml-2 text-gray-900 font-medium">{{ campaign.completion }}%</span>
                  </div>
                  <div class="w-[100px] bg-gray-100 rounded-full h-1.5 mt-2">
                    <div
                      class="bg-black h-1.5 rounded-full"
                      :style="{ width: campaign.completion + '%' }"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import CampaignChart from '@/components/CreatorsDashboard/CampaignChart.vue'

export default {
  name: 'DashboardHomeView',
  components: {
    CampaignChart,
  },
  setup() {
    const authStore = useAuthStore()
    const user = computed(() => authStore.user)
    return { user }
  },
  data() {
    return {
      chartData: [
        { month: 'Jan', value: 400 },
        { month: 'Feb', value: 700 },
        { month: 'Mar', value: 500 },
        { month: 'Apr', value: 900 },
        { month: 'May', value: 800 },
        { month: 'Jun', value: 1200 },
      ],
      activeCampaigns: [
        {
          id: 1,
          title: 'Instagram Growth Boost',
          platform: 'Instagram',
          status: 'active',
          budget: 250,
          completion: 65,
        },
        {
          id: 2,
          title: 'Twitter Engagement',
          platform: 'Twitter',
          status: 'active',
          budget: 150,
          completion: 30,
        },
        {
          id: 3,
          title: 'YouTube Subscribers',
          platform: 'YouTube',
          status: 'paused',
          budget: 500,
          completion: 85,
        },
      ],
    }
  },
}
</script>
