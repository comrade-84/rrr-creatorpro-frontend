<template>
  <div class="p-4 sm:p-6">
    <h1 class="text-xl sm:text-2xl font-semibold mb-1">Settings</h1>
    <p class="text-gray-600 mb-4 sm:mb-6">Manage your account settings and preferences</p>

    <!-- Profile Information Section -->
    <div class="bg-white rounded-lg border p-4 sm:p-6 mb-6">
      <h2 class="flex items-center gap-2 text-lg font-medium mb-6">
        <span class="material-icons">person_outline</span>
        Profile Information
      </h2>

      <div class="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 mb-6">
        <div class="relative">
          <input
            type="file"
            ref="fileInput"
            accept="image/jpeg,image/png"
            class="hidden"
            @change="handleImageUpload"
          />
          <div
            class="w-24 h-24 sm:w-20 sm:h-20 bg-purple-500 rounded-full flex items-center justify-center text-white text-2xl overflow-hidden"
          >
            <img
              v-if="profileImage"
              :src="profileImage"
              class="w-full h-full object-cover"
              alt="Profile picture"
            />
            <span v-else>{{ nameInitials }}</span>
          </div>
          <button
            @click="$refs.fileInput.click()"
            class="absolute bottom-0 right-0 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center"
          >
            <span class="material-icons text-white text-sm">edit</span>
          </button>
        </div>
        <div>
          <h3 class="font-medium">{{ fullName }}</h3>
          <p class="text-sm text-gray-600">Tasker</p>
          <p class="text-xs text-gray-500 mt-1">Upload a new profile picture (JPG, PNG, max 2MB)</p>
          <p v-if="imageError" class="text-xs text-red-500 mt-1">{{ imageError }}</p>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
          <input
            type="text"
            v-model="fullName"
            class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
          <input
            type="email"
            v-model="email"
            class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            placeholder="john.doe@email.com"
          />
        </div>
      </div>

      <div class="flex justify-end mt-6">
        <button
          @click="saveChanges"
          :disabled="!canSaveChanges || loading"
          class="px-4 py-2 rounded-lg flex items-center gap-2"
          :class="
            canSaveChanges && !loading
              ? 'bg-purple-600 text-white cursor-pointer'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          "
        >
          <span v-if="loading" class="material-icons text-sm animate-spin">sync</span>
          <span v-else class="material-icons text-sm">save</span>
          <span>{{ loading ? 'Saving...' : 'Save Changes' }}</span>
        </button>
      </div>
    </div>

    <!-- Change Password Section -->
    <div class="bg-white rounded-lg border p-6">
      <h2 class="flex items-center gap-2 text-lg font-medium mb-6">
        <span class="material-icons">lock_outline</span>
        Change Password
      </h2>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
          <div class="relative">
            <input
              :type="showCurrentPassword ? 'text' : 'password'"
              v-model="currentPassword"
              class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Enter current password"
            />
            <button
              @click="showCurrentPassword = !showCurrentPassword"
              class="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <span class="material-icons text-gray-400">
                {{ showCurrentPassword ? 'visibility' : 'visibility_off' }}
              </span>
            </button>
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">New Password</label>
          <div class="relative">
            <input
              :type="showNewPassword ? 'text' : 'password'"
              v-model="newPassword"
              class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Enter new password"
            />
            <button
              @click="showNewPassword = !showNewPassword"
              class="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <span class="material-icons text-gray-400">
                {{ showNewPassword ? 'visibility' : 'visibility_off' }}
              </span>
            </button>
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
          <div class="relative">
            <input
              :type="showConfirmPassword ? 'text' : 'password'"
              v-model="confirmPassword"
              class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Confirm new password"
            />
            <button
              @click="showConfirmPassword = !showConfirmPassword"
              class="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <span class="material-icons text-gray-400">
                {{ showConfirmPassword ? 'visibility' : 'visibility_off' }}
              </span>
            </button>
          </div>
        </div>
      </div>

      <div class="mb-6">
        <h3 class="text-sm text-gray-600 mb-2">Password requirements:</h3>
        <ul class="text-sm text-gray-600 space-y-1 list-disc list-inside">
          <li>At least 8 characters long</li>
          <li>Contains at least one uppercase letter</li>
          <li>Contains at least one number</li>
          <li>Contains at least one special character</li>
        </ul>
      </div>

      <div class="flex justify-end">
        <button
          @click="updatePassword"
          :disabled="!canUpdatePassword"
          class="px-4 py-2 rounded-lg flex items-center gap-2"
          :class="
            canUpdatePassword
              ? 'bg-purple-600 text-white cursor-pointer'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          "
        >
          <span class="material-icons text-sm">update</span>
          Update Password
        </button>
      </div>
    </div>

    <!-- Notification Preferences Section -->
    <div class="bg-white rounded-lg border p-4 sm:p-6 mb-6 mt-7">
      <h2 class="flex items-center gap-2 text-lg font-medium mb-4 sm:mb-6">
        <span class="material-icons">notifications_none</span>
        Notification Preferences
      </h2>

      <div class="space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-0">
          <div class="flex-1">
            <h3 class="font-medium">Task Updates</h3>
            <p class="text-sm text-gray-600">Get notified when your task status changes</p>
          </div>
          <label class="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" v-model="notifications.taskUpdates" class="sr-only peer" />
            <div
              class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"
            ></div>
          </label>
        </div>

        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-medium">Earnings Updates</h3>
            <p class="text-sm text-gray-600">
              Notifications when you earn money from completed tasks
            </p>
          </div>
          <label class="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" v-model="notifications.earningsUpdates" class="sr-only peer" />
            <div
              class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"
            ></div>
          </label>
        </div>

        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-medium">New Tasks Available</h3>
            <p class="text-sm text-gray-600">
              Get alerts when new tasks matching your preferences are posted
            </p>
          </div>
          <label class="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" v-model="notifications.newTasks" class="sr-only peer" />
            <div
              class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"
            ></div>
          </label>
        </div>

        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-medium">Weekly Reports</h3>
            <p class="text-sm text-gray-600">Receive weekly performance and earnings summaries</p>
          </div>
          <label class="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" v-model="notifications.weeklyReports" class="sr-only peer" />
            <div
              class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"
            ></div>
          </label>
        </div>

        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-medium">Marketing Emails</h3>
            <p class="text-sm text-gray-600">Promotional content and platform updates</p>
          </div>
          <label class="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" v-model="notifications.marketingEmails" class="sr-only peer" />
            <div
              class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"
            ></div>
          </label>
        </div>

        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-medium">SMS Notifications</h3>
            <p class="text-sm text-gray-600">Receive important updates via text message</p>
          </div>
          <label class="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" v-model="notifications.smsNotifications" class="sr-only peer" />
            <div
              class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"
            ></div>
          </label>
        </div>
      </div>

      <div class="flex justify-end mt-6">
        <button
          @click="saveNotificationPreferences"
          class="px-4 py-2 bg-purple-600 text-white rounded-lg flex items-center gap-2"
        >
          <span class="material-icons text-sm">save</span>
          Save Preferences
        </button>
      </div>
    </div>

    <!-- Danger Zone Section -->
    <div class="bg-white rounded-lg border border-red-200 p-4 sm:p-6">
      <h2 class="flex items-center gap-2 text-lg font-medium mb-4 sm:mb-6 text-red-600">
        <span class="material-icons">warning</span>
        Danger Zone
      </h2>

      <div class="bg-red-50 rounded-lg border border-red-200 p-4">
        <div class="flex flex-col sm:flex-row items-start justify-between gap-4 sm:gap-0">
          <div class="flex-1">
            <h3 class="font-medium text-red-600">Delete Account</h3>
            <p class="text-sm text-red-600">
              Permanently delete your account and all associated data
            </p>
          </div>
          <button
            @click="confirmDeleteAccount"
            class="px-4 py-2 bg-red-600 text-white rounded-lg flex items-center gap-2 hover:bg-red-700"
          >
            Delete Account
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/auth'
import auth from '@/services/apiendpoints'

export default {
  name: 'Settings',
  data() {
    return {
      fullName: '',
      email: '',
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
      showCurrentPassword: false,
      showNewPassword: false,
      showConfirmPassword: false,
      profileImage: null,
      imageError: null,
      notifications: {
        taskUpdates: true,
        earningsUpdates: true,
        newTasks: true,
        weeklyReports: true,
        marketingEmails: false,
        smsNotifications: false,
      },
      loading: false,
      passwordLoading: false,
    }
  },
  computed: {
    nameInitials() {
      return this.fullName
        .split(' ')
        .map((word) => word[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    },
    canSaveChanges() {
      return this.fullName.trim() !== '' && this.email.trim() !== '' && this.isValidEmail
    },
    isValidEmail() {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      return emailRegex.test(this.email)
    },
    canUpdatePassword() {
      return (
        this.currentPassword.trim() !== '' &&
        this.newPassword.trim() !== '' &&
        this.confirmPassword.trim() !== '' &&
        this.isValidNewPassword &&
        this.newPassword === this.confirmPassword
      )
    },
    isValidNewPassword() {
      const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/
      return passwordRegex.test(this.newPassword)
    },
  },
  async mounted() {
    this.initializeUserData()
    await this.fetchCurrentUserData()
  },
  methods: {
    initializeUserData() {
      const authStore = useAuthStore()
      if (authStore.user) {
        this.fullName = authStore.user.name || ''
        this.email = authStore.user.email || ''
      }
    },
    handleImageUpload(event) {
      const file = event.target.files[0]
      if (!file) return

      if (!['image/jpeg', 'image/png'].includes(file.type)) {
        this.imageError = 'Please upload only JPG or PNG images.'
        toast.error('Please upload only JPG or PNG images.')
        return
      }

      if (file.size > 2 * 1024 * 1024) {
        this.imageError = 'Image size should not exceed 2MB.'
        toast.error('Image size should not exceed 2MB.')
        return
      }

      this.imageError = null
      this.newAvatarFile = file
      const reader = new FileReader()
      reader.onload = (e) => {
        this.profileImage = e.target.result
      }
      reader.readAsDataURL(file)
      toast.success(
        'Image ready to be uploaded. Click Save Changes to update your profile picture.',
      )
    },
    async saveChanges() {
      if (!this.canSaveChanges || this.loading) return

      this.loading = true
      try {
        // Upload image if changed
        let avatarUrl = this.profileImage
        if (this.newAvatarFile) {
          const formData = new FormData()
          formData.append('avatar', this.newAvatarFile)
          const uploadResponse = await auth.uploadAvatar(formData)
          avatarUrl = uploadResponse.avatar_url
        }

        const response = await auth.updateProfile({
          name: this.fullName,
          email: this.email,
          avatar: avatarUrl,
        })

        // Update the auth store with new user data
        const authStore = useAuthStore()
        authStore.user = {
          ...authStore.user,
          name: this.fullName,
          email: this.email,
          avatar: avatarUrl,
        }

        toast.success('Profile updated successfully!')
      } catch (error) {
        console.error('Profile update error:', error)
        const message = error.response?.data?.message || 'Failed to update profile'
        toast.error(message)
      } finally {
        this.loading = false
        this.newAvatarFile = null
      }
    },
    async updatePassword() {
      if (!this.canUpdatePassword) return

      this.passwordLoading = true
      try {
        await auth.changePassword({
          current_password: this.currentPassword,
          password: this.newPassword,
          password_confirmation: this.confirmPassword,
        })

        // Clear password fields
        this.currentPassword = ''
        this.newPassword = ''
        this.confirmPassword = ''

        this.$toast.success('Password updated successfully!')
      } catch (error) {
        console.error('Password update error:', error)
        const message = error.response?.data?.message || 'Failed to update password'
        this.$toast.error(message)
      } finally {
        this.passwordLoading = false
      }
    },
    saveNotificationPreferences() {
      // Implement save notification preferences logic here
      console.log('Saving notification preferences...', this.notifications)
    },
    async fetchCurrentUserData() {
      try {
        const response = await auth.getCurrentUser()
        if (response.avatar) {
          this.profileImage = response.avatar
        }
      } catch (error) {
        console.error('Failed to fetch user data:', error)
      }
    },
    confirmDeleteAccount() {
      // Implement confirmation dialog and account deletion logic here
      const confirmed = window.confirm(
        'Are you sure you want to delete your account? This action cannot be undone.',
      )
      if (confirmed) {
        console.log('Deleting account...')
        // Implement account deletion logic here
      }
    },
  },
}
</script>
