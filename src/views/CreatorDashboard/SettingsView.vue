<template>
  <div class="p-4 md:p-6 max-w-4xl mx-auto space-y-4 md:space-y-6">
    <!-- Header -->
    <div>
      <h1 class="text-xl md:text-2xl font-bold text-gray-800">Settings</h1>
      <p class="text-gray-500 mt-1">Manage your account preferences and security</p>
    </div>

    <!-- Profile Information Section -->
    <div class="bg-white rounded-xl border border-gray-200 p-4 md:p-6">
      <h2 class="text-base md:text-lg font-medium text-gray-800 mb-4 md:mb-6 flex items-center">
        <span class="material-icons mr-2">person</span>
        Profile Information
      </h2>

      <div class="space-y-4 md:space-y-6">
        <!-- Avatar Upload -->
        <div
          class="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <div class="relative">
            <div
              class="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden"
            >
              <img
                v-if="preview"
                :src="preview"
                alt="Avatar preview"
                class="w-full h-full object-cover"
              />
              <span v-else class="text-3xl md:text-4xl font-bold text-gray-400">{{
                userInitials
              }}</span>
            </div>
            <label
              class="absolute -bottom-2 -right-2 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-purple-700"
            >
              <input
                type="file"
                class="hidden"
                accept="image/jpeg,image/png,image/gif"
                @change="handleAvatarUpload"
              />
              <span class="material-icons text-white text-sm">add_a_photo</span>
            </label>
          </div>
          <div class="text-center sm:text-left">
            <h3 class="font-medium text-gray-900">Upload Avatar</h3>
            <p class="text-sm text-gray-500 mt-1">JPG, PNG or GIF. Max size 2MB.</p>
          </div>
        </div>

        <!-- Profile Form -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            <input
              v-model="profileData.fullName"
              type="text"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <input
              v-model="profileData.email"
              type="email"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              placeholder="john.doe@example.com"
            />
          </div>
          <div class="md:col-span-2">
            <label class="block text-sm font-medium text-gray-700 mb-2">Role</label>
            <input
              type="text"
              value="Creator"
              disabled
              class="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-500"
            />
          </div>
        </div>

        <div>
          <button
            @click="saveProfile"
            :disabled="loading"
            class="w-full sm:w-auto px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="loading" class="material-icons text-sm animate-spin">sync</span>
            <span v-else class="material-icons text-sm">save</span>
            <span>{{ loading ? 'Saving...' : 'Save Profile' }}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Change Password Section -->
    <div class="bg-white rounded-xl border border-gray-200 p-4 md:p-6">
      <h2 class="text-base md:text-lg font-medium text-gray-800 mb-4 md:mb-6 flex items-center">
        <span class="material-icons mr-2">lock</span>
        Change Password
      </h2>

      <div class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
            <input
              v-model="passwordData.current"
              type="password"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            />
          </div>
          <div class="hidden md:block"></div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">New Password</label>
            <input
              v-model="passwordData.new"
              type="password"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
            <input
              v-model="passwordData.confirm"
              type="password"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            />
          </div>
        </div>

        <div>
          <button
            @click="updatePassword"
            class="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center space-x-2"
          >
            <span class="material-icons text-sm">update</span>
            <span>Update Password</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Notification Preferences Section -->
    <div class="bg-white rounded-xl border border-gray-200 p-6">
      <h2 class="text-lg font-medium text-gray-800 mb-6 flex items-center">
        <span class="material-icons mr-2">notifications</span>
        Notification Preferences
      </h2>

      <div class="space-y-6">
        <!-- Email Notifications -->
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-medium text-gray-900">Email Notifications</h3>
            <p class="text-sm text-gray-500">Receive notifications via email</p>
          </div>
          <label class="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" v-model="notificationPrefs.email" class="sr-only peer" />
            <div
              class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"
            ></div>
          </label>
        </div>

        <!-- Push Notifications -->
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-medium text-gray-900">Push Notifications</h3>
            <p class="text-sm text-gray-500">Receive push notifications in your browser</p>
          </div>
          <label class="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" v-model="notificationPrefs.push" class="sr-only peer" />
            <div
              class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"
            ></div>
          </label>
        </div>

        <!-- Campaign Updates -->
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-medium text-gray-900">Campaign Updates</h3>
            <p class="text-sm text-gray-500">Get notified when campaigns are completed</p>
          </div>
          <label class="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" v-model="notificationPrefs.campaigns" class="sr-only peer" />
            <div
              class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"
            ></div>
          </label>
        </div>

        <!-- Weekly Reports -->
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-medium text-gray-900">Weekly Reports</h3>
            <p class="text-sm text-gray-500">Receive weekly performance summaries</p>
          </div>
          <label class="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" v-model="notificationPrefs.weeklyReports" class="sr-only peer" />
            <div
              class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"
            ></div>
          </label>
        </div>

        <!-- Security Alerts -->
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-medium text-gray-900">Security Alerts</h3>
            <p class="text-sm text-gray-500">Important security and account notifications</p>
          </div>
          <label class="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" v-model="notificationPrefs.security" class="sr-only peer" />
            <div
              class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"
            ></div>
          </label>
        </div>

        <div>
          <button
            @click="savePreferences"
            class="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center space-x-2"
          >
            <span class="material-icons text-sm">save</span>
            <span>Save Preferences</span>
          </button>
        </div>
      </div>
    </div>

    <Toaster />
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/auth'
import auth from '@/services/apiendpoints'
import { toast, Toaster } from 'vue-sonner'
import 'vue-sonner/style.css'

export default {
  name: 'SettingsView',
  components: {
    Toaster,
  },
  data() {
    return {
      userData: {},
      preview: null,
      avatarFile: null,
      profileData: {
        fullName: '',
        email: '',
      },
      passwordData: {
        current: '',
        new: '',
        confirm: '',
      },
      notificationPrefs: {
        email: true,
        push: false,
        campaigns: true,
        weeklyReports: true,
        security: true,
      },
      loading: false,
      passwordLoading: false,
    }
  },
  computed: {
    userInitials() {
      if (!this.profileData.fullName) return ''
      return this.profileData.fullName
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
    },
  },
  async mounted() {
    await this.fetchCurrentUserData()
  },
  methods: {
    initializeUserData() {
      const authStore = useAuthStore()
      if (authStore.user) {
        this.profileData.fullName = authStore.user.name || ''
        this.profileData.email = authStore.user.email || ''
      }
    },
    handleAvatarUpload(event) {
      const file = event.target.files[0]
      if (!file) return

      console.log('Selected file:', file) // Debug log

      // Validate file size (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        toast.error('File size must be less than 2MB')
        return
      }

      // Validate file type
      if (!['image/jpeg', 'image/png', 'image/gif'].includes(file.type)) {
        toast.error('File must be JPG, PNG or GIF')
        return
      }

      // Store the file for upload
      this.avatarFile = file
      console.log('File stored in avatarFile:', this.avatarFile) // Debug log

      // Create preview
      const reader = new FileReader()
      reader.onload = (e) => {
        this.preview = e.target.result
      }
      reader.readAsDataURL(file)
      toast.success('Image selected. Click Save Profile to update your avatar.')
    },
    async saveProfile() {
      this.loading = true
      try {
        // Create FormData for multipart request
        const formData = new FormData()
        formData.append('name', this.profileData.fullName)
        formData.append('email', this.profileData.email)

        // Append avatar if there's a new one
        if (this.avatarFile) {
          formData.append('avatar', this.avatarFile)
          console.log('Avatar file being sent:', this.avatarFile) // Debug log
        }

        // Update profile with FormData
        const response = await auth.updateProfile(formData)
        console.log('Profile update response:', response) // Debug log

        // Get the user data from the response
        const userData = response.data?.user || response.user
        console.log('Extracted user data:', userData) // Debug log

        // Update the auth store with new user data
        const authStore = useAuthStore()
        authStore.user = {
          ...authStore.user,
          name: this.profileData.fullName,
          email: this.profileData.email,
          avatar: userData?.avatar || null,
        }

        // Update the preview with the new avatar URL if one was returned
        if (userData?.avatar) {
          this.preview = userData.avatar
          console.log('Updated preview with new avatar:', userData.avatar) // Debug log
        }

        // Reset the avatar file after successful upload
        this.avatarFile = null
        toast.success('Profile saved successfully!')
      } catch (error) {
        console.error('Profile update error:', error)
        if (error.response?.data?.message) {
          toast.error(error.response.data.message)
        } else if (error.message) {
          toast.error(error.message)
        } else {
          toast.error('Failed to update profile')
        }
      } finally {
        this.loading = false
      }
    },
    async updatePassword() {
      // Validate passwords
      if (!this.passwordData.current || !this.passwordData.new || !this.passwordData.confirm) {
        toast.error('Please fill in all password fields')
        return
      }

      if (this.passwordData.new !== this.passwordData.confirm) {
        toast.error('New passwords do not match')
        return
      }

      this.passwordLoading = true
      try {
        await auth.changePassword({
          current_password: this.passwordData.current,
          new_password: this.passwordData.new,
          new_password_confirmation: this.passwordData.confirm,
        })

        // Clear password fields
        this.passwordData.current = ''
        this.passwordData.new = ''
        this.passwordData.confirm = ''

        toast.success('Password updated successfully!')
      } catch (error) {
        console.error('Password update error:', error)
        const message = error.response?.data?.message || 'Failed to update password'
        toast.error(message)
      } finally {
        this.passwordLoading = false
      }
    },
    savePreferences() {
      // Here you would typically make an API call to save notification preferences
      console.log('Saving notification preferences:', this.notificationPrefs)
      toast.success('Notification preferences saved successfully!')
    },

    async fetchCurrentUserData() {
      try {
        // Get data from both auth store and API
        const authStore = useAuthStore()
        const response = await auth.getCurrentUser()

        console.log('User data from API:', response) // Debug log

        // Merge the data, preferring API data over store data
        this.userData = response
        this.profileData.fullName = response.name || authStore.user?.name || ''
        this.profileData.email = response.email || authStore.user?.email || ''

        // Handle avatar
        if (response.avatar) {
          this.preview = response.avatar
          console.log('Avatar URL set:', this.preview) // Debug log
        } else if (authStore.user?.avatar) {
          this.preview = authStore.user.avatar
          console.log('Using avatar from auth store:', this.preview) // Debug log
        }

        // Update auth store with latest data from API
        if (response.name || response.email || response.avatar) {
          authStore.user = {
            ...authStore.user,
            name: response.name || authStore.user?.name,
            email: response.email || authStore.user?.email,
            avatar: response.avatar || authStore.user?.avatar,
          }
        }
      } catch (error) {
        console.error('Failed to fetch user data:', error)
        toast.error('Failed to load profile data')

        // Fallback to auth store data if API fails
        const authStore = useAuthStore()
        if (authStore.user) {
          this.profileData.fullName = authStore.user.name || ''
          this.profileData.email = authStore.user.email || ''
          this.preview = authStore.user.avatar
        }
      }
    },
  },
}
</script>
