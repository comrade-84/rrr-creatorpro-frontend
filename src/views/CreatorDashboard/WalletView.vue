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
          ₦{{ walletStats.current_balance || '0.00' }}
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
        <button
          @click="openDepositModal"
          class="w-full sm:w-auto px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white rounded-lg flex items-center justify-center"
        >
          <span class="material-icons text-sm mr-2">add</span>
          Deposit via Paystack
        </button>
        <button
          @click="openWithdrawModal"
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
        <div class="text-3xl font-bold text-green-500 mb-1">₦{{ walletStats.total_deposits }}</div>
        <div class="text-sm text-gray-500">All time</div>
      </div>

      <!-- Total Spent -->
      <div class="bg-white p-6 rounded-xl border border-gray-200">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-medium text-gray-800">Total Spent</h3>
          <span class="material-icons text-red-500">arrow_downward</span>
        </div>
        <div class="text-3xl font-bold text-red-500 mb-1">₦{{ walletStats.total_spent }}</div>
        <div class="text-sm text-gray-500">On campaigns</div>
      </div>

      <!-- Available -->
      <div class="bg-white p-6 rounded-xl border border-gray-200">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-medium text-gray-800">Available</h3>
          <span class="material-icons text-blue-500">account_balance</span>
        </div>
        <div class="text-3xl font-bold text-blue-500 mb-1">₦{{ walletStats.current_balance }}</div>
        <div class="text-sm text-gray-500">For new campaigns</div>
      </div>
    </div>

    <!-- Transaction History -->
    <div class="bg-white rounded-xl border border-gray-200">
      <div class="p-4 md:p-6 border-b border-gray-200">
        <h3 class="font-medium text-gray-800">Transaction History</h3>
      </div>

      <!-- Loading State -->
      <div v-if="isLoadingTransactions" class="p-4">
        <div class="animate-pulse space-y-4">
          <div v-for="n in 5" :key="n" class="flex items-center justify-between">
            <div class="flex items-center space-x-4">
              <div class="w-8 h-8 bg-gray-200 rounded-full"></div>
              <div>
                <div class="h-4 bg-gray-200 rounded w-48"></div>
                <div class="h-3 bg-gray-200 rounded w-24 mt-2"></div>
              </div>
            </div>
            <div class="flex items-center space-x-4">
              <div class="h-4 bg-gray-200 rounded w-20"></div>
              <div class="h-6 bg-gray-200 rounded w-16"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Transactions List -->
      <div v-else class="divide-y divide-gray-100">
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
                'bg-green-100': transaction.type === 'credit',
                'bg-red-100': transaction.type === 'debit',
              }"
            >
              <span
                class="material-icons text-xl"
                :class="{
                  'text-green-600': transaction.type === 'credit',
                  'text-red-600': transaction.type === 'debit',
                }"
              >
                {{ transaction.type === 'credit' ? 'add' : 'remove' }}
              </span>
            </div>
            <div>
              <h4 class="font-medium text-gray-800">
                {{
                  transaction.description ||
                  (transaction.type === 'credit' ? 'Wallet Funding' : 'Campaign Payment')
                }}
              </h4>
              <p class="text-sm text-gray-500">{{ formatDate(transaction.created_at) }}</p>
            </div>
          </div>
          <div class="flex items-center space-x-4">
            <span
              class="font-medium"
              :class="{
                'text-green-500': transaction.type === 'credit',
                'text-red-500': transaction.type === 'debit',
              }"
            >
              {{ transaction.type === 'credit' ? '+' : '-' }}₦{{ transaction.amount }}
            </span>
            <span
              class="px-2 py-1 text-xs rounded-full"
              :class="{
                'bg-green-100 text-green-700': transaction.status === 'completed',
                'bg-yellow-100 text-yellow-700': transaction.status === 'pending',
              }"
            >
              {{ transaction.status }}
            </span>
          </div>
        </div>
      </div>

      <!-- Pagination -->
      <div
        v-if="!isLoadingTransactions && transactions.length > 0"
        class="p-4 border-t border-gray-100"
      >
        <div class="flex justify-center items-center space-x-2">
          <button
            @click="changePage(transactionPagination.currentPage - 1)"
            :disabled="transactionPagination.currentPage === 1"
            class="px-3 py-2 rounded-lg border text-sm"
            :class="
              transactionPagination.currentPage === 1
                ? 'bg-gray-100 text-gray-400'
                : 'hover:bg-gray-50'
            "
          >
            Previous
          </button>

          <span class="text-sm text-gray-600">
            Page {{ transactionPagination.currentPage }} of {{ transactionPagination.lastPage }}
          </span>

          <button
            @click="changePage(transactionPagination.currentPage + 1)"
            :disabled="transactionPagination.currentPage === transactionPagination.lastPage"
            class="px-3 py-2 rounded-lg border text-sm"
            :class="
              transactionPagination.currentPage === transactionPagination.lastPage
                ? 'bg-gray-100 text-gray-400'
                : 'hover:bg-gray-50'
            "
          >
            Next
          </button>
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

  <Toaster position="top-right" :richColors="true" />

  <!-- Deposit Modal -->
  <DepositModal :show="showDepositModal" @close="closeDepositModal" />

  <!-- Withdraw Modal -->
  <WithdrawModal
    :show="showWithdrawModal"
    @close="closeWithdrawModal"
    @withdrawal-success="handleWithdrawalSuccess"
  />
</template>

<script>
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import 'vue-sonner/style.css'
import { toast, Toaster } from 'vue-sonner'
import TransactionDetailsModal from '@/components/CreatorsDashboard/TransactionDetailsModal.vue'
import DepositModal from '@/components/CreatorsDashboard/DepositModal.vue'
import WithdrawModal from '@/components/CreatorsDashboard/WithdrawModal.vue'
import auth from '@/services/apiendpoints'

export default {
  name: 'WalletView',
  components: {
    TransactionDetailsModal,
    DepositModal,
    WithdrawModal,
    Toaster,
  },
  setup() {
    const authStore = useAuthStore()
    const user = computed(() => authStore.user)
    return { user }
  },
  data() {
    return {
      showModal: false,
      showDepositModal: false,
      showWithdrawModal: false,
      selectedTransaction: null,
      walletStats: {
        total_deposits: '0.00',
        total_spent: '0.00',
        current_balance: '0.00',
      },
      transactionPagination: {
        currentPage: 1,
        lastPage: 1,
        total: 0,
      },
      transactions: [],
      isLoadingTransactions: false,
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
    openDepositModal() {
      this.showDepositModal = true
    },
    closeDepositModal() {
      this.showDepositModal = false
    },
    openWithdrawModal() {
      this.showWithdrawModal = true
    },
    closeWithdrawModal() {
      this.showWithdrawModal = false
    },
    handleWithdrawalSuccess() {
      this.fetchWalletStats()
      this.fetchTransactions()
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
    async fetchTransactions(page = 1) {
      this.isLoadingTransactions = true
      try {
        const response = await auth.getTransactions(page)
        this.transactions = response.data.data.data
        this.transactionPagination = {
          currentPage: response.data.data.current_page,
          lastPage: response.data.data.last_page,
          total: response.data.data.total,
        }
      } catch (error) {
        console.error('Error fetching transactions:', error)
        toast.error('Failed to load transactions')
      } finally {
        this.isLoadingTransactions = false
      }
    },
    async changePage(page) {
      if (page >= 1 && page <= this.transactionPagination.lastPage) {
        await this.fetchTransactions(page)
      }
    },
    formatDate(dateString) {
      return new Date(dateString).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    },
  },
  created() {
    this.fetchWalletStats()
    this.fetchTransactions()
  },
}
</script>
