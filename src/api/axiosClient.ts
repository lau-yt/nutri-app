import axios from 'axios';
import { env } from '../config/env';
import { useAuthStore } from '@/stores/auth.store';
import { useAuth } from '@/composables/useAuth';
import router from '@/router';

const api = axios.create({
  baseURL: `${env.urldb}`,
  headers: {
    apikey: env.keydb,
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const authStore = useAuthStore();
  if (authStore.access_token) {
    config.headers.Authorization = `Bearer ${authStore.access_token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const { refreshSession, logout } = useAuth();

    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const newAccessToken = await refreshSession();

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        return api(originalRequest);
      } catch (refreshError) {
        logout();
        router.push({ name: 'login' });
      }
    }

    if (error.response?.status >= 500) {
      router.push({ name: 'error-500' });
    }
    return Promise.reject(error);
  }
);

export default api;
