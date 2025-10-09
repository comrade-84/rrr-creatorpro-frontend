<template>
  <div class="p-4 sm:p-6">
    <div class="header mb-6">
      <h1 class="text-2xl font-bold">My Tasks</h1>
      <p class="text-gray-600">Track your active, submitted, and completed tasks</p>
    </div>

    <!-- Task Status Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6 sm:mb-8">
      <div class="bg-blue-50 rounded-lg p-4 border border-blue-100">
        <h3 class="text-gray-600">Active Tasks</h3>
        <div class="mt-4">
          <span class="text-3xl font-bold text-blue-600">2</span>
          <p class="text-sm text-gray-500">Tasks in progress</p>
        </div>
      </div>
      <div class="bg-orange-50 rounded-lg p-4 border border-orange-100">
        <h3 class="text-gray-600">Under Review</h3>
        <div class="mt-4">
          <span class="text-3xl font-bold text-orange-600">2</span>
          <p class="text-sm text-gray-500">Awaiting approval</p>
        </div>
      </div>
      <div class="bg-green-50 rounded-lg p-4 border border-green-100">
        <h3 class="text-gray-600">Completed</h3>
        <div class="mt-4">
          <span class="text-3xl font-bold text-green-600">3</span>
          <p class="text-sm text-gray-500">Successfully completed</p>
        </div>
      </div>
    </div>

    <!-- Task Filters -->
    <div class="flex flex-wrap gap-2 sm:gap-4 mb-6">
      <button
        @click="currentFilter = 'Active'"
        :class="[
          'px-4 py-2 rounded-full text-sm font-medium',
          currentFilter === 'Active' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100',
        ]"
      >
        Active ({{ getTaskCountByStatus('Active') }})
      </button>
      <button
        @click="currentFilter = 'Under Review'"
        :class="[
          'px-4 py-2 rounded-full text-sm font-medium',
          currentFilter === 'Under Review' ? 'bg-orange-100 text-orange-600' : 'bg-gray-100',
        ]"
      >
        Submitted ({{ getTaskCountByStatus('Under Review') }})
      </button>
      <button
        @click="currentFilter = 'Completed'"
        :class="[
          'px-4 py-2 rounded-full text-sm font-medium',
          currentFilter === 'Completed' ? 'bg-green-100 text-green-600' : 'bg-gray-100',
        ]"
      >
        Completed ({{ getTaskCountByStatus('Completed') }})
      </button>
    </div>

    <!-- Task Cards -->
    <div class="space-y-4">
      <div v-for="task in filteredTasks" :key="task.id" class="bg-white p-4 rounded-lg border">
        <div class="flex flex-col sm:flex-row sm:items-start gap-4 sm:justify-between">
          <div class="flex gap-3 flex-1">
            <div class="w-10 h-10 bg-purple-100 rounded-lg flex-shrink-0"></div>
            <div class="min-w-0 flex-1">
              <div class="flex flex-col sm:flex-row sm:items-center gap-2 justify-between">
                <h3 class="font-medium truncate">{{ task.name }}</h3>
                <span class="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm self-start">
                  {{ task.status }}
                </span>
              </div>
              <div class="flex items-center gap-2 text-sm text-gray-600 mt-1">
                <img :src="task.platformIcon" class="w-4 h-4" />
                <span>{{ task.actionType }}</span>
              </div>
              <p class="text-sm text-gray-600 mt-1 line-clamp-2">{{ task.description }}</p>
            </div>
          </div>
        </div>
        <div
          class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-4"
        >
          <div class="flex flex-wrap items-center gap-2 sm:gap-4 text-sm">
            <span class="text-green-600 font-medium">${{ task.reward }}</span>
            <span class="text-gray-600">{{ task.timeLeft }}</span>
            <span class="text-gray-600 hidden sm:inline">{{ task.acceptedTime }}</span>
          </div>
          <button class="w-full sm:w-auto px-4 py-2 bg-purple-600 text-white rounded-lg text-sm">
            Submit Proof
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'MyTasks',
  computed: {
    filteredTasks() {
      return this.tasks.filter((task) => task.status === this.currentFilter)
    },
  },
  methods: {
    getTaskCountByStatus(status) {
      return this.tasks.filter((task) => task.status === status).length
    },
  },
  data() {
    return {
      currentFilter: 'Active',
      taskStats: {
        active: 2,
        underReview: 2,
        completed: 3,
      },
      tasks: [
        {
          id: 1,
          name: 'TechStartup Growth Campaign',
          platformIcon: '/src/assets/social-icons/instagram.png',
          actionType: 'Follow',
          description: 'Follow @techstartup on Instagram',
          status: 'Active',
          reward: '2.50',
          timeLeft: '1 day left',
          acceptedTime: 'Accepted 2 hours ago',
        },
        {
          id: 2,
          name: 'Fashion Brand Boost',
          platformIcon: '/src/assets/social-icons/instagram.png',
          actionType: 'Like',
          description: 'Like the last 5 posts from @fashionbrand',
          status: 'Active',
          reward: '1.25',
          timeLeft: '3 hours left',
          acceptedTime: 'Accepted 1 day ago',
        },
      ],
    }
  },
}
</script>
