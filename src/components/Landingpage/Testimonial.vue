<template>
  <div>
    <section id="testimonials" class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center mb-16">
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            What Our
            <span
              class="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"
            >
              Users Say
            </span>
          </h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            Join thousands of creators who have transformed their social media presence with
            SocialGrow.
          </p>
        </div>

        <!-- Testimonials Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(testimonial, index) in testimonials"
            :key="index"
            :class="[
              'p-6 rounded-2xl transition-all duration-300 hover:shadow-lg border-2',
              index === 1
                ? 'border-purple-200 bg-gradient-to-br from-purple-50 to-blue-50'
                : 'border-gray-100 hover:border-purple-200',
            ]"
          >
            <!-- Rating Stars -->
            <div class="flex items-center mb-4">
              <span v-for="i in 5" :key="i" class="h-4 w-4 inline-block">
                <svg
                  v-if="i <= testimonial.rating"
                  class="h-4 w-4 text-amber-400 fill-current"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.784.57-1.838-.196-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z"
                  />
                </svg>
                <svg v-else class="h-4 w-4 text-gray-300" viewBox="0 0 20 20" fill="currentColor">
                  <path
                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.784.57-1.838-.196-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z"
                  />
                </svg>
              </span>
            </div>

            <!-- Feedback -->
            <p class="text-gray-700 mb-6 text-sm leading-relaxed">"{{ testimonial.feedback }}"</p>

            <!-- User Info -->
            <div class="flex items-center">
              <div class="relative">
                <img
                  :src="testimonial.image"
                  :alt="testimonial.name"
                  class="h-12 w-12 rounded-full object-cover"
                />
                <div
                  class="absolute -bottom-1 -right-1 h-4 w-4 bg-green-400 rounded-full border-2 border-white"
                ></div>
              </div>
              <div class="ml-3">
                <p class="font-semibold text-gray-900 text-sm">{{ testimonial.name }}</p>
                <p class="text-gray-600 text-xs">{{ testimonial.role }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </div>
    </template>

    <script>
      export default {
        data() {
          return {
            testimonials: [
              {
                name: 'Sarah Chen',
                role: 'Content Creator',
                image:
                  'https://images.unsplash.com/photo-1712168567859-e24cbc155219?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGF2YXRhcnxlbnwxfHx8fDE3NTczNjU0NTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                rating: 5,
                feedback:
                  'SocialGrow helped me grow from 10K to 100K followers in just 3 months. The quality of engagement is incredible!',
              },
              {
                name: 'Marcus Johnson',
                role: 'Digital Marketer',
                image:
                  'https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMG1hbiUyMHByb2Zlc3Npb25hbCUyMGhlYWRzaG90fGVufDF8fHx8MTc1NzQyMDA0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                rating: 5,
                feedback:
                  "The platform connects me with real people who genuinely engage with my content. Best ROI I've seen for social growth.",
              },
              {
                name: 'Elena Rodriguez',
                role: 'Influencer',
                image:
                  'https://images.unsplash.com/photo-1595745688820-1a8bca9dd00f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHBlcnNvbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc1NzQxMzU4Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                rating: 5,
                feedback:
                  "Finally, authentic growth that doesn't compromise my brand. The community here is amazing and supportive.",
              },
              {
                name: 'David Park',
                role: 'Small Business Owner',
                image:
                  'https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMG1hbiUyMHByb2Zlc3Npb25hbCUyMGhlYWRzaG90fGVufDF8fHx8MTc1NzQyMDA0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                rating: 4,
                feedback:
                  'Transformed our social media presence. Customers are now finding us through TikTok and converting into sales.',
              },
            ],
          }
        },
      }
    </script>

    <style scoped></style>

