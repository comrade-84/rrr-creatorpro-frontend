<template>
  <div
    class="min-h-screen flex flex-col lg:flex-row overflow-hidden bg-gradient-to-br from-violet-600 via-blue-600 to-purple-600 lg:bg-none"
  >
    <!-- Left Illustration Panel -->
    <div
      class="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-violet-600 via-blue-600 to-purple-600 relative overflow-hidden"
    >
      <div class="absolute inset-0 bg-black/20"></div>
      <div class="absolute inset-0 flex items-center justify-center">
        <div class="text-center text-white px-8">
          <h1 class="text-4xl font-bold mb-4">Success!</h1>
          <p class="text-lg opacity-90">Your password has been updated</p>
        </div>
      </div>
    </div>

    <!-- Right Success Content -->
    <div class="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-6 md:p-8">
      <div class="w-full max-w-md">
        <div class="bg-white/95 lg:bg-white rounded-2xl shadow-2xl p-6 sm:p-8">
          <div class="flex flex-col items-center">
            <!-- Success Icon -->
            <div
              class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 relative"
            >
              <div class="absolute w-full h-full rounded-full bg-green-100/50 animate-ping"></div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-10 w-10 text-green-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>

            <h2 class="text-2xl sm:text-3xl font-bold text-green-500 mb-2">
              Password Reset Successful!
            </h2>
            <p class="text-gray-600 text-center mb-8">
              Your password has been successfully updated.<br />
              You can now sign in with your new password.
            </p>

            <router-link
              to="/log-in"
              class="w-full h-11 rounded-lg bg-green-500 hover:bg-green-600 text-white font-medium transition-colors flex items-center justify-center"
            >
              Return to Login
            </router-link>

            <!-- Security Tips -->
            <div class="mt-8 p-4 bg-green-50 rounded-lg space-y-3 w-full">
              <div class="flex items-center gap-2 text-green-700 font-medium">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
                <span>Security Tips:</span>
              </div>
              <ul class="space-y-2 text-green-700 text-sm pl-2">
                <li class="flex items-center gap-2">
                  <span class="text-green-500">•</span>
                  <span>Keep your password secure and don't share it</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-green-500">•</span>
                  <span>Use unique passwords for different accounts</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-green-500">•</span>
                  <span>Consider enabling two-factor authentication</span>
                </li>
              </ul>
            </div>

            <!-- Account Secure Indicator -->
            <div class="flex items-center gap-2 mt-6 text-green-700">
              <div class="w-2 h-2 bg-green-500 rounded-full"></div>
              <span class="text-sm">Your account is now secure</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ResetSuccessPage',
}
</script>
