<template>
  <div class="page">
    <div class="header">
      <h2>{{ isEdit ? 'Editar paciente' : 'Registrar nuevo paciente' }}</h2>
      <small v-if="isEdit">ID: {{ patientId }}</small>
    </div>

    <div class="form-register-view">
      <FormRenderer
        :schema="patientFormSchema"
        :values="values"
        :errors="errors"
        :isSubmitting="isSubmitting"
        :showActions="false"
        :validateField="validateFieldByName"
        :markTouched="markTouched"
        @submit="onSubmit"
      />
    </div>

    <div class="actions">
      <Button
        label="Cancelar"
        severity="secondary"
        type="button"
        @click="router.back()"
      />
      <Button
        :label="isEdit ? 'Guardar cambios' : 'Registrar paciente'"
        type="button"
        :loading="isSubmitting"
        :disabled="isSubmitting"
        @click="onSubmit"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Button from 'primevue/button';
import FormRenderer from '@/components/form/FormRenderer.vue';
import { useForm } from '@/composables/useForm';
import { usePatient } from '@/composables/usePatient';
import { useToast } from 'primevue/usetoast';

import {
  patientFormSchema,
  patientFormInitialValues,
  type PatientFormValues,
} from '@/schemas/patientFormSchema';

const route = useRoute();
const router = useRouter();
const toast = useToast();

const patientId = computed(() => String(route.params.id ?? ''));
const isEdit = computed(() => !!route.params.id);

const {
  values,
  errors,
  isSubmitting,
  handleSubmit,
  clearErrors,
  validateFieldByName,
  markTouched,
  resetTouched,
} = useForm<PatientFormValues>({
  schema: patientFormSchema,
  initialValues: patientFormInitialValues,
});

const { createPatient } = usePatient();

onMounted(async () => {
  clearErrors();
  resetTouched();

  if (!isEdit.value) return;

  // MOCK: reemplazar por API real despu?s
  const p = await fetchPatientMock(patientId.value);

  Object.assign(values, mapPatientToForm(p));
  clearErrors();
  resetTouched();
});

function onSubmit() {
  handleSubmit(async (vals) => {
    try {
      if (!isEdit.value) {
        await createPatient(vals);
      }
      toast.add({
        severity: 'success',
        summary: 'Paciente registrado',
        detail: 'El paciente fue registrado correctamente.',
        life: 5000,
      });
      router.push({ name: 'mis-pacientes' });
    } catch (error) {
      toast.add({
        severity: 'error',
        summary: 'Error',
        detail:
          'Hubo un problema al guardar los datos del paciente. Por favor, intente nuevamente.',
        life: 8000,
      });
    }
  });
}

// ---- mocks / mappers ----
async function fetchPatientMock(id: string) {
  return {
    id,
    name: 'Juan',
    surname: 'Perez',
    gender: 'Masculino',
    email: 'juanperez@gmail.com',
    dni: '3578451',
    birthdate: '2001-09-06', // ISO
    insurance: 'osde',
    occupation: 'Recepcionista',
    weightKg: 75.2,
    heightM: 1.78,
    foodPreferences: 'Ninguna',
    intolerances: 'Ninguna',
    activityType: 'Running',
    activityFrequencyWeekly: 3,
    notes: '',
  };
}

function mapPatientToForm(p: any): PatientFormValues {
  const hasActivity =
    p.activityType || typeof p.activityFrequencyWeekly === 'number';

  return {
    name: p.name ?? '',
    surname: p.surname ?? '',
    gender: p.gender ?? '',
    email: p.email ?? '',
    dni: p.dni ?? '',
    birthdate: p.birthdate ? new Date(p.birthdate) : null,
    insurance: p.insurance ?? '',
    occupation: p.occupation ?? '',
    weightKg: typeof p.weightKg === 'number' ? p.weightKg : null,
    heightM: typeof p.heightM === 'number' ? p.heightM : null,
    foodPreferences: p.foodPreferences ?? '',
    intolerances: p.intolerances ?? '',
    activities: hasActivity
      ? [
          {
            activityType: p.activityType ?? '',
            activityFrequencyWeekly:
              typeof p.activityFrequencyWeekly === 'number'
                ? p.activityFrequencyWeekly
                : null,
          },
        ]
      : [
          {
            activityType: '',
            activityFrequencyWeekly: null,
          },
        ],
    notes: p.notes ?? '',
  };
}
</script>

<style scoped>
.page {
  padding: 16px;
  display: grid;
  gap: 12px;
  justify-items: center;
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
}
.header {
  display: grid;
  gap: 4px;
  text-align: center;
}
.actions {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
  width: 100%;
  max-width: 900px;
}
.header,
.debug {
  width: 100%;
  max-width: 900px;
}
.debug {
  background: #0b1020;
  color: #e6e6e6;
  padding: 12px;
  border-radius: 12px;
  overflow: auto;
}
.form-register-view {
  width: 100%;
}
</style>
