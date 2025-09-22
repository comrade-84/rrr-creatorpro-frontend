<template>
  <div>
    <section class="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-20">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div class="text-center lg:text-left">
            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              <span>Boost your</span>
              <span
                class="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"
              >
                Social profile
              </span>
              with real engagement
            </h1>
            <p class="text-xl text-gray-600 mb-8 max-w-2xl">
              Connect with verified creators and taskers to grow your social presence authentically.
              Build genuine engagement that converts followers into loyal fans.
            </p>

            <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                class="bg-gradient-to-r from-purple-600 via-blue-600 to-amber-500 hover:from-purple-700 hover:via-blue-700 hover:to-amber-600 text-white border-0 p-2 rounded"
              >
                Get Started
              </button>
              <button
                variant="outline"
                class="border-2 border-purple-600 text-purple-600 hover:bg-purple-50 text-lg p-2 rounded"
              >
                See Pricing
              </button>
            </div>
          </div>

          <div class="flex justify-center lg:justify-end">
            <div class="relative">
              <div
                class="absolute -top-4 -left-4 w-72 h-72 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full opacity-20 blur-3xl"
              ></div>
              <div
                class="absolute -bottom-4 -right-4 w-96 h-96 bg-gradient-to-r from-blue-400 to-amber-400 rounded-full opacity-20 blur-3xl"
              ></div>
              <img
                src="https://images.unsplash.com/photo-1704018453307-d563498b585b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwU2FhUyUyMHNvY2lhbCUyMG1lZGlhJTIwY29ubmVjdGlvbnxlbnwxfHx8fDE3NTc0MjAwNDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Social media growth and connection visualization"
                class="relative z-10 w-full max-w-lg h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Herosection',
}
</script>

<style lang="scss" scoped></style>
