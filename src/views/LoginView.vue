<script setup lang="ts">
import {
  loginFormInitialValues,
  loginFormSchema,
  type LoginFormValues,
} from '@/schemas/loginFormSchema';
import { useForm } from '@/composables/useForm';
import FormRenderer from '@/components/form/FormRenderer.vue';
import Button from 'primevue/button';
import { useAuth } from '@/composables/useAuth';
import { useToast } from 'primevue/usetoast';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth.store';
import { mapAuthError } from '../api/auth.error';

const router = useRouter();
const toast = useToast();
const authStore = useAuthStore();

const { login } = useAuth();

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void;
  (e: 'saved', payload: LoginFormValues): void;
}>();

const { values, errors, isSubmitting, handleSubmit } = useForm<LoginFormValues>(
  {
    schema: loginFormSchema,
    initialValues: loginFormInitialValues,
  }
);

function onLogin() {
  console.log('onLogin');
  handleSubmit(async (data) => {
    try {
      await login(data.email, data.password);
      toast.add({
        severity: 'success',
        summary: 'Inicio de sesión exitoso',
        life: 8000,
      });
      router.push({ name: 'mis-pacientes' });
    } catch (error: any) {
      const message = mapAuthError(error);

      authStore.clearSession();
      toast.add({
        severity: 'error',
        summary: 'Error de inicio de sesión',
        detail: message,
        life: 8000,
      });
    }
  });
}
</script>
<template>
  <div class="register-page">
    <div class="register-view">
      <h1 class="title">Inicia sesión</h1>
      <FormRenderer
        :schema="loginFormSchema"
        :values="values"
        :errors="errors"
        :isSubmitting="isSubmitting"
        :showwActions="false"
        @submit="onLogin"
      />
      <div class="button-wrapper">
        <Button
          label="Iniciar sesión"
          class="btn-cancel"
          type="button"
          :loading="isSubmitting"
          :disabled="isSubmitting"
          @keyup.enter="onLogin"
          @click="onLogin"
        />
      </div>
      <div class="register-cta">
        <span>¿Aún no estás registrado?</span>
        <Button
          label="Registrate"
          link
          class="register-link"
          @click="router.push('/registro')"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.register-page {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.register-view {
  width: 100%;
  max-width: 900px;

  background: rgba(255, 255, 255, 0.95);
  padding: 2rem;
  border-radius: 16px;

  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08);
}
.title {
  text-align: center;
  margin-bottom: 2rem;
}

.button-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 2rem;
}

.register-cta {
  margin-top: 2rem;

  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.25rem;

  font-size: 0.9rem;
  color: var(--text-color-secondary);
}

.register-link {
  padding: 0;
  font-weight: 500;
}
</style>
