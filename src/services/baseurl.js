import axios from 'axios';

const api = axios.create({
    baseURL: 'http://127.0.0.1:8000/api/',
});

// Request interceptor for API calls
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            // Clean the token and ensure proper formatting
            const cleanToken = token.replace(/\s+/g, '').trim();
            config.headers.Authorization = `Bearer ${cleanToken}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for API calls
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        // Don't redirect on password reset related paths
        const passwordResetPaths = ['/reset-password', '/forgot-password', '/reset-success'];
        const currentPath = window.location.pathname;

        if (!error.response) {
            return Promise.reject(error);
        }

        // Handle 401 Unauthorized responses, but not for password reset routes
        if (error.response.status === 401 &&
            !error.config._retry &&
            !passwordResetPaths.includes(currentPath)) {

            localStorage.removeItem('token');
            window.location.href = '/log-in';
        }

        return Promise.reject(error);
    }
);

export default api;