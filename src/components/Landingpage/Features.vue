<template>
    <div>
        <section id="features" class="py-20 bg-gradient-to-b from-white to-gray-50">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <!-- Header -->
                <div class="text-center mb-16">
                    <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        ✨ What We Do
                    </h2>
                    <p class="text-xl text-gray-600 max-w-2xl mx-auto">
                        Discover how our platform connects creators with taskers to build authentic social media
                        growth through genuine engagement and fair compensation.
                    </p>
                </div>

                <!-- Features Grid -->
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div
                        v-for="(feature, index) in features"
                        :key="index"
                        class="group p-8 rounded-2xl border border-gray-200 hover:border-purple-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-white relative"
                    >
                        <!-- Icon Container -->
                        <div class="relative mb-6">
                            <div
                                class="w-16 h-16 rounded-2xl bg-gradient-to-r flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                                :class="feature.gradient"
                            >
                               <img :src="feature.icon" alt="">
                            </div>
                            <!-- Glow effect -->
                            <div
                                class="absolute top-0 left-0 w-16 h-16 rounded-2xl bg-gradient-to-r blur-xl transition-opacity duration-300"
                                :class="[feature.gradient, 'opacity-0 group-hover:opacity-20']"
                            ></div>
                        </div>

                        <!-- Content -->
                        <div>
                            <h3
                                class="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-700 transition-colors"
                            >
                                {{ feature.title }}
                            </h3>
                            <p class="text-gray-600 leading-relaxed">{{ feature.description }}</p>
                        </div>

                        <!-- Gradient border effect on hover -->
                        <div
                            class="absolute inset-0 rounded-2xl bg-gradient-to-r pointer-events-none transition-opacity duration-300"
                            :class="[feature.gradient, 'opacity-0 group-hover:opacity-10']"
                        ></div>
                    </div>
                </div>

                <!-- Bottom CTA -->
                <div class="text-center mt-16">
                    <div
                        class="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full px-6 py-3"
                    >
                        <span class="text-purple-700 font-medium">Ready to get started?</span>
                        <span class="text-2xl">🚀</span>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>

<script>
import trending from './images/trending.png'
import DollarSign from './images/dollar.png'
import Shield from './images/shield.png'
import BarChart3 from './images/barchart.png'
import Users from './images/Users.png'
import Zap from './images/zap.png'

export default {
    name: 'Features' ,
  data() {
    return {
      features: [
        {
          icon: trending,
          title: 'Boost Engagement',
          description:
            'Buy real followers, likes, and comments for your TikTok profile from verified users.',
          gradient: 'from-purple-500 to-blue-500'
        },
        {
          icon: DollarSign ,
          title: 'Earn as a Tasker',
          description:
            'Complete simple tasks and get paid instantly. Turn your free time into income.',
          gradient: 'from-blue-500 to-amber-500',
        },
        {
          icon: Shield,
          title: 'Safe & Transparent',
          description:
            'Every transaction is secure with Paystack integration and verified user profiles.',
          gradient: 'from-purple-600 to-purple-400',
        },
        {
          icon: BarChart3,
          title: 'Live Campaign Tracking',
          description:
            'Monitor campaign progress with real-time dashboards and detailed analytics.',
          gradient: 'from-blue-600 to-cyan-500',
        },
        {
          icon: Users,
          title: 'Fair Rewards',
          description: 'Taskers earn fairly for their work, while creators get guaranteed results.',
          gradient: 'from-amber-500 to-orange-500',
        },
        {
          icon: Zap,
          title: 'Multi-Platform Support',
          description: 'Coming soon: Expand your reach to Instagram, YouTube, and other platforms.',
          gradient: 'from-purple-500 to-pink-500',
        },
      ],
    }
  },
}
</script>

<style scoped>

</style>
