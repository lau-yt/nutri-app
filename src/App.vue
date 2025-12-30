<script setup lang="ts">
import { useAuth } from '@/composables/useAuth';
import { useAuthStore } from '@/stores/auth.store';

const { refreshSession } = useAuth();
const authStore = useAuthStore();

window.addEventListener('auth:unauthorized', async () => {
  try {
    await refreshSession();
  } catch {
    authStore.clearSession();
    // redirigir a login si hace falta
  }
});
</script>

<template>
  <RouterView />
</template>

<style scoped></style>
