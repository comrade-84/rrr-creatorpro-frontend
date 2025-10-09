import { useAuthStore } from '@/stores/auth'

export function requireAuth(to, from, next) {
    const authStore = useAuthStore()

    // Skip auth check for routes that don't require it
    if (to.meta.requiresAuth === false) {
        next()
        return
    }

    if (!authStore.isAuthenticated) {
        next({ name: 'Login', query: { redirect: to.fullPath } })
        return
    }
    next()
}

export function requireRole(allowedRoles) {
    return (to, from, next) => {
        const authStore = useAuthStore()

        // Skip auth check for routes that don't require it
        if (to.meta.requiresAuth === false) {
            next()
            return
        }

        if (!authStore.isAuthenticated) {
            next({ name: 'Login', query: { redirect: to.fullPath } })
            return
        }

        if (!allowedRoles.includes(authStore.userRole)) {
            next({ name: 'unauthorized' })
            return
        }

        next()
    }
}

export function redirectIfAuthenticated(to, from, next) {
    const authStore = useAuthStore()

    // Don't redirect if the route is marked to not skip authenticated users
    if (to.meta.skipIfAuthenticated === false) {
        next()
        return
    }

    if (authStore.isAuthenticated) {
        authStore.navigateBasedOnRole(authStore.userRole)
        return
    }

    next()
}