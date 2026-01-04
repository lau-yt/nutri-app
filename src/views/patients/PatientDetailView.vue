<script setup lang="ts">
import CardPatient from '@/components/detail/CardPatient.vue';

import { computed, ref } from 'vue';
import type { Patient } from '@/modules/patients/patient.types';
import { usePatient } from '@/composables/usePatient';
import { useRoute, useRouter } from 'vue-router';
import { onMounted } from 'vue';
// cosas para el modal de nuevo plan
import NewPlanModal from '@/components/plans/newPlanModal.vue';
import GestionPlanes from '@/components/plans/GestionPlanes.vue';
import type { PlanFormValues } from '@/schemas/planFormSchema';
import { createPlanWithFiles } from '@/modules/plans/plan.service';
import { useAuthStore } from '@/stores/auth.store';

const route = useRoute();
const router = useRouter();
const { detailPatient } = usePatient();

const patient = ref<Patient | null>(null);
const patientId = route.params.id as string;

// cosas para el modal
const authStore = useAuthStore();
const open = ref(false);
const lastSaved = ref<PlanFormValues | null>(null);
const nutritionistId = computed(() => authStore.nutritionistId);
const uploadProgress = ref<number | null>(null);


onMounted(async () => {
  const result = await detailPatient(patientId);
  console.log('PatientDetailView - patient loaded:', result);
  patient.value = Array.isArray(result) ? result[0] : result;
});

async function onSaved(vals: PlanFormValues) {
  lastSaved.value = vals;

  const files = (vals as any).files as File[] | undefined;

  try {
    const result = await createPlanWithFiles({
      objetivo: vals.goals,
      patient_id: patientId ?? undefined,
      nutritionist_id: nutritionistId.value ?? undefined,
      files,
      onUploadProgress: (p) => {
        uploadProgress.value = p;
      },
    });

    console.log('Plan creado con archivos:', result);
  } catch (error) {
    console.error('Error creando plan:', error);
  } finally {
    uploadProgress.value = null;
  }
}




</script>
<template>
  <div class="patient-page">
    <CardPatient :patient="patient && { ...patient, plans: undefined }" />
    <p>
      {{ patient?.plans }}
    </p>
    <GestionPlanes :plans="patient?.plans" @new-plan="open = true" />
  </div>

  <NewPlanModal v-model="open" @saved="onSaved" />
</template>
<style scoped>
.patient-page {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

</style>



