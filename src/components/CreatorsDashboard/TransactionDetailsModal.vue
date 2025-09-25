<template>
  <transition
    enter-active-class="ease-out duration-300"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="ease-in duration-200"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="show"
      class="fixed inset-0 bg-black bg-opacity-25 z-50 flex items-center justify-center"
    >
      <!-- Modal panel -->
      <div class="bg-white rounded-xl shadow-xl w-full max-w-md mx-4 overflow-hidden">
        <!-- Header -->
        <div class="flex items-center justify-between p-6 border-b border-gray-100">
          <h3 class="text-lg font-medium text-gray-900">Transaction Details</h3>
          <button @click="close" class="text-gray-400 hover:text-gray-500">
            <span class="material-icons">close</span>
          </button>
        </div>

        <!-- Content -->
        <div class="p-6 space-y-6">
          <!-- Icon and Amount -->
          <div class="flex items-center space-x-4">
            <div class="flex-shrink-0">
              <div
                class="w-10 h-10 rounded-full flex items-center justify-center"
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
                    class="w-6 h-6"
                  />
                </template>
              </div>
            </div>
            <div class="flex-1">
              <h4 class="font-medium text-gray-900">
                {{ transaction.title || transaction.description }}
              </h4>
              <span
                class="text-2xl font-bold"
                :class="{
                  'text-green-500': transaction.amount > 0,
                  'text-red-500': transaction.amount < 0,
                }"
                >{{ transaction.amount > 0 ? '+' : '' }}${{ Math.abs(transaction.amount) }}</span
              >
            </div>
            <div>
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

          <!-- Transaction Details -->
          <div class="space-y-4">
            <div class="flex justify-between">
              <span class="text-gray-500">Date & Time</span>
              <span class="text-gray-900"
                >{{ transaction.date }} at {{ transaction.time || '09:15:45' }}</span
              >
            </div>

            <div v-if="transaction.reference" class="flex justify-between">
              <span class="text-gray-500">Reference #</span>
              <span class="text-gray-900">{{ transaction.reference }}</span>
            </div>

            <div v-if="transaction.campaignId" class="flex justify-between">
              <span class="text-gray-500">Campaign ID</span>
              <div class="flex items-center">
                <span class="text-gray-900">{{ transaction.campaignId }}</span>
                <button
                  @click="copyToClipboard(transaction.campaignId)"
                  class="ml-2 text-gray-400 hover:text-gray-500"
                >
                  <span class="material-icons text-sm">content_copy</span>
                </button>
              </div>
            </div>

            <div v-if="transaction.targetReached" class="flex justify-between">
              <span class="text-gray-500">Target Reached</span>
              <span class="text-gray-900">{{ transaction.targetReached }}%</span>
            </div>

            <div v-if="transaction.duration" class="flex justify-between">
              <span class="text-gray-500">Duration</span>
              <span class="text-gray-900">{{ transaction.duration }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: 'TransactionDetailsModal',
  props: {
    show: {
      type: Boolean,
      required: true,
    },
    transaction: {
      type: Object,
      required: true,
    },
  },
  methods: {
    close() {
      this.$emit('close')
    },
    copyToClipboard(text) {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          // Could add a toast notification here
          console.log('Copied to clipboard')
        })
        .catch((err) => {
          console.error('Failed to copy text: ', err)
        })
    },
  },
}
</script>
