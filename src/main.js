import { createApp } from 'vue'
import VueApexCharts from "vue3-apexcharts";
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import './assets/tailwind.css'


const app = createApp(App)
app.use(VueApexCharts);

app.use(createPinia())
app.use(router)


app.mount('#app')
