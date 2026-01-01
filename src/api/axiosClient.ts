import axios from 'axios';
import { env } from '../config/env';
import { useAuthStore } from '@/stores/auth.store';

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
  (error) => {
    if (error.response?.status === 401) {
      window.dispatchEvent(new CustomEvent('auth:unauthorized'));
    }

    return Promise.reject(error);
  }
);

export default api;
