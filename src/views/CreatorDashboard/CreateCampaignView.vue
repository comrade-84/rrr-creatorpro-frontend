<template>
  <div class="p-4 md:p-6 max-w-4xl mx-auto">
    <!-- Header -->
    <div class="flex items-center space-x-2 mb-6 md:mb-8">
      <button @click="$router.back()" class="text-gray-500 hover:text-gray-700">
        <span class="material-icons">arrow_back</span>
      </button>
      <h1 class="text-xl md:text-2xl font-bold text-gray-800">Create New Campaign</h1>
    </div>

    <!-- Steps Indicator -->
    <div class="flex flex-col sm:flex-row items-start sm:items-center justify-start sm:justify-between mb-6 md:mb-8 space-y-4 sm:space-y-0">
      <div v-for="(step, index) in steps" :key="step.title" class="flex items-center w-full sm:w-auto">
        <div
          class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium"
          :class="{
            'bg-purple-600 text-white': currentStep >= index + 1,
            'bg-gray-100 text-gray-500': currentStep < index + 1,
          }"
        >
          {{ index + 1 }}
        </div>
        <span
          class="ml-2 text-sm font-medium whitespace-nowrap"
          :class="{
            'text-purple-600': currentStep >= index + 1,
            'text-gray-500': currentStep < index + 1,
          }"
        >
          {{ step.title }}
        </span>
        <div
          v-if="index < steps.length - 1"
          class="hidden sm:block w-16 md:w-24 h-0.5 mx-2 md:mx-4"
          :class="{
            'bg-purple-600': currentStep > index + 1,
            'bg-gray-200': currentStep <= index + 1,
          }"
        ></div>
      </div>
    </div>

    <!-- Step Content -->
    <div class="bg-white rounded-xl border border-gray-200 p-4 md:p-6">
      <!-- Step 1: Select Platform -->
      <div v-if="currentStep === 1">
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Campaign Title</label>
            <input
              v-model="campaignData.title"
              type="text"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              placeholder="Enter campaign title"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Select Platform</label>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
              <button
                v-for="platform in platforms"
                :key="platform.name"
                @click="selectPlatform(platform.name)"
                class="p-4 border rounded-xl text-left hover:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500 flex items-center sm:block"
                :class="{
                  'border-purple-500 bg-purple-50': campaignData.platform === platform.name,
                }"
              >
                <img :src="platform.icon" :alt="platform.name" class="w-6 h-6 sm:mb-2 mr-3 sm:mr-0" />
                <span class="font-medium">{{ platform.name }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Step 2: Set Goal -->
      <div v-if="currentStep === 2">
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Creator's URL</label>
            <input
              v-model="campaignData.creatorUrl"
              type="url"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              :placeholder="`Enter your ${campaignData.platform} profile URL`"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Engagement Type</label>
            <select
              v-model="campaignData.engagementType"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            >
              <option value="">Select engagement type</option>
              <option
                v-for="type in availableEngagementTypes"
                :key="type.value"
                :value="type.value"
              >
                {{ type.label }} (${{ type.price }}/each)
              </option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Target Amount</label>
            <input
              v-model.number="campaignData.targetAmount"
              type="number"
              min="1"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              placeholder="Enter target amount"
            />
          </div>
        </div>
      </div>

      <!-- Step 3: Budget & Payment -->
      <div v-if="currentStep === 3">
        <div class="space-y-6">
          <!-- Campaign Preview -->
          <div class="bg-purple-50 rounded-lg p-4">
            <h3 class="font-medium text-purple-800 mb-3">Campaign Preview</h3>
            <div class="space-y-2">
              <div class="flex justify-between">
                <span class="text-gray-600">Platform:</span>
                <span class="font-medium">{{ campaignData.platform }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600">Engagement Type:</span>
                <span class="font-medium capitalize">{{ campaignData.engagementType }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600">Target Amount:</span>
                <span class="font-medium">{{ campaignData.targetAmount }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600">Estimated Cost:</span>
                <span class="font-medium">${{ estimatedCost }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600">Estimated Delivery:</span>
                <span class="font-medium">3-5 days</span>
              </div>
            </div>
          </div>

          <!-- Payment will be added here -->
        </div>
      </div>
    </div>

    <!-- Navigation Buttons -->
    <div class="flex justify-between mt-6">
      <button
        v-if="currentStep > 1"
        @click="currentStep--"
        class="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center space-x-2"
      >
        Previous
      </button>
      <button
        v-if="currentStep < 3"
        @click="nextStep"
        class="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center space-x-2 ml-auto"
      >
        <span>Next</span>
      </button>
      <button
        v-else
        @click="submitCampaign"
        class="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center space-x-2 ml-auto"
      >
        Submit Campaign
      </button>
    </div>
  </div>
</template>

<script>
import instagramIcon from '@/assets/social-icons/instagram.png'
import facebookIcon from '@/assets/social-icons/facebook.png'
import tiktokIcon from '@/assets/social-icons/tiktok.png'
import xIcon from '@/assets/social-icons/twitter.png'
import youtubeIcon from '@/assets/social-icons/youtube.png'

export default {
  name: 'CreateCampaignView',
  data() {
    return {
      currentStep: 1,
      steps: [{ title: 'Select Platform' }, { title: 'Set Goal' }, { title: 'Budget & Payment' }],
      platforms: [
        {
          name: 'Instagram',
          icon: instagramIcon,
        },
        {
          name: 'Facebook',
          icon: facebookIcon,
        },
        {
          name: 'TikTok',
          icon: tiktokIcon,
        },
        {
          name: 'X',
          icon: xIcon,
        },
        {
          name: 'Youtube',
          icon: youtubeIcon,
        },
      ],
      engagementTypes: {
        Instagram: [
          { value: 'followers', label: 'Followers', price: '0.10' },
          { value: 'likes', label: 'Likes', price: '0.05' },
          { value: 'comments', label: 'Comments', price: '0.15' },
          { value: 'shares', label: 'Shares', price: '0.20' },
        ],
        Facebook: [
          { value: 'followers', label: 'Followers', price: '0.12' },
          { value: 'likes', label: 'Likes', price: '0.06' },
          { value: 'comments', label: 'Comments', price: '0.18' },
          { value: 'shares', label: 'Shares', price: '0.25' },
        ],
        TikTok: [
          { value: 'followers', label: 'Followers', price: '0.08' },
          { value: 'likes', label: 'Likes', price: '0.04' },
          { value: 'comments', label: 'Comments', price: '0.12' },
          { value: 'shares', label: 'Shares', price: '0.15' },
        ],
      },
      campaignData: {
        title: '',
        platform: '',
        creatorUrl: '',
        engagementType: '',
        targetAmount: null,
      },
    }
  },
  computed: {
    availableEngagementTypes() {
      return this.campaignData.platform ? this.engagementTypes[this.campaignData.platform] : []
    },
    estimatedCost() {
      if (
        !this.campaignData.targetAmount ||
        !this.campaignData.engagementType ||
        !this.campaignData.platform
      )
        return 0
      const selectedType = this.engagementTypes[this.campaignData.platform].find(
        (type) => type.value === this.campaignData.engagementType,
      )
      return selectedType
        ? (this.campaignData.targetAmount * parseFloat(selectedType.price)).toFixed(2)
        : 0
    },
  },
  methods: {
    selectPlatform(platform) {
      this.campaignData.platform = platform
    },
    nextStep() {
      if (this.currentStep === 1) {
        if (!this.campaignData.title || !this.campaignData.platform) {
          alert('Please fill in all fields before proceeding')
          return
        }
      } else if (this.currentStep === 2) {
        if (
          !this.campaignData.creatorUrl ||
          !this.campaignData.engagementType ||
          !this.campaignData.targetAmount
        ) {
          alert('Please fill in all fields before proceeding')
          return
        }
        // Basic URL validation
        if (!this.isValidUrl(this.campaignData.creatorUrl)) {
          alert('Please enter a valid URL')
          return
        }
      }
      this.currentStep++
    },
    isValidUrl(url) {
      try {
        new URL(url)
        return true
      } catch (error) {
        return false
      }
    },
    submitCampaign() {
      // Here you would typically make an API call to create the campaign
      console.log('Submitting campaign:', this.campaignData)
      // Navigate back to campaigns list after successful creation
      this.$router.push('/creator-dashboard/campaigns')
    },
  },
}
</script>
