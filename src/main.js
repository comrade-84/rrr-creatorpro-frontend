import { createApp } from 'vue'
import VueApexCharts from "vue3-apexcharts";
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import './assets/tailwind.css'


const app = createApp(App)
app.use(VueApexCharts);

const pinia = createPinia()
app.use(pinia)
app.use(router)

// Initialize authentication state
import { useAuthStore } from '@/stores/auth'
const authStore = useAuthStore(pinia)

// Initialize auth state before mounting the app
authStore.initializeAuth().then(() => {
    app.mount('#app')
}).catch(() => {
    // Mount the app even if auth fails
    app.mount('#app')
})
