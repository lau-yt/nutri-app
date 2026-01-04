<script setup lang="ts">
import CardPatient from '@/components/detail/CardPatient.vue';

import { ref } from 'vue';
import type { Patient } from '@/modules/patients/patient.types';
import { usePatient } from '@/composables/usePatient';
import { useRoute, useRouter } from 'vue-router';
import { onMounted } from 'vue';
import Button from 'primevue/button';

const route = useRoute();
const router = useRouter();
const { detailPatient } = usePatient();

const patient = ref<Patient | null>(null);
const patientId = route.params.id as string;

onMounted(async () => {
  const result = await detailPatient(patientId);
  console.log('PatientDetailView - patient loaded:', result);
  patient.value = Array.isArray(result) ? result[0] : result;
});

function goToNewPlan() {
  router.push({
    name: 'agregar-plan',
    query: { patientId },
  });
}
</script>
<template>
  <div class="patient-page">
    <CardPatient :patient="patient && { ...patient, plans: undefined }" />

    <div class="actions">
      <Button label="Agregar plan" icon="pi pi-plus" @click="goToNewPlan" />
      <p>{{ patient?.plans }}</p>
    </div>
  </div>
</template>
<style scoped>
.patient-page {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.actions {
  margin-top: 16px;
}
</style>
