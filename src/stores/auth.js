import { defineStore } from 'pinia';
import auth from '@/services/apiendpoints';
import router from '@/router';

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null,
        token: localStorage.getItem('token') || null,
        isAuthenticated: false,
    }),

    getters: {
        userRole: (state) => state.user?.role,
        isAdmin: (state) => state.user?.role === 'admin',
        isCreator: (state) => state.user?.role === 'creator',
        isTasker: (state) => state.user?.role === 'tasker',
    },

    actions: {
        async initializeAuth() {
            const token = localStorage.getItem('token');
            if (token) {
                try {
                    this.token = token;
                    this.isAuthenticated = true;

                    // Fetch current user data
                    const response = await auth.getCurrentUser();
                    const user = response.data;
                    console.log('Initialize Auth - User Data:', user); // Debug log

                    if (user) {
                        this.user = user;
                        // Get current path and clean it up
                        const currentPath = window.location.pathname;
                        console.log('Current path:', currentPath); // Debug log

                        // Skip redirect for password reset routes
                        const skipRedirectRoutes = ['/reset-password', '/forgot-password', '/reset-success'];
                        if (skipRedirectRoutes.includes(currentPath)) {
                            return;
                        }

                        // If we're on unauthorized or login page, redirect based on role
                        if (currentPath === '/unauthorized' || currentPath === '/log-in' || currentPath === '/') {
                            // Determine the correct dashboard based on user role
                            const dashboardPath = this.getDashboardPath(user.role);
                            if (dashboardPath) {
                                await router.replace(dashboardPath);
                            }
                        }
                    } else {
                        throw new Error('No user data received');
                    }
                } catch (error) {
                    console.error('Auth initialization error:', error);
                    this.clearAuth();
                    if (window.location.pathname !== '/log-in') {
                        await router.replace('/log-in');
                    }
                }
            }
        },

        async login(credentials) {
            try {
                const response = await auth.login(credentials);
                console.log('Login response:', response.data); // Debug log

                // Check the exact structure of the response
                const token = response.data.auth_token;
                const user = response.data.user || response.data.data;

                if (!token) {
                    console.error('No token found in response:', response.data);
                    throw new Error('Authentication failed: No token received');
                }

                if (!user) {
                    console.error('No user data found in response:', response.data);
                    throw new Error('Authentication failed: No user data received');
                }

                this.setAuthData(token, user);
                this.navigateBasedOnRole(user.role);

                return { success: true };
            } catch (error) {
                console.error('Login error:', error);
                throw error.response?.data?.message || error.message || 'Login failed';
            }
        },

        async getCurrentUser() {
            try {
                const response = await auth.getCurrentUser();
                this.user = response.data;
                return response.data;
            } catch (error) {
                console.error('Get user error:', error);
                this.logout();
                throw error;
            }
        },

        setAuthData(token, user) {
            this.token = token;
            this.user = user;
            this.isAuthenticated = true;
            localStorage.setItem('token', token);
        },

        getDashboardPath(role) {
            if (!role || typeof role !== 'string') {
                console.warn('Invalid role:', role);
                return null;
            }

            const normalizedRole = role.toLowerCase().trim();
            const routes = {
                admin: '/admin-dashboard',
                creator: '/creator-dashboard',
                tasker: '/tasker-dashboard'
            };

            return routes[normalizedRole] || null;
        },

        async navigateBasedOnRole(role) {
            console.log('Navigating based on role:', role); // Debug log

            const dashboardPath = this.getDashboardPath(role);
            if (dashboardPath) {
                try {
                    await router.push(dashboardPath);
                } catch (error) {
                    console.error('Navigation error:', error);
                    // If navigation fails, try without catching the error
                    router.push(dashboardPath);
                }
            } else {
                console.warn('No matching route for role:', role);
                await router.push('/log-in');
            }
        },

        async logout() {
            try {
                await auth.logout();
            } catch (error) {
                console.error('Logout error:', error);
            } finally {
                this.clearAuth();
                router.push('/log-in');
            }
        },

        clearAuth() {
            this.user = null;
            this.token = null;
            this.isAuthenticated = false;
            localStorage.removeItem('token');
        },

        async handleSocialCallback(token) {
            try {
                if (!token) {
                    throw new Error('No token provided');
                }

                // Clean the token (remove any URL encoding or extra characters)
                const cleanToken = token.replace(/\s+/g, '').trim();

                // First store the token
                this.token = cleanToken;
                localStorage.setItem('token', cleanToken);
                this.isAuthenticated = true;

                // Then fetch the user data
                const response = await auth.getCurrentUser();
                const user = response.data;

                if (!user) {
                    throw new Error('Failed to get user details');
                }

                // Log the full user object to see available fields
                console.log('Google auth user data:', user);

                // Update store with user data
                this.user = {
                    ...user,
                    googleEmail: user.email,
                    googleName: user.name,
                    googleAvatar: user.avatar
                };

                // Navigate based on role
                if (user.role) {
                    const dashboardPath = this.getDashboardPath(user.role);
                    if (dashboardPath) {
                        // Use router.push with replace option to clean up the URL
                        await router.push({ path: dashboardPath, replace: true });
                    }
                } else {
                    console.warn('No role found for user:', user);
                    await router.replace('/log-in');
                }

                return this.user;
            } catch (error) {
                console.error('Social callback error:', error);
                this.clearAuth();
                throw error;
            }
        }
    }
});