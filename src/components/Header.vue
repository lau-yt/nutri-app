<script setup lang="ts">
import { computed } from 'vue';
import Button from 'primevue/button';
import logoHeader from '../assets/logo-header.svg';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth.store';
import { useAuth } from '@/composables/useAuth';

const router = useRouter();

const { logout } = useAuth();
const authStore = useAuthStore();

const isAuthenticated = computed(() => authStore.isAuthenticated);

function handleLogout() {
  logout();
  router.push('/');
}

const changeRouteDynamic = computed(() => {
  if (isAuthenticated.value) {
    return '/mis-pacientes';
  } else {
    return '/';
  }
});
</script>

<template>
  <div class="app-header">
    <RouterLink :to="changeRouteDynamic" class="header-logo">
      <img :src="logoHeader" alt="Logo de NutriApp" />
    </RouterLink>
    <div class="header-actions">
      <Button
        v-if="isAuthenticated === false"
        class="p-button-outlined p-button-primary"
        icon="pi pi-sign-in pr-2"
        label="Iniciar sesión"
        v-ripple
        @click="router.push('/login')"
      />
      <Button
        v-if="isAuthenticated === false"
        class="p-button-primary"
        icon="pi pi-user-plus pr-2"
        label="Registrate"
        v-ripple
        @click="router.push('/registro')"
      />
      <Button
        v-else
        class="p-button-outlined"
        icon="pi pi-sign-out pr-2"
        label="Cerrar sesión"
        v-ripple
        @click="handleLogout"
      />
    </div>
  </div>
</template>

<style scoped>
.app-header {
  height: 5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1.5rem;
  background-color: var(--surface-0);
  border-bottom: 1px solid var(--surface-border);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.header-logo img {
  height: 2.5rem;
}

@media (min-width: 768px) {
  .header-logo img {
    height: 3rem;
  }
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.p-button {
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.p-button:active {
  transform: scale(0.96);
}
</style>
