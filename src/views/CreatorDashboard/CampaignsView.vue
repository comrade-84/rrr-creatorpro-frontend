<template>
  <div class="p-4 md:p-6 space-y-4 md:space-y-6">
    <!-- Header -->
    <div
      class="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0"
    >
      <div>
        <h1 class="text-xl md:text-2xl font-bold text-gray-800">Campaigns</h1>
        <p class="text-gray-500 mt-1">Manage your social growth campaigns</p>
      </div>
      <router-link
        to="/creator-dashboard/campaigns/create"
        class="w-full sm:w-auto px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center justify-center sm:justify-start space-x-2"
      >
        <span class="material-icons text-sm">add</span>
        <span>Create Campaign</span>
      </router-link>
    </div>

    <!-- Loading State -->
    <div v-if="isLoading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
      <div
        v-for="n in 6"
        :key="n"
        class="bg-white rounded-xl border border-gray-200 p-4 md:p-6 space-y-3 md:space-y-4 animate-pulse"
      >
        <div class="flex justify-between items-start">
          <div class="space-y-2">
            <div class="h-4 bg-gray-200 rounded w-32"></div>
            <div class="h-4 bg-gray-200 rounded w-24"></div>
          </div>
          <div class="h-6 bg-gray-200 rounded w-16"></div>
        </div>
        <div class="space-y-2">
          <div class="h-4 bg-gray-200 rounded w-full"></div>
          <div class="h-2 bg-gray-200 rounded w-full"></div>
        </div>
        <div class="pt-2 border-t border-gray-100">
          <div class="h-4 bg-gray-200 rounded w-20"></div>
        </div>
      </div>
    </div>

    <!-- Campaigns Grid -->
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
      <!-- Campaign Cards -->
      <div
        v-for="campaign in campaigns"
        :key="campaign.id"
        class="bg-white rounded-xl border border-gray-200 p-4 md:p-6 space-y-3 md:space-y-4"
      >
        <div class="flex justify-between items-start">
          <div class="space-y-1">
            <h3 class="font-medium text-gray-900">{{ campaign.title }}</h3>
            <div class="flex items-center space-x-2">
              <img
                :src="getPlatformIcon(campaign.platform)"
                :alt="campaign.platform"
                class="w-4 h-4"
              />
              <span class="text-sm text-gray-500 capitalize">{{ campaign.platform }}</span>
            </div>
          </div>
          <span
            class="px-2 py-1 text-xs rounded-full capitalize"
            :class="{
              'bg-green-100 text-green-700': campaign.status === 'completed',
              'bg-black text-white': campaign.status === 'active',
              'bg-yellow-100 text-yellow-700': campaign.status === 'pending',
            }"
          >
            {{ campaign.status }}
          </span>
        </div>

        <!-- Progress Section -->
        <div class="space-y-2">
          <div class="flex justify-between items-center text-sm">
            <span class="text-gray-600">Progress</span>
            <span class="font-medium text-gray-900">
              {{ calculateProgress(campaign.achieved_quantity, campaign.target_quantity) }}%
            </span>
          </div>
          <div class="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              class="h-full bg-black rounded-full"
              :style="{
                width: `${calculateProgress(campaign.achieved_quantity, campaign.target_quantity)}%`,
              }"
            ></div>
          </div>
        </div>

        <!-- Budget -->
        <div class="flex justify-between items-center pt-2 border-t border-gray-100">
          <span class="text-sm text-gray-600">Budget:</span>
          <span class="font-medium text-gray-900">₦{{ campaign.total_cost }}</span>
        </div>
      </div>
    </div>

    <!-- Pagination -->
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
          <button
            v-for="page in pageNumbers"
            :key="page"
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

    <!-- Empty State -->
    <div v-if="!isLoading && campaigns.length === 0" class="text-center py-12">
      <div class="text-gray-400 mb-4">No campaigns found</div>
      <router-link
        to="/creator-dashboard/campaigns/create"
        class="inline-flex items-center px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg space-x-2"
      >
        <span class="material-icons text-sm">add</span>
        <span>Create Your First Campaign</span>
      </router-link>
    </div>
  </div>
  <Toaster position="top-right" :richColors="true" />
</template>

<script>
import instagramIcon from '@/assets/social-icons/instagram.png'
import facebookIcon from '@/assets/social-icons/facebook.png'
import tiktokIcon from '@/assets/social-icons/tiktok.png'
import auth from '@/services/apiendpoints'
import { toast, Toaster } from 'vue-sonner'
import 'vue-sonner/style.css'

export default {
  name: 'CampaignsView',
  components: {
    Toaster,
  },
  data() {
    return {
      isLoading: true,
      campaigns: [],
      pagination: {
        currentPage: 1,
        lastPage: 1,
        total: 0,
      },
    }
  },
  methods: {
    getPlatformIcon(platform) {
      const icons = {
        instagram: instagramIcon,
        facebook: facebookIcon,
        tiktok: tiktokIcon,
      }
      return icons[platform] || ''
    },
    calculateProgress(achieved, target) {
      return Math.round((achieved / target) * 100)
    },
    async fetchCampaigns(page = 1) {
      this.isLoading = true
      try {
        console.log('Fetching campaigns for page:', page)
        const response = await auth.getCampaigns(page)
        console.log('API Response:', response.data)
        this.campaigns = response.data.data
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

    async changePage(page) {
      if (page >= 1 && page <= this.pagination.lastPage && page !== this.pagination.currentPage) {
        await this.fetchCampaigns(page)
      }
    },
  },
  computed: {
    pageNumbers: function () {
      const pages = []
      for (let i = 1; i <= this.pagination.lastPage; i++) {
        pages.push(i)
      }
      return pages
    },
  },
  created() {
    this.fetchCampaigns()
  },
}
</script>
