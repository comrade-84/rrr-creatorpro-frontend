<template>
  <div class="p-3 sm:p-4 md:p-6">
    <h1 class="text-xl sm:text-2xl font-semibold mb-1">Reports & Analytics</h1>
    <p class="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">
      Track your performance and earnings over time
    </p>

    <!-- Statistics Cards -->
    <div
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8"
    >
      <!-- Total Tasks Card -->
      <div class="bg-white p-4 sm:p-6 rounded-lg border">
        <div class="flex items-center justify-between mb-3 sm:mb-4">
          <h3 class="text-xs sm:text-sm font-medium text-gray-500">Total Tasks</h3>
          <span class="material-icons text-purple-500 text-xl sm:text-2xl">task_alt</span>
        </div>
        <div class="flex items-end justify-between">
          <div>
            <p class="text-xl sm:text-2xl font-semibold mb-1">156</p>
            <p class="text-xs sm:text-sm text-purple-500">This month</p>
          </div>
        </div>
      </div>

      <!-- Total Earnings Card -->
      <div class="bg-white p-6 rounded-lg border">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-sm font-medium text-gray-500">Total Earnings</h3>
          <span class="material-icons text-green-500">payments</span>
        </div>
        <div class="flex items-end justify-between">
          <div>
            <p class="text-2xl font-semibold mb-1">$247.5</p>
            <p class="text-sm text-green-500">This month</p>
          </div>
        </div>
      </div>

      <!-- Average per Task Card -->
      <div class="bg-white p-6 rounded-lg border">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-sm font-medium text-gray-500">Avg per Task</h3>
          <span class="material-icons text-blue-500">trending_up</span>
        </div>
        <div class="flex items-end justify-between">
          <div>
            <p class="text-2xl font-semibold mb-1">$1.59</p>
            <p class="text-sm text-blue-500">Average earning</p>
          </div>
        </div>
      </div>

      <!-- Success Rate Card -->
      <div class="bg-white p-6 rounded-lg border">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-sm font-medium text-gray-500">Success Rate</h3>
          <span class="material-icons text-orange-500">verified</span>
        </div>
        <div class="flex items-end justify-between">
          <div>
            <p class="text-2xl font-semibold mb-1">94.2%</p>
            <p class="text-sm text-orange-500">Task approval rate</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Charts Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
      <!-- Weekly Task Performance -->
      <div class="bg-white p-4 sm:p-6 rounded-lg border">
        <h3 class="text-base sm:text-lg font-medium mb-4 sm:mb-6">Weekly Task Performance</h3>
        <WeeklyTaskChart :data="weeklyTaskData" />
      </div>

      <!-- Earnings Growth Trend -->
      <div class="bg-white p-6 rounded-lg border">
        <h3 class="text-lg font-medium mb-6">Earnings Growth Trend</h3>
        <EarningsChart :data="earningsData" />
      </div>
    </div>

    <!-- Distribution Charts Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 md:gap-6 mt-4 sm:mt-6">
      <!-- Task Type Distribution -->
      <div class="bg-white p-4 sm:p-6 rounded-lg border">
        <h3 class="text-base sm:text-lg font-medium mb-4 sm:mb-6">Task Type Distribution</h3>
        <TaskDistributionChart :data="taskTypeData" />
      </div>

      <!-- Platform Distribution -->
      <div class="bg-white p-6 rounded-lg border">
        <h3 class="text-lg font-medium mb-6">Platform Distribution</h3>
        <PlatformDistributionChart :data="platformData" />
      </div>
    </div>

    <!-- Performance Summary Section -->
    <div class="bg-white rounded-lg border p-4 sm:p-6 mt-4 sm:mt-6">
      <h3 class="text-base sm:text-lg font-medium mb-4 sm:mb-6">Performance Summary</h3>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <!-- Top Performing Platform -->
        <div class="flex items-start gap-3 sm:gap-4">
          <div
            class="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-pink-50 flex items-center justify-center"
          >
            <span class="material-icons text-pink-500 text-xl sm:text-2xl">trending_up</span>
          </div>
          <div>
            <h4 class="text-sm sm:text-base font-medium mb-0.5 sm:mb-1">Top Performing Platform</h4>
            <p class="text-xs sm:text-sm text-gray-600">Instagram (65% of tasks)</p>
          </div>
        </div>

        <!-- Most Common Task Type -->
        <div class="flex items-start gap-4">
          <div class="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center">
            <span class="material-icons text-purple-500">verified</span>
          </div>
          <div>
            <h4 class="font-medium mb-1">Most Common Task Type</h4>
            <p class="text-gray-600">Follow (45% of tasks)</p>
          </div>
        </div>

        <!-- Best Performance Day -->
        <div class="flex items-start gap-4">
          <div class="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
            <span class="material-icons text-blue-500">calendar_today</span>
          </div>
          <div>
            <h4 class="font-medium mb-1">Best Performance Day</h4>
            <p class="text-gray-600">Friday (avg 4.2 tasks/day)</p>
          </div>
        </div>
      </div>

      <!-- Performance Insights -->
      <div class="bg-purple-50 rounded-lg p-3 sm:p-4 md:p-6">
        <div class="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
          <div
            class="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white flex items-center justify-center"
          >
            <span class="material-icons text-purple-500 text-xl sm:text-2xl">lightbulb</span>
          </div>
          <div class="flex-1">
            <h4 class="text-sm sm:text-base font-medium mb-2 sm:mb-3">Performance Insights</h4>
            <ul class="space-y-2 text-gray-600 text-sm">
              <li class="flex items-start sm:items-center gap-2">
                <span class="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                Your task completion rate has improved by 12% this month
              </li>
              <li class="flex items-center gap-2">
                <span class="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                Instagram tasks tend to have higher approval rates (98.5%)
              </li>
              <li class="flex items-center gap-2">
                <span class="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                Comment tasks offer the highest average earnings ($2.85 per task)
              </li>
              <li class="flex items-center gap-2">
                <span class="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                You're most active on weekdays with consistent performance
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import WeeklyTaskChart from '@/components/TaskerDashboard/WeeklyTaskChart.vue'
import EarningsChart from '@/components/TaskerDashboard/EarningsChart.vue'
import TaskDistributionChart from '@/components/TaskerDashboard/TaskDistributionChart.vue'
import PlatformDistributionChart from '@/components/TaskerDashboard/PlatformDistributionChart.vue'

export default {
  name: 'Reports',
  components: {
    WeeklyTaskChart,
    EarningsChart,
    TaskDistributionChart,
    PlatformDistributionChart,
  },
  data() {
    return {
      weeklyTaskData: [12, 18, 14, 22, 16, 24],
      earningsData: [100, 130, 140, 150, 180, 220],
      taskTypeData: {
        Follow: 45,
        Share: 5,
        Comment: 20,
        Like: 30,
      },
      platformData: {
        Instagram: 65,
        TikTok: 25,
        Twitter: 10,
      },
    }
  },
}
</script>

<style scoped></style>
