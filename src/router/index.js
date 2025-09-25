

import AvailableTasks from "@/views/AvailableTasks.vue"
import Dashboard from "@/views/Dashboard.vue"
import Earnings from "@/views/Earnings.vue"
import ForgotPasswordView from '@/views/Authentication/ForgotPasswordView.vue'
import LandingPageView from '@/views/Authentication/LandingPageView.vue'
import LoginView from '@/views/Authentication/LoginView.vue'
import SignupView from '@/views/Authentication/SignupView.vue'
import ResetPasswordView from '@/views/Authentication/ResetPasswordView.vue'
import { createRouter, createWebHistory } from 'vue-router'
import ResetSuccessView from '@/views/Authentication/ResetSuccessView.vue'
import DashboardView from '@/views/CreatorDashboard/DashboardView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // {
    //   path: '/',
    //   name: 'LandingPage',
    //   component: LandingPage,
    // },
    //  {
    //   path: '/sign-up',
    //   name: 'SignupPage',
    //   component: Signup,
    // },
    //  {
    //   path: '/log-in',
    //   name: 'Login',
    //   component: Login,
    // },
    // {
    //   path: '/forgot-password',
    //   name: 'ForgotPassword',
    //   component: ForgotPassword,
    // },
    {
      path: "/AvailableTasks",
      name: "AvailableTasks",
      component: AvailableTasks,
    },
    {
      path: "/Dashboard",
      name: "Dashboard",
      component: Dashboard
    },
    {
      path: "/Earnings",
      name: "Earnings",
      component:Earnings
    },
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
      component: ResetPasswordView,
    },
    {
      path: '/reset-success',
      name: 'ResetSuccess',
      component: ResetSuccessView
    },
    {
      path: '/creator-dashboard',
      component: DashboardView,
      children: [
        {
          path: '',
          name: 'dashboard',
          component: () => import('@/views/CreatorDashboard/DashboardHomeView.vue')
        },
        {
          path: 'wallet',
          name: 'wallet',
          component: () => import('@/views/CreatorDashboard/WalletView.vue')
        },
        {
          path: 'campaigns',
          name: 'campaigns',
          component: () => import('@/views/CreatorDashboard/CampaignsView.vue')
        },
        {
          path: 'campaigns/create',
          name: 'createCampaign',
          component: () => import('@/views/CreatorDashboard/CreateCampaignView.vue')
        },
        {
          path: 'reports',
          name: 'reports',
          component: () => import('@/views/CreatorDashboard/ReportsView.vue')
        },
        {
          path: 'settings',
          name: 'settings',
          component: () => import('@/views/CreatorDashboard/SettingsView.vue')
        }
      ]

    }

  ],
})

export default router
