<script setup lang="ts">
import {
  registerFormInitialValues,
  registerFormSchema,
  type RegisterFormValues,
} from '@/schemas/registerFormSchema';
import { useForm } from '@/composables/useForm';
import FormRenderer from '@/components/form/FormRenderer.vue';
import Button from 'primevue/button';
import { useAuth } from '@/composables/useAuth';
import { useToast } from 'primevue/usetoast';
import { useRouter } from 'vue-router';

const router = useRouter();
const toast = useToast();

const { signup } = useAuth();

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void;
  (e: 'saved', payload: RegisterFormValues): void;
}>();

const { values, errors, isSubmitting, handleSubmit } =
  useForm<RegisterFormValues>({
    schema: registerFormSchema,
    initialValues: registerFormInitialValues,
  });

function onRegister() {
  handleSubmit(async (data) => {
    try {
      signup(data.email, data.password, {
        first_name: data.name,
        last_name: data.surname,
        province: data.province,
        license_number: data.nroMatricula,
      });
      toast.add({
        severity: 'success',
        summary: 'Registro exitoso',
        detail: 'Vea su correo electrónico para verificar su cuenta.',
        life: 8000,
      });
      router.push({ name: 'home' });
    } catch (error) {
      toast.add({
        severity: 'error',
        summary: 'Error de registro',
        detail:
          'Hubo un problema al crear su cuenta. Por favor, intente nuevamente.',
        life: 8000,
      });
    }
  });
}
</script>
<template>
  <div class="register-page">
    <div class="register-view">
      <h1 class="title">Registrarse</h1>
      <FormRenderer
        :schema="registerFormSchema"
        :values="values"
        :errors="errors"
        :isSubmitting="isSubmitting"
        :showwActions="false"
        @submit="onRegister"
      />
      <div class="button-wrapper">
        <Button
          label="Crear cuenta"
          class="btn-cancel"
          type="button"
          :loading="isSubmitting"
          :disabled="isSubmitting"
          @click="onRegister"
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

/* Contenedor del formulario */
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
</style>
