<template>
  <div v-if="show" class="fixed inset-0 z-50 overflow-y-auto">
    <div class="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
      <div
        class="relative transform overflow-hidden rounded-lg bg-white px-4 pb-4 pt-5 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:p-6"
      >
        <div class="absolute right-0 top-0 pr-4 pt-4">
          <button
            type="button"
            @click="$emit('close')"
            class="rounded-md bg-white text-gray-400 hover:text-gray-500"
          >
            <span class="material-icons">close</span>
          </button>
        </div>

        <div class="sm:flex sm:items-start">
          <div class="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left w-full">
            <h3 class="text-xl font-semibold leading-6 text-gray-900">Deposit Funds</h3>
            <div class="mt-4">
              <div class="mb-4">
                <label for="amount" class="block text-sm font-medium text-gray-700 mb-1"
                  >Amount (NGN)</label
                >
                <input
                  type="number"
                  id="amount"
                  v-model="amount"
                  class="block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-purple-500 focus:outline-none focus:ring-purple-500"
                  placeholder="Enter amount"
                  min="100"
                />
                <p class="mt-1 text-sm text-gray-500">Minimum deposit amount: ₦100</p>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse gap-3">
          <button
            type="button"
            @click="initiatePayment"
            :disabled="!isValidAmount || isLoading"
            class="inline-flex w-full justify-center rounded-md bg-purple-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-purple-500 disabled:bg-gray-300 disabled:cursor-not-allowed sm:w-auto"
          >
            <span v-if="isLoading" class="material-icons animate-spin mr-2">refresh</span>
            Proceed to Payment
          </button>
          <button
            type="button"
            @click="$emit('close')"
            class="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  </div>
  <div v-if="show" class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"></div>
</template>

<script>
import { ref, computed } from 'vue'
import auth from '@/services/apiendpoints'
import { toast } from 'vue-sonner'

export default {
  name: 'DepositModal',
  props: {
    show: {
      type: Boolean,
      required: true,
    },
  },
  emits: ['close'],
  setup(props, { emit }) {
    const amount = ref('')
    const isLoading = ref(false)

    const isValidAmount = computed(() => {
      const numAmount = Number(amount.value)
      return numAmount && numAmount >= 100
    })

    const initiatePayment = async () => {
      if (!isValidAmount.value) return

      isLoading.value = true
      try {
        const response = await auth.initializePayment({ amount: Number(amount.value) })
        if (response.data.data.payment_url) {
          window.location.href = response.data.data.payment_url
        }
      } catch (error) {
        console.error('Payment initialization failed:', error)
        toast.error('Failed to initialize payment')
      } finally {
        isLoading.value = false
      }
    }

    return {
      amount,
      isLoading,
      isValidAmount,
      initiatePayment,
    }
  },
}
</script>
]]>
