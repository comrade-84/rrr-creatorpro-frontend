<template>
  <div class="space-y-4 sm:space-y-6">
    <!-- Welcome Section -->
    <div class="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-4 sm:p-6 text-white">
      <h1 class="text-2xl font-bold mb-2">Welcome back, John! 👋</h1>
      <p class="text-purple-100">You've completed 24 tasks this week. Keep up the great work!</p>
    </div>

    <!-- Wallet Balance Card -->
    <div
      class="wallet-card rounded-xl p-4 sm:p-6 flex flex-col justify-between bg-gradient-to-br from-orange-400 to-orange-600 text-white relative"
      style="min-height: 120px"
    >
      <div class="flex items-center justify-between mb-6">
        <div class="flex items-center space-x-2">
          <Wallet class="w-5 h-5" />
          <span class="text-base font-normal">Wallet Balance</span>
        </div>
        <button
          class="bg-white/30 text-white text-sm font-semibold px-4 py-1.5 rounded-md hover:bg-white/40 transition"
        >
          Withdraw
        </button>
      </div>
      <div>
        <div class="text-2xl font-bold">${{ user?.wallet_balance || '0.00' }}</div>
        <div class="text-sm text-white/80 mt-1">Available for withdrawal</div>
      </div>
    </div>

    <!-- KPI Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      <Card>
        <CardHeader class="flex flex-row pb-2">
          <CardTitle class="text-sm font-medium text-gray-600">Tasks Completed</CardTitle>
          <CheckCircle class="h-4 w-4 text-green-600" />
        </CardHeader>
        <CardContent>
          <div class="text-2xl font-bold text-gray-900">156</div>
          <p class="text-xs text-green-600 flex items-center mt-1">
            <TrendingUp class="w-3 h-3 mr-1" />
            +12% from last week
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader class="flex flex-row pb-2">
          <CardTitle class="text-sm font-medium text-gray-600">Pending Tasks</CardTitle>
          <Clock class="h-4 w-4 text-orange-600" />
        </CardHeader>
        <CardContent>
          <div class="text-2xl font-bold text-gray-900">8</div>
          <p class="text-xs text-gray-600 mt-1">Awaiting review</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader class="flex flex-row pb-2">
          <CardTitle class="text-sm font-medium text-gray-600">Total Earned</CardTitle>
          <DollarSign class="h-4 w-4 text-purple-600" />
        </CardHeader>
        <CardContent>
          <div class="text-2xl font-bold text-gray-900">$1,247.50</div>
          <p class="text-xs text-purple-600 flex items-center mt-1">
            <TrendingUp class="w-3 h-3 mr-1" />
            +25% from last month
          </p>
        </CardContent>
      </Card>
    </div>

    <!-- Task Progress Chart -->
    <Card>
      <CardHeader>
        <CardTitle>Weekly Task Progress</CardTitle>
      </CardHeader>
      <CardContent>
        <apexchart type="bar" height="300" :options="chartOptions" :series="chartSeries" />
      </CardContent>
    </Card>

    <!-- Recent Tasks Table -->
    <Card>
      <CardHeader>
        <CardTitle>Recent Tasks</CardTitle>
      </CardHeader>
      <CardContent>
        <div class="space-y-4">
          <div
            v-for="task in recentTasks"
            :key="task.id"
            class="flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between p-4 bg-gray-50 rounded-lg"
          >
            <div class="flex items-center space-x-4 min-w-0 flex-1">
              <div class="p-2 bg-white rounded-lg shadow-sm flex-shrink-0">
                <component :is="task.icon" class="w-5 h-5 text-purple-600" />
              </div>
              <div class="min-w-0 flex-1">
                <h4 class="font-medium text-gray-900 truncate">{{ task.campaign }}</h4>
                <div class="flex flex-wrap items-center gap-2 text-sm text-gray-600">
                  <Instagram class="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{{ task.platform }}</span>
                  <span class="hidden sm:inline">•</span>
                  <span>{{ task.taskType }}</span>
                </div>
              </div>
            </div>
            <div class="flex items-center space-x-4">
              <span class="font-bold text-gray-900">{{ task.reward }}</span>
              <Badge
                :variant="
                  task.status === 'completed'
                    ? 'default'
                    : task.status === 'pending'
                      ? 'secondary'
                      : 'outline'
                "
                :class="{
                  'bg-green-100 text-green-800 border-green-200': task.status === 'completed',
                  'bg-orange-100 text-orange-800 border-orange-200': task.status === 'pending',
                  'bg-blue-100 text-blue-800 border-blue-200': task.status === 'in-review',
                }"
              >
                {{
                  task.status === 'completed'
                    ? 'Completed'
                    : task.status === 'pending'
                      ? 'Pending'
                      : 'In Review'
                }}
              </Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import Card from '../../components/ui/Card.vue'
import CardHeader from '../../components/ui/CardHeader.vue'
import CardContent from '../../components/ui/CardContent.vue'
import CardTitle from '../../components/ui/CardTitle.vue'
import Button from '../../components/ui/Button.vue'
import Badge from '../../components/ui/Badge.vue'

const authStore = useAuthStore()
const user = computed(() => authStore.user)

import {
  Wallet,
  CheckCircle,
  Clock,
  DollarSign,
  TrendingUp,
  Instagram,
  MessageCircle,
  Heart,
  UserPlus,
} from 'lucide-vue-next'

// import ApexCharts from "vue3-apexcharts";

const chartOptions = {
  chart: { toolbar: { show: false } },
  xaxis: {
    categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  },
  colors: ['#8b5cf6'],
  plotOptions: { bar: { borderRadius: 4 } },
}

const chartSeries = [
  {
    name: 'Tasks',
    data: [12, 19, 15, 25, 22, 18, 16],
  },
]

const recentTasks = [
  {
    id: 1,
    campaign: 'TechStartup Growth',
    taskType: 'Follow',
    platform: 'Instagram',
    reward: '$2.50',
    status: 'completed',
    icon: UserPlus,
  },
  {
    id: 2,
    campaign: 'Fashion Brand Boost',
    taskType: 'Like',
    platform: 'Instagram',
    reward: '$1.25',
    status: 'pending',
    icon: Heart,
  },
  {
    id: 3,
    campaign: 'Food Blog Engagement',
    taskType: 'Comment',
    platform: 'Instagram',
    reward: '$3.00',
    status: 'in-review',
    icon: MessageCircle,
  },
  {
    id: 4,
    campaign: 'Fitness Challenge',
    taskType: 'Follow',
    platform: 'TikTok',
    reward: '$2.00',
    status: 'completed',
    icon: UserPlus,
  },
]
</script>
