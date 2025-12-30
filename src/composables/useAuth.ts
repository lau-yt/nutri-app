import { ref, computed } from 'vue';
import { supabase } from '@/supabase/supabaseClient';
import { useAuthStore } from '@/stores/auth.store';
import AuthApi from '@/api/auth.api';

export function useAuth() {
  const authStore = useAuthStore();

  const loading = ref(false);
  const error = ref<string | null>(null);

  const isAuthenticated = computed(() => !!authStore.userId);

  const signup = async (
    email: string,
    password: string,
    metadata: Record<string, any>
  ) => {
    loading.value = true;
    error.value = null;

    const { data, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: metadata,
      },
    });

    if (authError) {
      error.value = authError.message;
    }

    loading.value = false;
    return data;
  };

  const login = async (email: string, password: string) => {
    loading.value = true;
    error.value = null;

    try {
      const { data } = await AuthApi.login({
        email,
        password,
      });

      authStore.setSession(data.user);
      authStore.setTokens(data.access_token, data.refresh_token);
    } catch (e: any) {
      error.value = e.message;
    } finally {
      loading.value = false;
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
    authStore.clearSession();
  };

  const refreshSession = async () => {
    const authStore = useAuthStore();

    if (!authStore.refresh_token) return;

    const { data } = await AuthApi.refresh({
      refresh_token: authStore.refresh_token,
    });

    authStore.setTokens(data.access_token, data.refresh_token);
    return data.access_token;
  };

  return {
    loading,
    error,
    isAuthenticated,
    signup,
    login,
    logout,
    refreshSession,
  };
}
