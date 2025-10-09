<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Available Tasks</h1>
        <p class="text-gray-600">
          Choose from {{ filteredTasks.length }} available tasks to start earning
        </p>
      </div>

      <!-- Filters -->
      <div class="flex items-center space-x-4">
        <div class="flex items-center space-x-2">
          <Filter :size="16" class="text-gray-500" />
          <Select v-model="platformFilter">
            <SelectTrigger class="w-32">
              <SelectValue placeholder="Platform" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Platforms</SelectItem>
              <SelectItem value="instagram">Instagram</SelectItem>
              <SelectItem value="tiktok">TikTok</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Select v-model="taskTypeFilter">
          <SelectTrigger class="w-32">
            <SelectValue placeholder="Task Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="follow">Follow</SelectItem>
            <SelectItem value="like">Like</SelectItem>
            <SelectItem value="comment">Comment</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>

    <!-- Task Cards Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card
        v-for="task in filteredTasks"
        :key="task.id"
        class="hover:shadow-lg transition-shadow duration-200"
      >
        <CardHeader>
          <div class="flex items-start justify-between">
            <div class="flex items-center space-x-3">
              <div class="p-2 bg-purple-100 rounded-lg">
                <component :is="task.icon" :size="20" class="text-purple-600" />
              </div>
              <div>
                <CardTitle class="text-lg">{{ task.campaign }}</CardTitle>
                <div class="flex items-center space-x-2 text-sm text-gray-600 mt-1">
                  <Instagram :size="14" />
                  <span>{{ task.platform }}</span>
                  <span>•</span>
                  <span>{{ task.taskType }}</span>
                </div>
              </div>
            </div>
            <Badge :class="getDifficultyColor(task.difficulty)">
              {{ task.difficulty }}
            </Badge>
          </div>
        </CardHeader>

        <CardContent class="space-y-4">
          <p class="text-gray-700">{{ task.description }}</p>

          <div class="bg-gray-50 p-3 rounded-lg">
            <h4 class="font-medium text-gray-900 mb-1">Requirements:</h4>
            <p class="text-sm text-gray-600">{{ task.requirements }}</p>
          </div>

          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4">
              <div class="flex items-center space-x-1 text-green-600">
                <DollarSign :size="16" />
                <span class="font-bold">{{ task.reward }}</span>
              </div>
              <div class="flex items-center space-x-1 text-gray-600">
                <Clock :size="16" />
                <span class="text-sm">{{ task.deadline }}</span>
              </div>
            </div>

            <Button
              class="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
            >
              Accept Task
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>

    <!-- Empty State -->
    <Card v-if="filteredTasks.length === 0" class="p-12 text-center">
      <div class="space-y-4">
        <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
          <Filter :size="24" class="text-gray-400" />
        </div>
        <h3 class="text-lg font-medium text-gray-900">No tasks found</h3>
        <p class="text-gray-600">
          Try adjusting your filters to see more available tasks.
        </p>
        <Button
          variant="outline"
          @click="
            platformFilter = 'all';
            taskTypeFilter = 'all';
          "
        >
          Clear Filters
        </Button>
      </div>
    </Card>
  </div>
</template>

<script setup>
import { ref, computed } from "vue"
import {
  Instagram,
  MessageCircle,
  Heart,
  UserPlus,
  Clock,
  DollarSign,
  Filter,
} from "lucide-vue-next"

// UI components
import Card from "../../components/ui/Card.vue"
import CardHeader from "../../components/ui/CardHeader.vue"
import CardContent from "../../components/ui/CardContent.vue"
import CardTitle from "../../components/ui/CardTitle.vue"
import Button from "../../components/ui/Button.vue"
import Badge from "../../components/ui/Badge.vue"

// Custom Select components
import Select from "../../components/ui/Select.vue"
import SelectTrigger from "../../components/ui/SelectTrigger.vue"
import SelectContent from "../../components/ui/SelectContent.vue"
import SelectItem from "../../components/ui/SelectItem.vue"
import SelectValue from "../../components/ui/SelectValue.vue"

const availableTasks = [
  {
    id: 1,
    campaign: "TechStartup Growth Campaign",
    platform: "Instagram",
    taskType: "Follow",
    reward: "$2.50",
    deadline: "2 days",
    difficulty: "Easy",
    description:
      "Follow @techstartup on Instagram and engage with their latest posts",
    requirements: "Must have active Instagram account with 100+ followers",
    icon: UserPlus,
  },
  {
    id: 2,
    campaign: "Fashion Brand Boost",
    platform: "Instagram",
    taskType: "Like",
    reward: "$1.25",
    deadline: "1 day",
    difficulty: "Easy",
    description: "Like the last 5 posts from @fashionbrand",
    requirements: "Instagram account required",
    icon: Heart,
  },
  {
    id: 3,
    campaign: "Food Blog Engagement",
    platform: "Instagram",
    taskType: "Comment",
    reward: "$3.00",
    deadline: "3 days",
    difficulty: "Medium",
    description: "Leave meaningful comments on 3 food blog posts",
    requirements: "Must write genuine comments (min 10 words)",
    icon: MessageCircle,
  },
  {
    id: 4,
    campaign: "Fitness Challenge",
    platform: "TikTok",
    taskType: "Follow",
    reward: "$2.00",
    deadline: "5 days",
    difficulty: "Easy",
    description: "Follow @fitnesschallenge on TikTok",
    requirements: "Active TikTok account required",
    icon: UserPlus,
  },
  {
    id: 5,
    campaign: "Music Artist Promotion",
    platform: "Instagram",
    taskType: "Like",
    reward: "$1.75",
    deadline: "4 days",
    difficulty: "Easy",
    description: "Like and save the latest music video post",
    requirements: "Instagram account with profile picture",
    icon: Heart,
  },
  {
    id: 6,
    campaign: "Travel Blog Comments",
    platform: "Instagram",
    taskType: "Comment",
    reward: "$4.00",
    deadline: "1 week",
    difficulty: "Hard",
    description:
      "Write detailed comments about travel experiences on 5 posts",
    requirements: "Must provide travel-related insights (min 25 words per comment)",
    icon: MessageCircle,
  },
]

const platformFilter = ref("all")
const taskTypeFilter = ref("all")

const filteredTasks = computed(() =>
  availableTasks.filter((task) => {
    const platformMatch =
      platformFilter.value === "all" ||
      task.platform.toLowerCase() === platformFilter.value
    const taskTypeMatch =
      taskTypeFilter.value === "all" ||
      task.taskType.toLowerCase() === taskTypeFilter.value
    return platformMatch && taskTypeMatch
  })
)

function getDifficultyColor(difficulty) {
  switch (difficulty) {
    case "Easy":
      return "bg-green-100 text-green-800 border-green-200"
    case "Medium":
      return "bg-orange-100 text-orange-800 border-orange-200"
    case "Hard":
      return "bg-red-100 text-red-800 border-red-200"
    default:
      return "bg-gray-100 text-gray-800 border-gray-200"
  }
}
</script>









<!-- <script setup>
// import { ref, computed } from "vue"
// import Card, { CardHeader, CardContent, CardTitle } from "@/components/ui/Card.vue"
// import Button from "@/components/ui/Button.vue"
// import Badge from "@/components/ui/Badge.vue"

// import Select from "@/components/ui/Select.vue"
// import SelectTrigger from "@/components/ui/SelectTrigger.vue"
// import SelectContent from "@/components/ui/SelectContent.vue"
// import SelectItem from "@/components/ui/SelectItem.vue"
// import SelectValue from "@/components/ui/SelectValue.vue"

// import { Instagram, MessageCircle, Heart, UserPlus, Clock, DollarSign, Filter } from "lucide-vue-next"

// const availableTasks = [
//   {
//     id: 1,
//     campaign: "TechStartup Growth Campaign",
//     platform: "Instagram",
//     taskType: "Follow",
//     reward: "$2.50",
//     deadline: "2 days",
//     difficulty: "Easy",
//     description: "Follow @techstartup on Instagram and engage with their latest posts",
//     requirements: "Must have active Instagram account with 100+ followers",
//     icon: UserPlus,
//   },
//   {
//     id: 2,
//     campaign: "Fashion Brand Boost",
//     platform: "Instagram",
//     taskType: "Like",
//     reward: "$1.25",
//     deadline: "1 day",
//     difficulty: "Easy",
//     description: "Like the last 5 posts from @fashionbrand",
//     requirements: "Instagram account required",
//     icon: Heart,
//   },
//   {
//     id: 3,
//     campaign: "Food Blog Engagement",
//     platform: "Instagram",
//     taskType: "Comment",
//     reward: "$3.00",
//     deadline: "3 days",
//     difficulty: "Medium",
//     description: "Leave meaningful comments on 3 food blog posts",
//     requirements: "Must write genuine comments (min 10 words)",
//     icon: MessageCircle,
//   },
// ]

// const platformFilter = ref("all")
// const taskTypeFilter = ref("all")

// const filteredTasks = computed(() =>
//   availableTasks.filter((task) => {
//     const platformMatch =
//       platformFilter.value === "all" || task.platform.toLowerCase() === platformFilter.value
//     const taskTypeMatch =
//       taskTypeFilter.value === "all" || task.taskType.toLowerCase() === taskTypeFilter.value
//     return platformMatch && taskTypeMatch
//   })
// )

// const getDifficultyColor = (difficulty) => {
//   switch (difficulty) {
//     case "Easy":
//       return "bg-green-100 text-green-800 border border-green-200"
//     case "Medium":
//       return "bg-orange-100 text-orange-800 border border-orange-200"
//     case "Hard":
//       return "bg-red-100 text-red-800 border border-red-200"
//     default:
//       return "bg-gray-100 text-gray-800 border border-gray-200"
//   }
// }

// const clearFilters = () => {
//   platformFilter.value = "all"
//   taskTypeFilter.value = "all"
// }
</script>-->

<!-- <template> -->
<!-- <div class="space-y-6"> -->
    <!-- Header -->
    <!--<div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Available Tasks</h1>
        <p class="text-gray-600">
          Choose from {{ filteredTasks.length }} available tasks to start earning
        </p>
      </div>-->

      <!-- Filters -->
      <!-- <div class="flex items-center space-x-4"> -->
        <!-- Platform Filter -->
       <!-- <Select>
          <SelectTrigger class="w-32">
            <Filter size="16" class="text-gray-500 mr-2" />
            <SelectValue placeholder="Platform" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all" @click="platformFilter = 'all'">All Platforms</SelectItem>
            <SelectItem value="instagram" @click="platformFilter = 'instagram'">Instagram</SelectItem>
            <SelectItem value="tiktok" @click="platformFilter = 'tiktok'">TikTok</SelectItem>
          </SelectContent>
        </Select>-->

        <!-- Task Type Filter -->
        <!--<Select>
          <SelectTrigger class="w-32">
            <SelectValue placeholder="Task Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all" @click="taskTypeFilter = 'all'">All Types</SelectItem>
            <SelectItem value="follow" @click="taskTypeFilter = 'follow'">Follow</SelectItem>
            <SelectItem value="like" @click="taskTypeFilter = 'like'">Like</SelectItem>
            <SelectItem value="comment" @click="taskTypeFilter = 'comment'">Comment</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>-->

    <!-- Task Cards Grid -->
<!--<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card
        v-for="task in filteredTasks"
        :key="task.id"
        class="hover:shadow-lg transition-shadow duration-200"
      >
        <CardHeader>
          <div class="flex items-start justify-between">
            <div class="flex items-center space-x-3">
              <div class="p-2 bg-purple-100 rounded-lg">
                <component :is="task.icon" size="20" class="text-purple-600" />
              </div>
              <div>
                <CardTitle class="text-lg">{{ task.campaign }}</CardTitle>
                <div class="flex items-center space-x-2 text-sm text-gray-600 mt-1">
                  <Instagram size="14" />
                  <span>{{ task.platform }}</span>
                  <span>•</span>
                  <span>{{ task.taskType }}</span>
                </div>
              </div>
            </div>
            <Badge :class="getDifficultyColor(task.difficulty)">
              {{ task.difficulty }}
            </Badge>
          </div>
        </CardHeader>

        <CardContent class="space-y-4">
          <p class="text-gray-700">{{ task.description }}</p>

          <div class="bg-gray-50 p-3 rounded-lg">
            <h4 class="font-medium text-gray-900 mb-1">Requirements:</h4>
            <p class="text-sm text-gray-600">{{ task.requirements }}</p>
          </div>

          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4">
              <div class="flex items-center space-x-1 text-green-600">
                <DollarSign size="16" />
                <span class="font-bold">{{ task.reward }}</span>
              </div>
              <div class="flex items-center space-x-1 text-gray-600">
                <Clock size="16" />
                <span class="text-sm">{{ task.deadline }}</span>
              </div>
            </div>

            <Button
              class="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
            >
              Accept Task
            </Button>
          </div>
        </CardContent>
      </Card>
    </div> -->

    <!-- Empty State -->
    <!-- <Card v-if="filteredTasks.length === 0" class="p-12 text-center">
      <div class="space-y-4">
        <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
          <Filter size="24" class="text-gray-400" />
        </div>
        <h3 class="text-lg font-medium text-gray-900">No tasks found</h3>
        <p class="text-gray-600">
          Try adjusting your filters to see more available tasks.
        </p>
        <Button variant="outline" @click="clearFilters">Clear Filters</Button>
      </div>
    </Card>
  </div> -->
<!-- </template> -->


