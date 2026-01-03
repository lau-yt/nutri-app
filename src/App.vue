<script setup lang="ts">
import Toast from 'primevue/toast';
import BaseLayout from './layouts/BaseLayout.vue';
import { useAuth } from '@/composables/useAuth';
import { useAuthStore } from '@/stores/auth.store';
import { useRouter } from 'vue-router';
import { onMounted } from 'vue';

const router = useRouter();
const { refreshSession, iniAtuh } = useAuth();
const authStore = useAuthStore();

window.addEventListener('auth:unauthorized', async () => {
  try {
    await refreshSession();
  } catch {
    authStore.clearSession();
    router.push('/login');
  }
});

onMounted(() => {
  iniAtuh();
});
</script>

<template>
  <BaseLayout>
    <RouterView />
    <Toast position="bottom-right" />
  </BaseLayout>
</template>

<style scoped></style>
