import axios from 'axios';
import { env } from '../config/env';

const api = axios.create({
  baseURL: `${env.urldb}`,
  headers: {
    apikey: env.keydb,
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    if (error.response?.status === 401) {
      const refresh = localStorage.getItem('refresh_token');

      const { data } = await api.post(
        '/auth/v1/token?grant_type=refresh_token',
        { refresh_token: refresh }
      );

      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('refresh_token', data.refresh_token);

      error.config.headers.Authorization = `Bearer ${data.access_token}`;

      return api.request(error.config);
    }

    return Promise.reject(error);
  }
);

export default api;
