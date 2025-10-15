<template>
  <div class="p-4 md:p-6 space-y-4 md:space-y-6">
    <!-- Header Section -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h1 class="text-xl md:text-2xl font-bold text-gray-800">Dashboard Overview</h1>
        <p class="text-gray-500 mt-1">Track your social growth campaigns</p>
      </div>
      <router-link
        to="/creator-dashboard/campaigns/create"
        class="w-full sm:w-auto px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center justify-center sm:justify-start space-x-2"
      >
        <span class="material-icons text-sm">add</span>
        <span>Create Campaign</span>
      </router-link>
    </div>

    <!-- Wallet Balance Card -->
    <div
      class="bg-gradient-to-r from-purple-600 via-blue-500 to-orange-400 p-4 md:p-6 rounded-2xl text-white"
    >
      <div class="flex items-center mb-4">
        <span class="material-icons mr-2">account_balance_wallet</span>
        <span class="font-medium">Wallet Balance</span>
      </div>
      <div class="text-2xl md:text-3xl font-bold mb-2">
        ₦{{ walletStats.current_balance || '0.00' }}
      </div>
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
        <div class="text-3xl font-bold text-gray-900 mb-2">{{ activeCampaigns.length }}</div>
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
        <div class="text-3xl font-bold text-gray-900 mb-2">{{ completedCampaigns.length }}</div>
        <div class="flex items-center text-green-500">
          <span class="material-icons text-sm mr-1">arrow_upward</span>
          <span>Total completed</span>
        </div>
      </div>

      <!-- Total Spent -->
      <div class="bg-white p-6 rounded-xl border border-gray-200">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-medium text-gray-800">Total Spent</h3>
          <span class="material-icons text-gray-400">trending_up</span>
        </div>
        <div class="text-3xl font-bold text-gray-900 mb-2">
          ₦{{ walletStats.total_spent || '0.00' }}
        </div>
        <div class="flex items-center text-green-500">
          <span class="material-icons text-sm mr-1">account_balance</span>
          <span>Total campaign spend</span>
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

      <!-- Loading State -->
      <div v-if="isLoading" class="space-y-3 md:space-y-4">
        <div v-for="n in 3" :key="n" class="p-4 rounded-lg border border-gray-100 animate-pulse">
          <div class="flex items-center">
            <div class="w-8 h-8 bg-gray-200 rounded-full"></div>
            <div class="ml-3 flex justify-between flex-grow">
              <div>
                <div class="h-4 bg-gray-200 rounded w-48 mb-2"></div>
                <div class="h-3 bg-gray-200 rounded w-24"></div>
              </div>
              <div class="flex items-center space-x-4">
                <div class="h-6 bg-gray-200 rounded w-16"></div>
                <div class="h-4 bg-gray-200 rounded w-24"></div>
                <div class="h-4 bg-gray-200 rounded w-32"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- No Campaigns Message -->
      <div v-else-if="activeCampaigns.length === 0" class="text-center py-8">
        <p class="text-gray-500">No active campaigns found</p>
        <router-link
          to="/creator-dashboard/campaigns/create"
          class="inline-flex items-center px-4 py-2 mt-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
        >
          <span class="material-icons mr-2">add</span>
          Create Campaign
        </router-link>
      </div>

      <!-- Campaigns List -->
      <div v-else class="space-y-3 md:space-y-4">
        <div
          v-for="campaign in activeCampaigns"
          :key="campaign.id"
          class="p-4 rounded-lg border border-gray-100"
        >
          <div class="flex items-center">
            <div class="w-8 h-8 flex items-center justify-center">
              <img
                v-if="campaign.platform === 'instagram'"
                src="@/assets/images/instagram.svg"
                alt="Instagram"
                class="w-6 h-6"
              />
              <img
                v-else-if="campaign.platform === 'twitter'"
                src="@/assets/images/twitter.svg"
                alt="Twitter"
                class="w-6 h-6"
              />
              <img
                v-else-if="campaign.platform === 'youTube'"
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
                  <span class="ml-2 text-gray-900 font-medium">₦{{ campaign.total_cost }}</span>
                </div>
                <div class="progress ml-5">
                  <div>
                    <span class="text-gray-600">Progress</span>
                    <span class="ml-2 text-gray-900 font-medium"
                      >{{ calculateProgress(campaign) }}%</span
                    >
                  </div>
                  <div class="w-[100px] bg-gray-100 rounded-full h-1.5 mt-2">
                    <div
                      class="bg-black h-1.5 rounded-full"
                      :style="{ width: calculateProgress(campaign) + '%' }"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="!isLoading && campaigns.length > 0" class="mt-6 flex justify-center">
        <div class="flex items-center space-x-2">
          <button
            @click="changePage(pagination.currentPage - 1)"
            :disabled="pagination.currentPage === 1"
            class="px-3 py-2 rounded-lg border text-sm flex items-center space-x-1"
            :class="
              pagination.currentPage === 1
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'hover:bg-gray-50'
            "
          >
            <span class="material-icons text-sm">chevron_left</span>
            <span>Previous</span>
          </button>

          <div class="flex items-center space-x-1">
            <template v-for="page in pageNumbers" :key="page">
              <span v-if="page === '...'" class="px-2">...</span>
              <button
                v-else
                @click="changePage(page)"
                class="px-3 py-2 rounded-lg border text-sm"
                :class="
                  page === pagination.currentPage
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'hover:bg-gray-50'
                "
              >
                {{ page }}
              </button>
            </template>
          </div>

          <button
            @click="changePage(pagination.currentPage + 1)"
            :disabled="pagination.currentPage === pagination.lastPage"
            class="px-3 py-2 rounded-lg border text-sm flex items-center space-x-1"
            :class="
              pagination.currentPage === pagination.lastPage
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'hover:bg-gray-50'
            "
          >
            <span>Next</span>
            <span class="material-icons text-sm">chevron_right</span>
          </button>
        </div>
      </div>
    </div>
  </div>

  <Toaster position="top-right" richColors/>
</template>

<script>
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import CampaignChart from '@/components/CreatorsDashboard/CampaignChart.vue'
import auth from '@/services/apiendpoints'
import { toast, Toaster } from 'vue-sonner'
import 'vue-sonner/style.css'

export default {
  name: 'DashboardHomeView',
  components: {
    CampaignChart,
    Toaster,
  },
  setup() {
    const authStore = useAuthStore()
    const user = computed(() => authStore.user)
    return { user }
  },
  computed: {
    activeCampaigns() {
      return this.campaigns.filter((campaign) => campaign.status === 'active')
    },
    completedCampaigns() {
      return this.campaigns.filter((campaign) => campaign.status === 'completed')
    },
    pageNumbers() {
      const total = this.pagination.lastPage
      const current = this.pagination.currentPage

      // Always show first and last page
      let pages = [1]

      // Add pages around current page
      for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) {
        pages.push(i)
      }

      // Add last page if not already included
      if (total > 1) {
        pages.push(total)
      }

      // Add ellipsis
      pages = pages.reduce((acc, curr, i, arr) => {
        if (i > 0 && curr - arr[i - 1] > 1) {
          acc.push('...')
        }
        acc.push(curr)
        return acc
      }, [])

      return pages
    },
  },
  data() {
    return {
      walletStats: {
        total_deposits: '0.00',
        total_spent: '0.00',
        current_balance: '0.00',
      },
      campaigns: [],
      pagination: {
        currentPage: 1,
        lastPage: 1,
        total: 0,
      },
      chartData: [
        { month: 'Jan', value: 400 },
        { month: 'Feb', value: 700 },
        { month: 'Mar', value: 500 },
        { month: 'Apr', value: 900 },
        { month: 'May', value: 800 },
        { month: 'Jun', value: 1200 },
      ],
      isLoading: false,
    }
  },

  methods: {
    changePage(page) {
      if (page === '...') return
      if (page >= 1 && page <= this.pagination.lastPage) {
        this.pagination.currentPage = page
        this.fetchCampaigns(page)
      }
    },
    calculateProgress(campaign) {
      return Math.round((campaign.achieved_quantity / campaign.target_quantity) * 100)
    },
    async fetchWalletStats() {
      try {
        const response = await auth.getWalletStats()
        this.walletStats = response.data
        toast.success('Wallet statistics fetched successfully')
      } catch (error) {
        console.error('Error fetching wallet stats:', error)
        toast.error('Failed to load wallet statistics')
      }
    },
    async fetchCampaigns(page = 1) {
      this.isLoading = true
      try {
        console.log('Fetching campaigns for page:', page)
        const response = await auth.getCampaigns(page)
        console.log('API Response:', response.data)
        this.campaigns = response.data.data
        console.log(this.campaigns)

        this.pagination = {
          currentPage: response.data.current_page,
          lastPage: response.data.last_page,
          total: response.data.total,
        }
        toast.success(`Showing page ${this.pagination.currentPage} of ${this.pagination.lastPage}`)
      } catch (error) {
        console.error('Error fetching campaigns:', error)
        toast.error('Failed to load campaigns')
      } finally {
        this.isLoading = false
      }
    },
  },

  mounted() {
    this.fetchWalletStats()
    this.fetchCampaigns()
  },
}
</script>
