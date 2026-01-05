<script setup lang="ts">
import { onMounted, ref } from 'vue';
import Button from 'primevue/button';
import { useRouter } from 'vue-router';
import { supabase } from '@/supabase/supabaseClient'; //TODO: se podria mejorar esto
import { useAuthStore } from '@/stores/auth.store';

const router = useRouter();
const authStore = useAuthStore();

const status = ref<'loading' | 'success' | 'error'>('loading');
const message = ref('Confirmando tu correo, por favor espera...');

onMounted(async () => {
  try {
    const { data, error } = await supabase.auth.getSession();

    if (error) {
      status.value = 'error';
      message.value =
        'No se pudo confirmar el correo. Intenta nuevamente desde el enlace de registro.';
      return;
    }

    // Supabase genera una sesión por el enlace mágico asi que la cerramos
    if (data.session) {
      await supabase.auth.signOut();
    }

    // Limpiamos cualquier sesión previa en la aplicación
    authStore.clearSession();

    status.value = 'success';
    message.value =
      'Tu correo fue confirmado correctamente. Ahora puedes iniciar sesión.';

    //Damos un pequeño tiempo para que el usuario lea el mensaje
    setTimeout(() => {
      router.push({ name: 'login' });
    }, 1500);
  } catch (e) {
    status.value = 'error';
    message.value = 'Ocurrió un error al procesar el enlace de confirmación.';
  }
});
</script>

<template>
  <section class="page">
    <div class="card">
      <div v-if="status === 'loading'" class="icon spinner" />
      <div v-else-if="status === 'success'" class="icon success">✔</div>
      <div v-else class="icon error">!</div>

      <h1>Confirmación de correo</h1>
      <p>{{ message }}</p>

      <Button
        @click="router.push({ name: 'login' })"
        label="Ir a iniciar sesión"
      />
    </div>
  </section>
</template>

<style scoped>
.page {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.card {
  max-width: 520px;
  width: 100%;
  padding: 2.5rem 2rem;
  border-radius: 1.25rem;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.15);
  text-align: center;
}

.icon {
  width: 3rem;
  height: 3rem;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
}

.spinner {
  border: 3px solid #e5e7eb;
  border-top-color: #0ea5e9;
  animation: spin 0.7s linear infinite;
}

.success {
  background: #22c55e;
  color: white;
  font-weight: 700;
}

.error {
  background: #ef4444;
  color: white;
  font-weight: 700;
}

h1 {
  margin: 0 0 0.75rem;
}

p {
  margin: 0 0 1.5rem;
  color: #475569;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
