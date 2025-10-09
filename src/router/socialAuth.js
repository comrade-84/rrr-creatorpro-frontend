import { useAuthStore } from '@/stores/auth';

export async function handleSocialAuth(to, from, next) {
    const authStore = useAuthStore();

    // Skip social auth handling for password reset routes
    if (to.path === '/reset-password' || to.path === '/forgot-password' || to.path === '/reset-success') {
        next();
        return;
    }

    // Only handle social auth tokens, which should have a specific format or flag
    const token = to.query.token;
    const isSocialAuth = to.query.social === 'true'; // Add this flag in your social auth redirect

    if (token && isSocialAuth) {
        try {
            // Remove token from URL while preserving the base path
            const newPath = to.path;
            await authStore.handleSocialCallback(token);

            // Replace URL without the token query parameter
            next({ path: newPath, replace: true });
        } catch (error) {
            console.error('Social auth handling error:', error);
            next('/log-in');
        }
    } else {
        next();
    }
}