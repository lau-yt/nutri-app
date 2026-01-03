import { defineStore } from 'pinia';
import { ref } from 'vue';

export const STORAGE_KEY = 'auth_tokens';

export const useAuthStore = defineStore('auth', () => {
  const userId = ref<string | null>(null);
  const nutritionistId = ref<string | null>(null);
  const access_token = ref<string | null>(null);
  const refresh_token = ref<string | null>(null);
  const isAuthenticated = ref(false);

  const setSession = (user: any) => {
    isAuthenticated.value = true;
    userId.value = user.id;
    nutritionistId.value = user.id;

    // Persistir userId junto con los tokens (crear entrada si no existe)
    const stored = localStorage.getItem(STORAGE_KEY);
    const data = stored ? JSON.parse(stored) : {};
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...data, userId: user.id })
    );
  };

  const clearSession = () => {
    userId.value = null;
    nutritionistId.value = null;
    access_token.value = null;
    refresh_token.value = null;
    isAuthenticated.value = false;
    localStorage.removeItem(STORAGE_KEY);
    console.log('Session cleared', access_token.value, refresh_token.value);
  };

  const setTokens = (accessToken: string, refreshToken: string) => {
    access_token.value = accessToken;
    refresh_token.value = refreshToken;

    const stored = localStorage.getItem(STORAGE_KEY);
    const data = stored ? JSON.parse(stored) : {};
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...data, accessToken, refreshToken })
    );
  };
  const rehydrate = () => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;

    const { accessToken, refreshToken, userId: storedUserId } = JSON.parse(raw);
    access_token.value = accessToken;
    refresh_token.value = refreshToken;

    // Restaurar el estado de autenticación si hay tokens válidos
    if (accessToken && refreshToken && storedUserId) {
      userId.value = storedUserId;
      nutritionistId.value = storedUserId;
      isAuthenticated.value = true;
    }
  };

  return {
    userId,
    nutritionistId,
    access_token,
    refresh_token,
    isAuthenticated,
    setSession,
    clearSession,
    setTokens,
    rehydrate,
  };
});
