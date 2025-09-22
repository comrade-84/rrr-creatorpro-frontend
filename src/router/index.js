import ForgotPassword from '@/views/ForgotPassword.vue'
import LandingPage from '@/views/LandingPage.vue'
import Login from '@/views/Login.vue'
import Signup from '@/views/Signup.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'LandingPage',
      component: LandingPage,
    },
     {
      path: '/sign-up',
      name: 'SignupPage',
      component: Signup,
    },
     {
      path: '/log-in',
      name: 'Login',
      component: Login,
    },
    {
      path: '/forgot-password',
      name: 'ForgotPassword',
      component: ForgotPassword,
    }
  ],
})

export default router
