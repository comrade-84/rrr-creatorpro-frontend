<template>
  <div class="p-4 md:p-6 space-y-4 md:space-y-6">
    <!-- Header -->
    <div>
      <h1 class="text-xl md:text-2xl font-bold text-gray-800">Wallet</h1>
      <p class="text-gray-500 mt-1">Manage your account balance and transactions</p>
    </div>

    <!-- Balance Card -->
    <div class="bg-gradient-to-r from-purple-600 via-blue-500 to-orange-400 p-4 md:p-6 rounded-2xl">
      <div class="mb-4 md:mb-6">
        <div class="flex items-center mb-2">
          <span class="material-icons text-white mr-2">account_balance_wallet</span>
          <span class="text-white font-medium">Current Balance</span>
        </div>
        <div class="text-3xl md:text-4xl font-bold text-white">
          ${{ user?.wallet_balance || '0.00' }}
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
        <button
          class="w-full sm:w-auto px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white rounded-lg flex items-center justify-center"
        >
          <span class="material-icons text-sm mr-2">add</span>
          Deposit via Paystack
        </button>
        <button
          class="w-full sm:w-auto px-4 py-2 bg-white hover:bg-gray-50 text-gray-800 rounded-lg text-center"
        >
          Withdraw
        </button>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
      <!-- Total Deposits -->
      <div class="bg-white p-6 rounded-xl border border-gray-200">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-medium text-gray-800">Total Deposits</h3>
          <span class="material-icons text-green-500">arrow_upward</span>
        </div>
        <div class="text-3xl font-bold text-green-500 mb-1">$800</div>
        <div class="text-sm text-gray-500">All time</div>
      </div>

      <!-- Total Spent -->
      <div class="bg-white p-6 rounded-xl border border-gray-200">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-medium text-gray-800">Total Spent</h3>
          <span class="material-icons text-red-500">arrow_downward</span>
        </div>
        <div class="text-3xl font-bold text-red-500 mb-1">$345</div>
        <div class="text-sm text-gray-500">On campaigns</div>
      </div>

      <!-- Available -->
      <div class="bg-white p-6 rounded-xl border border-gray-200">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-medium text-gray-800">Available</h3>
          <span class="material-icons text-blue-500">account_balance</span>
        </div>
        <div class="text-3xl font-bold text-blue-500 mb-1">
          ${{ user?.wallet_balance || '0.00' }}
        </div>
        <div class="text-sm text-gray-500">For new campaigns</div>
      </div>
    </div>

    <!-- Transaction History -->
    <div class="bg-white rounded-xl border border-gray-200">
      <div class="p-4 md:p-6 border-b border-gray-200">
        <h3 class="font-medium text-gray-800">Transaction History</h3>
      </div>
      <div class="divide-y divide-gray-100">
        <div
          v-for="transaction in transactions"
          :key="transaction.id"
          class="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-start sm:justify-between space-y-2 sm:space-y-0 hover:bg-gray-50 cursor-pointer"
          @click="showTransactionDetails(transaction)"
        >
          <div class="flex items-center space-x-4">
            <div
              class="w-8 h-8 rounded-full flex items-center justify-center"
              :class="{
                'bg-green-100': transaction.type === 'deposit',
                'bg-red-100': transaction.type === 'campaign',
                'bg-gray-100': transaction.type === 'withdrawal',
              }"
            >
              <template v-if="transaction.type === 'deposit'">
                <span class="material-icons text-green-600 text-xl">add</span>
              </template>
              <template v-else-if="transaction.type === 'withdrawal'">
                <span class="material-icons text-gray-600 text-xl">arrow_forward</span>
              </template>
              <template v-else>
                <img
                  v-if="transaction.platform === 'Instagram'"
                  src="@/assets/images/instagram.svg"
                  alt="Instagram"
                  class="w-5 h-5"
                />
                <img
                  v-else-if="transaction.platform === 'Twitter'"
                  src="@/assets/images/twitter.svg"
                  alt="Twitter"
                  class="w-5 h-5"
                />
                <img
                  v-else-if="transaction.platform === 'YouTube'"
                  src="@/assets/images/youtube.svg"
                  alt="YouTube"
                  class="w-5 h-5"
                />
                <span v-else class="material-icons text-red-600 text-xl">campaign</span>
              </template>
            </div>
            <div>
              <h4 class="font-medium text-gray-800">
                {{ transaction.title || transaction.description }}
              </h4>
              <p class="text-sm text-gray-500">{{ transaction.date }}</p>
            </div>
          </div>
          <div class="flex items-center space-x-4">
            <span
              class="font-medium"
              :class="{
                'text-green-500': transaction.amount > 0,
                'text-red-500': transaction.amount < 0,
              }"
              >{{ transaction.amount > 0 ? '+' : '' }}${{ Math.abs(transaction.amount) }}</span
            >
            <span
              class="px-2 py-1 text-xs rounded-full"
              :class="{
                'bg-green-100 text-green-700': transaction.status === 'completed',
                'bg-yellow-100 text-yellow-700': transaction.status === 'pending',
              }"
              >{{ transaction.status }}</span
            >
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Transaction Details Modal -->
  <TransactionDetailsModal
    :show="showModal"
    :transaction="selectedTransaction"
    @close="closeModal"
  />
</template>

<script>
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import TransactionDetailsModal from '@/components/CreatorsDashboard/TransactionDetailsModal.vue'

export default {
  name: 'WalletView',
  components: {
    TransactionDetailsModal,
  },
  setup() {
    const authStore = useAuthStore()
    const user = computed(() => authStore.user)
    return { user }
  },
  data() {
    return {
      showModal: false,
      selectedTransaction: null,
      transactions: [
        {
          id: 1,
          date: '2024-12-15',
          time: '14:30:22',
          type: 'deposit',
          amount: 500,
          status: 'completed',
          description: 'Paystack Deposit',
          reference: 'PS_5f8c3a2b7d9e1',
          paymentMethod: 'Credit Card (**** 4532)',
          provider: 'Paystack',
          fee: 7.5,
          netAmount: 492.5,
        },
        {
          id: 2,
          date: '2024-12-14',
          time: '09:15:45',
          type: 'campaign',
          amount: -150,
          status: 'completed',
          description: 'Instagram Growth Campaign',
          reference: 'CAM_ig_2024_001',
          campaignId: 'IG-2024-12-001',
          targetReached: 95,
          duration: '7 days',
        },
        {
          id: 3,
          date: '2024-12-13',
          time: '16:42:18',
          type: 'campaign',
          amount: -75,
          status: 'completed',
          description: 'Twitter Engagement',
          reference: 'CAM_tw_2024_002',
          campaignId: 'TW-2024-12-002',
          targetReached: 87,
          duration: '5 days',
        },
        {
          id: 4,
          date: '2024-12-12',
          time: '11:22:33',
          type: 'deposit',
          amount: 300,
          status: 'completed',
          description: 'Paystack Deposit',
          reference: 'PS_3a9c2f5b8e1d4',
          paymentMethod: 'Bank Transfer',
          provider: 'Paystack',
          fee: 4.5,
          netAmount: 295.5,
        },
        {
          id: 5,
          date: '2024-12-11',
          time: '13:55:07',
          type: 'withdrawal',
          amount: -200,
          status: 'pending',
          description: 'Bank Transfer',
          reference: 'WD_acc_2024_001',
          bankAccount: 'GTBank ****1234',
          processingTime: '1-3 business days',
          fee: 2.0,
          netAmount: -202.0,
        },
        {
          id: 6,
          date: '2024-12-10',
          time: '08:30:15',
          type: 'campaign',
          amount: -120,
          status: 'completed',
          description: 'YouTube Subscribers',
          reference: 'CAM_yt_2024_003',
          campaignId: 'YT-2024-12-003',
          targetReached: 100,
          duration: '10 days',
        },
      ],
    }
  },
  methods: {
    showTransactionDetails(transaction) {
      this.selectedTransaction = transaction
      this.showModal = true
    },
    closeModal() {
      this.showModal = false
      this.selectedTransaction = null
    },
  },
}
</script>
