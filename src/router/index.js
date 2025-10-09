

// import AvailableTasks from "@/views/TaskerDashboard/AvailableTasks.vue"
// import Earnings from "@/views/TaskerDashboard/Earnings.vue"
import ForgotPasswordView from '@/views/Authentication/ForgotPasswordView.vue'
import LandingPageView from '@/views/Authentication/LandingPageView.vue'
import LoginView from '@/views/Authentication/LoginView.vue'
import SignupView from '@/views/Authentication/SignupView.vue'
import ResetPasswordView from '@/views/Authentication/ResetPasswordView.vue'
import { createRouter, createWebHistory } from 'vue-router'
import { requireAuth, requireRole, redirectIfAuthenticated } from './guards'
import { handleSocialAuth } from './socialAuth'
import ResetSuccessView from '@/views/Authentication/ResetSuccessView.vue'
import DashboardView from '@/views/CreatorDashboard/DashboardView.vue'
import TaskerDashboardView from "@/views/TaskerDashboard/DashboardView.vue"
import Earnings from "@/views/TaskerDashboard/Earnings.vue"
// import DashboardView from "@/views/TaskerDashboard/DashboardView.vue"
import AvailableTasks from "@/views/TaskerDashboard/AvailableTasks.vue"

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
      path: '/email-verification/:email?',
      name: 'EmailVerification',
      component: () => import('@/views/Authentication/EmailVerificationView.vue'),
      props: true
    },
    {
      path: '/log-in',
      name: 'Login',
      component: LoginView,
      beforeEnter: redirectIfAuthenticated,
    },
    {
      path: '/forgot-password',
      name: 'ForgotPassword',
      component: ForgotPasswordView,
      meta: { requiresAuth: false, skipIfAuthenticated: false }
    },
    {
      path: '/reset-password',
      name: 'ResetPassword',
      component: ResetPasswordView,
      props: (route) => ({ token: route.query.token, email: route.query.email }),
      meta: { requiresAuth: false, skipIfAuthenticated: false }
    },
    {
      path: '/reset-success',
      name: 'ResetSuccess',
      component: ResetSuccessView,
      meta: { requiresAuth: false, skipIfAuthenticated: false }
    },
    {
      path: '/creator-dashboard',
      component: DashboardView,
      beforeEnter: requireRole(['creator']),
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

    },
    {
      path: '/tasker-dashboard',
      component: TaskerDashboardView,
      beforeEnter: [requireRole(['tasker']), handleSocialAuth],
      children: [
        {
          path: '',  // default route
          name: 'tasker-dashboard-home',
          component: () => import('@/views/TaskerDashboard/TaskerHomeView.vue')
        },
        {
          path: 'available-tasks',
          name: 'available-tasks',
          component: () => import('@/views/TaskerDashboard/AvailableTasks.vue')
        },
        {
          path: 'my-tasks',
          name: 'my-tasks',
          component: () => import('@/views/TaskerDashboard/MyTasks.vue')
        },
        {
          path: 'earnings',
          name: 'earnings',
          component: () => import('@/views/TaskerDashboard/Earnings.vue')
        },
        {
          path: 'settings',
          name: 'tasker-settings',
          component: () => import('@/views/TaskerDashboard/Settings.vue')
        },
        {
          path: 'reports',
          name: 'tasker-reports',
          component: () => import('@/views/TaskerDashboard/Reports.vue')
        }
      ]
    },
    {
      path: '/unauthorized',
      name: 'unauthorized',
      component: LoginView,
      meta: { requiresAuth: false }
    },

    {
      path: '/unauthorized',
      name: 'unauthorized',
      component: () => import('@/views/Authentication/LoginView.vue'),
      meta: { requiresAuth: false }
    }
  ],
})

// Global navigation guard to handle social auth callbacks
router.beforeEach(handleSocialAuth);

export default router
