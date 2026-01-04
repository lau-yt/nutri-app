<script setup lang="ts">
import CardPatient from '@/components/detail/CardPatient.vue';

import { ref } from 'vue';
import type { Patient } from '@/modules/patients/patient.types';
import { usePatient } from '@/composables/usePatient';
import { useRoute } from 'vue-router';
import { onMounted } from 'vue';

const route = useRoute();
const { detailPatient } = usePatient();

const patient = ref<Patient | null>(null);
const patientId = route.params.id as string;

onMounted(async () => {
  const result = await detailPatient(patientId);
  patient.value = Array.isArray(result) ? result[0] : result;
});
</script>
<template>
  <div class="patient-page">
    <CardPatient :patient="patient && { ...patient, plans: undefined }" />
  </div>
</template>
<style scoped>
.patient-page {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
