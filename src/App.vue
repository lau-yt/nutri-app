<script setup lang="ts">
import Toast from 'primevue/toast';
import BaseLayout from './layouts/BaseLayout.vue';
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
  <BaseLayout>
    <RouterView />
    <Toast position="bottom-right" />
  </BaseLayout>
</template>

<style scoped></style>
