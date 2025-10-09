<template>
  <div class="space-y-4 sm:space-y-6 p-4 sm:p-6">
    <!-- Header -->
    <div>
      <h1 class="text-2xl font-bold text-gray-900">Earnings</h1>
      <div class="flex flex-wrap gap-2 text-sm text-gray-600">
        <span>{{ formatDate(transaction.date) }}</span>
        <span class="hidden sm:inline">•</span>
        <span>{{ transaction.description }}</span>
      </div>
      <p class="text-gray-600">Track your earnings and manage withdrawals</p>
    </div>

    <!-- Wallet Balance Card -->
    <Card class="bg-gradient-to-br from-amber-500 to-orange-600 text-white border-0">
      <CardHeader
        class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <CardTitle class="flex items-center space-x-2">
          <Wallet size="24" />
          <span>Available Balance</span>
        </CardTitle>
        <Button
          variant="secondary"
          size="sm"
          class="bg-white/20 text-white border-white/30 w-full sm:w-[120px] hover:bg-white/30"
        >
          <Download size="16" class="mr-2" />
          Withdraw
        </Button>
      </CardHeader>
      <CardContent>
        <div class="text-4xl font-bold mb-2">${{ earningsData.availableBalance.toFixed(2) }}</div>
        <p class="text-amber-100">Ready for withdrawal</p>

        <div class="mt-4 grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4 text-sm">
          <div>
            <p class="text-amber-200">Pending Earnings</p>
            <p class="font-bold">${{ earningsData.pendingEarnings.toFixed(2) }}</p>
          </div>
          <div>
            <p class="text-amber-200">Total Earned</p>
            <p class="font-bold">${{ earningsData.totalEarned.toFixed(2) }}</p>
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- Earnings Summary -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      <Card>
        <CardHeader class="pb-2">
          <CardTitle class="text-sm font-medium text-gray-600"> This Month </CardTitle>
          <TrendingUp class="h-4 w-4 text-green-600" />
        </CardHeader>
        <CardContent>
          <div class="text-2xl font-bold text-gray-900">
            ${{ earningsData.thisMonth.toFixed(2) }}
          </div>
          <p class="text-xs text-green-600 flex items-center mt-1">
            <ArrowUpRight size="12" class="mr-1" />
            +{{ earningsData.growthPercentage }}% from last month
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader class="pb-2">
          <CardTitle class="text-sm font-medium text-gray-600"> Last Month </CardTitle>
          <CreditCard class="h-4 w-4 text-purple-600" />
        </CardHeader>
        <CardContent>
          <div class="text-2xl font-bold text-gray-900">
            ${{ earningsData.lastMonth.toFixed(2) }}
          </div>
          <p class="text-xs text-gray-600 mt-1">Previous month earnings</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader class="pb-2">
          <CardTitle class="text-sm font-medium text-gray-600"> Average per Task </CardTitle>
          <CheckCircle class="h-4 w-4 text-blue-600" />
        </CardHeader>
        <CardContent>
          <div class="text-2xl font-bold text-gray-900">$2.15</div>
          <p class="text-xs text-blue-600 mt-1">Based on completed tasks</p>
        </CardContent>
      </Card>
    </div>

    <!-- Withdrawal Methods -->
    <Card>
      <CardHeader>
        <CardTitle>Withdrawal Methods</CardTitle>
      </CardHeader>
      <CardContent>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div
            class="p-4 border border-gray-200 rounded-lg hover:border-purple-300 cursor-pointer transition-colors"
          >
            <div class="flex items-start sm:items-center gap-3">
              <div
                class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0"
              >
                <CreditCard size="24" class="text-blue-600" />
              </div>
              <div class="min-w-0">
                <h4 class="font-medium text-gray-900">PayPal</h4>
                <p class="text-sm text-gray-600 flex flex-wrap gap-2">
                  <span>Instant withdrawal</span>
                  <span class="hidden sm:inline">•</span>
                  <span>$1 fee</span>
                </p>
              </div>
            </div>
          </div>

          <div
            class="p-4 border border-gray-200 rounded-lg hover:border-purple-300 cursor-pointer transition-colors opacity-50"
          >
            <div class="flex items-start sm:items-center gap-3">
              <div
                class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0"
              >
                <CreditCard size="24" class="text-green-600" />
              </div>
              <div class="min-w-0">
                <h4 class="font-medium text-gray-900">Bank Transfer</h4>
                <p class="text-sm text-gray-600 flex flex-wrap gap-2">
                  <span>1-3 business days</span>
                  <span class="hidden sm:inline">•</span>
                  <span>No fee</span>
                </p>
                <Badge variant="outline" class="mt-2 text-xs">Coming Soon</Badge>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- Transaction History -->
    <Card>
      <CardHeader
        class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <CardTitle>Transaction History</CardTitle>
        <Button variant="outline" size="sm" class="w-full sm:w-auto">
          <Download size="16" class="mr-2" />
          Export
        </Button>
      </CardHeader>
      <CardContent>
        <div class="space-y-4">
          <div
            v-for="transaction in transactionHistory"
            :key="transaction.id"
            class="flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between p-4 bg-gray-50 rounded-lg"
          >
            <div class="flex items-start space-x-4 min-w-0 flex-1">
              <div
                class="p-2 rounded-lg flex-shrink-0"
                :class="transaction.type === 'earning' ? 'bg-green-100' : 'bg-blue-100'"
              >
                <TrendingUp
                  v-if="transaction.type === 'earning'"
                  size="20"
                  class="text-green-600"
                />
                <Download v-else size="20" class="text-blue-600" />
              </div>
              <div class="min-w-0 flex-1">
                <h4 class="font-medium text-gray-900 truncate">
                  {{ transaction.task }}
                </h4>
                <div class="flex flex-wrap gap-2 text-sm text-gray-600">
                  <span>{{ formatDate(transaction.date) }}</span>
                  <span>•</span>
                  <span>{{ transaction.description }}</span>
                </div>
              </div>
            </div>
            <div class="flex items-center space-x-4">
              <span
                class="font-bold"
                :class="transaction.type === 'earning' ? 'text-green-600' : 'text-blue-600'"
              >
                {{ transaction.amount }}
              </span>

              <!-- ✅ Status badges in template (no JSX) -->
              <Badge
                v-if="transaction.status === 'paid'"
                class="bg-green-100 text-green-800 border-green-200 flex items-center"
              >
                <CheckCircle :size="12" class="mr-1" />
                Paid
              </Badge>

              <Badge
                v-else-if="transaction.status === 'pending'"
                class="bg-orange-100 text-orange-800 border-orange-200 flex items-center"
              >
                <Clock :size="12" class="mr-1" />
                Pending
              </Badge>

              <Badge
                v-else-if="transaction.status === 'completed'"
                class="bg-blue-100 text-blue-800 border-blue-200 flex items-center"
              >
                <CheckCircle :size="12" class="mr-1" />
                Completed
              </Badge>

              <Badge
                v-else-if="transaction.status === 'failed'"
                class="bg-red-100 text-red-800 border-red-200 flex items-center"
              >
                <X :size="12" class="mr-1" />
                Failed
              </Badge>

              <Badge v-else variant="outline">{{ transaction.status }}</Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// UI components
import Card from '../../components/ui/Card.vue'
import CardHeader from '../../components/ui/CardHeader.vue'
import CardContent from '../../components/ui/CardContent.vue'
import CardTitle from '../../components/ui/CardTitle.vue'
import Button from '../../components/ui/Button.vue'
import Badge from '../../components/ui/Badge.vue'

// Icons
import {
  Wallet,
  CreditCard,
  TrendingUp,
  Download,
  ArrowUpRight,
  CheckCircle,
  Clock,
  X,
} from 'lucide-vue-next'

const transactionHistory = ref([
  {
    id: 1,
    date: '2024-01-15',
    task: 'TechStartup Growth Campaign',
    type: 'earning',
    amount: '$2.50',
    status: 'paid',
    description: 'Instagram Follow Task',
  },
  {
    id: 2,
    date: '2024-01-14',
    task: 'Fashion Brand Boost',
    type: 'earning',
    amount: '$1.25',
    status: 'paid',
    description: 'Instagram Like Task',
  },
  {
    id: 3,
    date: '2024-01-13',
    task: 'Food Blog Engagement',
    type: 'earning',
    amount: '$3.00',
    status: 'pending',
    description: 'Instagram Comment Task',
  },
  {
    id: 4,
    date: '2024-01-12',
    task: 'Withdrawal to PayPal',
    type: 'withdrawal',
    amount: '-$50.00',
    status: 'completed',
    description: 'PayPal: john.doe@email.com',
  },
  {
    id: 5,
    date: '2024-01-11',
    task: 'Fitness Challenge',
    type: 'earning',
    amount: '$2.00',
    status: 'paid',
    description: 'TikTok Follow Task',
  },
  {
    id: 6,
    date: '2024-01-10',
    task: 'Music Artist Promotion',
    type: 'earning',
    amount: '$1.75',
    status: 'paid',
    description: 'Instagram Like Task',
  },
  {
    id: 7,
    date: '2024-01-09',
    task: 'Travel Blog Comments',
    type: 'earning',
    amount: '$4.00',
    status: 'paid',
    description: 'Instagram Comment Task',
  },
  {
    id: 8,
    date: '2024-01-08',
    task: 'Startup Launch Support',
    type: 'earning',
    amount: '$2.25',
    status: 'paid',
    description: 'Instagram Follow Task',
  },
])

const earningsData = ref({
  totalEarned: 1247.5,
  availableBalance: 247.5,
  pendingEarnings: 15.75,
  thisMonth: 185.25,
  lastMonth: 156.75,
  growthPercentage: 18.2,
})

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}
</script>
