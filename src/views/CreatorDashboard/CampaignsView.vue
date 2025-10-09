<template>
  <div class="p-4 md:p-6 space-y-4 md:space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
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

    <!-- Campaigns Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
      <!-- Campaign Cards -->
      <div
        v-for="campaign in campaigns"
        :key="campaign.id"
        class="bg-white rounded-xl border border-gray-200 p-4 md:p-6 space-y-3 md:space-y-4"
      >
        <div class="flex justify-between items-start">
          <div class="space-y-1">
            <h3 class="font-medium text-gray-900">{{ campaign.name }}</h3>
            <div class="flex items-center space-x-2">
              <img
                :src="getPlatformIcon(campaign.platform)"
                :alt="campaign.platform"
                class="w-4 h-4"
              />
              <span class="text-sm text-gray-500">{{ campaign.platform }}</span>
            </div>
          </div>
          <span
            class="px-2 py-1 text-xs rounded-full"
            :class="{
              'bg-green-100 text-green-700': campaign.status === 'Completed',
              'bg-black text-white': campaign.status === 'Active',
            }"
          >
            {{ campaign.status }}
          </span>
        </div>

        <!-- Progress Section -->
        <div class="space-y-2">
          <div class="flex justify-between items-center text-sm">
            <span class="text-gray-600">Progress</span>
            <span class="font-medium text-gray-900">{{ campaign.progress }}%</span>
          </div>
          <div class="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              class="h-full bg-black rounded-full"
              :style="{ width: `${campaign.progress}%` }"
            ></div>
          </div>
        </div>

        <!-- Budget -->
        <div class="flex justify-between items-center pt-2 border-t border-gray-100">
          <span class="text-sm text-gray-600">Budget:</span>
          <span class="font-medium text-gray-900">${{ campaign.budget }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import instagramIcon from '@/assets/social-icons/instagram.png'
import facebookIcon from '@/assets/social-icons/facebook.png'
import tiktokIcon from '@/assets/social-icons/tiktok.png'

export default {
  name: 'CampaignsView',
  data() {
    return {
      campaigns: [
        {
          id: 1,
          name: 'Instagram Growth Campaign',
          platform: 'Instagram',
          status: 'Active',
          progress: 89,
          budget: 123,
        },
        {
          id: 2,
          name: 'Facebook Engagement',
          platform: 'Facebook',
          status: 'Active',
          progress: 74,
          budget: 152,
        },
        {
          id: 3,
          name: 'TikTok Followers',
          platform: 'TikTok',
          status: 'Completed',
          progress: 92,
          budget: 209,
        },
        {
          id: 4,
          name: 'Instagram Reels Growth',
          platform: 'Instagram',
          status: 'Active',
          progress: 65,
          budget: 240,
        },
        {
          id: 5,
          name: 'Facebook Ads',
          platform: 'Facebook',
          status: 'Active',
          progress: 88,
          budget: 177,
        },
        {
          id: 6,
          name: 'TikTok Viral Push',
          platform: 'TikTok',
          status: 'Completed',
          progress: 79,
          budget: 242,
        },
      ],
    }
  },
  methods: {
    getPlatformIcon(platform) {
      const icons = {
        Instagram: instagramIcon,
        Facebook: facebookIcon,
        TikTok: tiktokIcon,
      }
      return icons[platform] || ''
    },
  },
}
</script>
