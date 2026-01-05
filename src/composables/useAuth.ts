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
    profile: Record<string, any>
  ) => {
    loading.value = true;
    error.value = null;

    const redirectTo =
      typeof window !== 'undefined'
        ? `${window.location.origin}/login`
        : undefined;

    const { data, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: profile,
        emailRedirectTo: redirectTo,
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

    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (authError) {
      loading.value = false;
      throw error;
    }
    authStore.setSession(data.user);
    authStore.setTokens(data.session.access_token, data.session.refresh_token);
    error.value = null;
    loading.value = false;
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

  const iniAtuh = async () => {
    const authStore = useAuthStore();

    authStore.rehydrate();
    if (!authStore.refresh_token) return;

    const { data, error: authError } = await supabase.auth.getSession();

    if (!authError && data.session) {
      authStore.setSession(data.session.user);
      authStore.setTokens(
        data.session.access_token,
        data.session.refresh_token
      );
      return;
    }

    // Si no hay sesión en Supabase pero tenemos refresh_token, intentar refrescar
    if (authStore.refresh_token) {
      try {
        await refreshSession();
      } catch (error) {
        authStore.clearSession();
      }
    }
  };

  return {
    loading,
    error,
    isAuthenticated,
    signup,
    login,
    logout,
    refreshSession,
    iniAtuh,
  };
}
