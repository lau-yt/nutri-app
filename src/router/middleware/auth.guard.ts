import { useAuthStore } from '@/stores/auth.store';

export function authGuard(to, from, next) {
  const authStore = useAuthStore();

  if (authStore.isAuthenticated) {
    return next();
  }

  return next({ name: 'login' });
}
