import ForgotPasswordView from '@/views/Authentication/ForgotPasswordView.vue'
import LandingPageView from '@/views/Authentication/LandingPageView.vue'
import LoginView from '@/views/Authentication/LoginView.vue'
import SignupView from '@/views/Authentication/SignupView.vue'
import ResetPasswordView from '@/views/Authentication/ResetPasswordView.vue'
import { createRouter, createWebHistory } from 'vue-router'
import ResetSuccessView from '@/views/Authentication/ResetSuccessView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'LandingPage',
      component: LandingPageView,
    },
     {
      path: '/sign-up',
      name: 'SignupPage',
      component: SignupView,
    },
     {
      path: '/log-in',
      name: 'Login',
      component: LoginView,
    },
    {
      path: '/forgot-password',
      name: 'ForgotPassword',
      component: ForgotPasswordView,
    },
    {
      path: '/reset-password',
      name: 'ResetPasssword',
      component: ResetPasswordView ,
    },
    {
      path: '/reset-success',
      name:'ResetSuccess',
      component: ResetSuccessView
    }
  ],
})

export default router
