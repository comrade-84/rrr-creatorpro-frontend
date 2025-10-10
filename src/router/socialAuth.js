import { useAuthStore } from '@/stores/auth';

export async function handleSocialAuth(to, from, next) {
    const authStore = useAuthStore();

    // Check if this is a callback from social login
    // Look for token in both URL path and query parameters
    const tokenFromPath = to.fullPath.match(/token=([^&]+)/);
    const token = to.query.token || (tokenFromPath && tokenFromPath[1]);

    if (token) {
        try {
            // Handle the social authentication
            await authStore.handleSocialCallback(token);

            // Get the base path without query parameters
            const basePath = to.path.split('?')[0];

            // After successful auth, redirect to the appropriate dashboard
            // The role-based redirect is handled in handleSocialCallback
            return;
        } catch (error) {
            console.error('Social auth handling error:', error);
            // On error, redirect to login without the token
            next({ path: '/log-in', replace: true });
            return;
        }
    }

    // If no token, continue normally
    next();
}