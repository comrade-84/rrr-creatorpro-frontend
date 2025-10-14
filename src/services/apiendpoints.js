import api from './baseurl';

// Authentication endpoints
export const auth = {
    // Regular authentication
    register: (data) => api.post('/register', data),
    login: (data) => api.post('/login', data),
    logout: () => api.post('/logout'),

    // Password management
    changePassword: (data) => api.post('/change-password', data),
    forgotPassword: (data) => api.post('/forgot-password', data),
    resetPassword: (data) => api.post('/reset-password', data),

    // Email verification
    verifyEmail: (id, hash) => api.get(`/email/verify/${id}/${hash}`),
    resendVerification: (email) => api.post('/email/resend', { email }),
    checkEmailVerification: (email) => api.post('/check-emailverification', { email }),

    // Profile management
    updateProfile: (data) => api.post('/update-profile', data, {
        headers: {
            'Content-Type': data instanceof FormData ? 'multipart/form-data' : 'application/json',
        }
    }),
    getCurrentUser: () => api.get('/user'),

    // Social authentication
    googleRedirect: () => api.get('/auth/google/redirect'),
    googleCallback: () => api.get('/auth/google/callback'),

    // Dashboard access
    adminDashboard: () => api.get('/admin-dashboard'),

    // Campaign management
    createCampaign: (data) => api.post('/creator/campaigns', data),
    getCampaigns: (page = 1) => api.get(`/creator/campaigns?page=${page}`),
    getCampaign: (id) => api.get(`/creator/campaigns/${id}`),
    updateCampaign: (id, data) => api.put(`/creator/campaigns/${id}`, data),
    deleteCampaign: (id) => api.delete(`/creator/campaigns/${id}`),

    // Platform prices
    getPlatformPrices: () => api.get('/platform-prices'),

    // Payment
    initializePayment: (data) => api.post('/paystack/initialize', data),
    verifyPayment: (reference) => api.get(`/paystack/verify/${reference}`),

    // Wallet
    getWalletStats: () => api.get('/wallet/stats'),
    getTransactions: (page = 1) => api.get(`/transactions?page=${page}`),
    requestWithdrawal: (data) => api.post('/withdraw', data),

    // Analytics
    getAnalytics: () => api.get('/creator/analytics'),
};

export default auth;
