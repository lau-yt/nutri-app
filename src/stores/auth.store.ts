import { defineStore } from 'pinia';
import { ref } from 'vue';

const STORAGE_KEY = 'auth_tokens';

export const useAuthStore = defineStore('auth', () => {
  const userId = ref<string | null>(null);
  const nutritionistId = ref<string | null>(null);
  const access_token = ref<string | null>(null);
  const refresh_token = ref<string | null>(null);
  const isAuthenticated = ref(false);

  const setSession = (user: any) => {
    isAuthenticated.value = true;
    userId.value = user.id;
    nutritionistId.value = user.user_metadata?.nutritionist_id ?? null;
  };

  const clearSession = () => {
    userId.value = null;
    nutritionistId.value = null;
    access_token.value = null;
    refresh_token.value = null;
    isAuthenticated.value = false;
    localStorage.removeItem(STORAGE_KEY);
  };

  const setTokens = (accessToken: string, refreshToken: string) => {
    access_token.value = accessToken;
    refresh_token.value = refreshToken;

    // Persistencia EXPLÍCITA
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ accessToken, refreshToken })
    );
  };
  const rehydrate = () => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;

    const { accessToken, refreshToken } = JSON.parse(raw);
    access_token.value = accessToken;
    refresh_token.value = refreshToken;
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
