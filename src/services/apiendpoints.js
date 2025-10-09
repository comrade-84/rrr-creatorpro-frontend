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
    updateProfile: (data) => api.put('/update-profile', data),
    getCurrentUser: () => api.get('/user'),

    // Social authentication
    googleRedirect: () => api.get('/auth/google/redirect'),
    googleCallback: () => api.get('/auth/google/callback'),

    // Dashboard access
    adminDashboard: () => api.get('/admin-dashboard'),
};

export default auth;
