<template>
  <div class="p-4 md:p-6 space-y-4 md:space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
      <div>
        <h1 class="text-xl md:text-2xl font-bold text-gray-800">Reports & Analytics</h1>
        <p class="text-gray-500 mt-1">Track your campaign performance and ROI</p>
      </div>
      <button
        class="w-full sm:w-auto px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center justify-center space-x-2"
      >
        <span class="material-icons text-sm">download</span>
        <span>Export Report</span>
      </button>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      <!-- Total Campaigns -->
      <div class="bg-white rounded-xl border border-gray-200 p-4 md:p-6">
        <div class="flex justify-between items-start mb-4">
          <h3 class="text-gray-500">Total Campaigns</h3>
          <span class="material-icons text-purple-600">trending_up</span>
        </div>
        <div class="space-y-1">
          <p class="text-2xl font-bold">{{ loading ? '...' : (analyticsData?.overview?.total_campaigns?.value || 0) }}</p>
          <p class="text-sm text-green-500">{{ analyticsData?.overview?.total_campaigns?.growth || 0 }}% from last month</p>
        </div>
      </div>

      <!-- New Followers -->
      <div class="bg-white rounded-xl border border-gray-200 p-6">
        <div class="flex justify-between items-start mb-4">
          <h3 class="text-gray-500">New Followers</h3>
          <span class="material-icons text-purple-600">group</span>
        </div>
        <div class="space-y-1">
          <p class="text-2xl font-bold">{{ loading ? '...' : (analyticsData?.overview?.new_followers?.value || 0) }}</p>
          <p class="text-sm text-green-500">{{ analyticsData?.overview?.new_followers?.growth || 0 }}% from last month</p>
        </div>
      </div>

      <!-- Total Engagement -->
      <div class="bg-white rounded-xl border border-gray-200 p-6">
        <div class="flex justify-between items-start mb-4">
          <h3 class="text-gray-500">Total Engagement</h3>
          <span class="material-icons text-purple-600">favorite</span>
        </div>
        <div class="space-y-1">
          <p class="text-2xl font-bold">{{ loading ? '...' : (analyticsData?.overview?.total_engagement?.value || 0) }}</p>
          <p class="text-sm text-green-500">{{ analyticsData?.overview?.total_engagement?.growth || 0 }}% from last month</p>
        </div>
      </div>

      <!-- Avg. ROI -->
      <div class="bg-white rounded-xl border border-gray-200 p-6">
        <div class="flex justify-between items-start mb-4">
          <h3 class="text-gray-500">Avg. ROI</h3>
          <span class="material-icons text-purple-600">attach_money</span>
        </div>
        <div class="space-y-1">
          <p class="text-2xl font-bold">{{ loading ? '...' : (analyticsData?.overview?.avg_roi?.value || 0) }}%</p>
          <p class="text-sm text-green-500">{{ analyticsData?.overview?.avg_roi?.growth || 0 }}% from last month</p>
        </div>
      </div>
    </div>

    <!-- Chart Section -->
    <div class="bg-white rounded-xl border border-gray-200 p-4 md:p-6">
      <h3 class="text-base md:text-lg font-medium text-gray-800 mb-4 md:mb-6">Campaign Performance Over Time</h3>
      <div class="h-[300px] md:h-[400px] overflow-x-auto">
        <canvas ref="performanceChart"></canvas>
      </div>
    </div>

    <!-- Analytics Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
      <!-- Engagement Type Breakdown -->
      <div class="bg-white rounded-xl border border-gray-200 p-4 md:p-6">
        <h3 class="text-base md:text-lg font-medium text-gray-800 mb-4 md:mb-6">Engagement Type Breakdown</h3>
        <div class="h-[250px] md:h-[300px] flex items-center justify-center overflow-x-auto">
          <canvas ref="engagementChart"></canvas>
        </div>
      </div>

      <!-- Platform Performance -->
      <div class="bg-white rounded-xl border border-gray-200 p-4 md:p-6">
        <h3 class="text-base md:text-lg font-medium text-gray-800 mb-4 md:mb-6">Platform Performance</h3>
        <div class="h-[250px] md:h-[300px] overflow-x-auto">
          <canvas ref="platformChart"></canvas>
        </div>
      </div>
    </div>

    <!-- Top Performing Campaigns -->
    <div class="bg-white rounded-xl border border-gray-200 p-6">
      <h3 class="text-lg font-medium text-gray-800 mb-6">Top Performing Campaigns</h3>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-gray-200">
              <th class="text-left pb-4">Campaign</th>
              <th class="text-right pb-4">Spent</th>
              <th class="text-right pb-4">Gained</th>
              <th class="text-right pb-4">ROI</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="campaign in topCampaigns"
              :key="campaign.name"
              class="border-b border-gray-100"
            >
              <td class="py-4">
                <div class="flex items-center">
                  <img :src="campaign.icon" :alt="campaign.platform" class="w-5 h-5 mr-3" />
                  <div>
                    <p class="font-medium text-gray-900">{{ campaign.name }}</p>
                    <p class="text-sm text-gray-500">{{ campaign.platform }}</p>
                  </div>
                </div>
              </td>
              <td class="text-right py-4">{{ campaign.spent }}</td>
              <td class="text-right py-4">{{ campaign.gained }}</td>
              <td class="text-right py-4 text-green-500">{{ campaign.roi }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import { Chart, registerables } from 'chart.js'
import { auth } from '@/services/apiendpoints'
import instagramIcon from '@/assets/social-icons/instagram.png'
import twitterIcon from '@/assets/social-icons/twitter.png'
Chart.register(...registerables)

export default {
  name: 'ReportsView',
  data() {
    return {
      performanceChart: null,
      engagementChart: null,
      platformChart: null,
      analyticsData: null,
      loading: true,
      error: null,
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      chartData: {
        followers: [12000, 9000, 6000, 8000, 11000, 12000],
        engagement: [9000, 7000, 5000, 7500, 9500, 10000],
        roi: [2000, 2500, 2000, 2800, 3000, 3200],
      },
      engagementData: {
        labels: ['Followers', 'Likes', 'Comments', 'Shares'],
        data: [45, 30, 15, 10],
        colors: ['#A855F7', '#06B6D4', '#F59E0B', '#EF4444'],
      },
      platformData: {
        labels: ['Instagram', 'Twitter', 'YouTube', 'TikTok'],
        data: [2400, 1800, 1800, 800],
      },
      topCampaigns: [
        {
          name: 'Instagram Growth Pro',
          platform: 'Instagram',
          icon: instagramIcon,
          spent: '230',
          gained: '2,300',
          roi: '900%',
        },
        {
          name: 'Twitter Viral Boost',
          platform: 'Twitter',
          icon: twitterIcon,
          spent: '150',
          gained: '1,200',
          roi: '700%',
        },
      ],
    }
  },
  async mounted() {
    await this.fetchAnalytics()
    this.initPerformanceChart()
    this.initEngagementChart()
    this.initPlatformChart()
  },
  methods: {
    async fetchAnalytics() {
      try {
        this.loading = true
        this.error = null
        const response = await auth.getAnalytics()
        this.analyticsData = response.data
        this.updateDataFromAnalytics()
      } catch (error) {
        this.error = 'Failed to load analytics data'
        console.error('Error fetching analytics:', error)
      } finally {
        this.loading = false
      }
    },
    updateDataFromAnalytics() {
      if (!this.analyticsData) return

      // Update overview stats
      if (this.analyticsData.overview) {
        // This will be used in template bindings
      }

      // Update performance over time chart
      if (this.analyticsData.performance_over_time) {
        this.months = this.analyticsData.performance_over_time.map(item => item.month)
        this.chartData.followers = this.analyticsData.performance_over_time.map(item => item.new_followers)
        this.chartData.engagement = this.analyticsData.performance_over_time.map(item => item.engagement)
        this.chartData.roi = this.analyticsData.performance_over_time.map(item => item.roi)
      }

      // Update engagement breakdown
      if (this.analyticsData.engagement_breakdown) {
        this.engagementData.labels = Object.keys(this.analyticsData.engagement_breakdown).map(key => this.analyticsData.engagement_breakdown[key].label)
        this.engagementData.data = Object.values(this.analyticsData.engagement_breakdown).map(item => item.value)
      }

      // Update platform performance
      if (this.analyticsData.platform_performance) {
        this.platformData.labels = this.analyticsData.platform_performance.map(item => item.platform_name)
        this.platformData.data = this.analyticsData.platform_performance.map(item => item.total_engagement)
      }

      // Update top campaigns
      if (this.analyticsData.top_campaigns) {
        this.topCampaigns = this.analyticsData.top_campaigns.map(campaign => ({
          name: campaign.campaign,
          platform: campaign.platform,
          icon: this.getPlatformIcon(campaign.platform),
          spent: campaign.spent,
          gained: campaign.gained,
          roi: campaign.roi,
        }))
      }
    },
    getPlatformIcon(platform) {
      const icons = {
        instagram: instagramIcon,
        twitter: twitterIcon,
        // Add more platforms as needed
      }
      return icons[platform] || instagramIcon // Default to instagram icon
    },
    initPerformanceChart() {
      const ctx = this.$refs.performanceChart.getContext('2d')

      this.performanceChart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: this.months,
          datasets: [
            {
              label: 'New Followers',
              data: this.chartData.followers,
              borderColor: 'rgb(99, 102, 241)',
              backgroundColor: 'rgba(99, 102, 241, 0.1)',
              tension: 0.4,
              fill: true,
            },
            {
              label: 'Engagement',
              data: this.chartData.engagement,
              borderColor: 'rgb(168, 85, 247)',
              backgroundColor: 'rgba(168, 85, 247, 0.1)',
              tension: 0.4,
              fill: true,
            },
            {
              label: 'ROI',
              data: this.chartData.roi,
              borderColor: 'rgb(251, 146, 60)',
              backgroundColor: 'rgba(251, 146, 60, 0.1)',
              tension: 0.4,
              fill: true,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: {
              beginAtZero: true,
              grid: {
                drawBorder: false,
                color: 'rgba(0, 0, 0, 0.1)',
              },
              ticks: {
                callback: function (value) {
                  return value.toLocaleString()
                },
              },
            },
            x: {
              grid: {
                display: false,
              },
            },
          },
          plugins: {
            legend: {
              position: 'top',
              align: 'end',
            },
          },
        },
      })
    },
    initEngagementChart() {
      const ctx = this.$refs.engagementChart.getContext('2d')

      this.engagementChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: this.engagementData.labels,
          datasets: [
            {
              data: this.engagementData.data,
              backgroundColor: this.engagementData.colors,
              borderWidth: 0,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'right',
              labels: {
                usePointStyle: true,
                padding: 20,
              },
            },
          },
        },
      })
    },
    initPlatformChart() {
      const ctx = this.$refs.platformChart.getContext('2d')

      this.platformChart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: this.platformData.labels,
          datasets: [
            {
              data: this.platformData.data,
              backgroundColor: '#06B6D4',
              borderRadius: 4,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false,
            },
          },
          scales: {
            y: {
              beginAtZero: true,
              grid: {
                drawBorder: false,
                color: 'rgba(0, 0, 0, 0.1)',
              },
              ticks: {
                callback: function (value) {
                  return value.toLocaleString()
                },
              },
            },
            x: {
              grid: {
                display: false,
              },
            },
          },
        },
      })
    },
  },
  beforeUnmount() {
    if (this.performanceChart) this.performanceChart.destroy()
    if (this.engagementChart) this.engagementChart.destroy()
    if (this.platformChart) this.platformChart.destroy()
  },
}
</script>
