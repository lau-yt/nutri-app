<script setup lang="ts">
import CardPatient from '@/components/detail/CardPatient.vue';

import { computed, ref } from 'vue';
import { usePatient } from '@/composables/usePatient';
import { useRoute, useRouter } from 'vue-router';
import { onMounted } from 'vue';
// cosas para el modal de nuevo plan
import NewPlanModal from '@/components/plans/newPlanModal.vue';
import GestionPlanes from '@/components/plans/GestionPlanes.vue';
import type { PlanFormValues } from '@/schemas/planFormSchema';
import { createPlanWithFiles } from '@/modules/plans/plan.service';
import { useAuthStore } from '@/stores/auth.store';
import { useToast } from 'primevue/usetoast';
import ProgressSpinner from 'primevue/progressspinner';
import { usePatientStore } from '@/stores/patient.store';

const toast = useToast();

const route = useRoute();
const router = useRouter();
const { detailPatient } = usePatient();
const patientStore = usePatientStore();

// Me traigo el paciente actual del store
const patient = computed(() => patientStore.currentPatient);
// ID del paciente desde la ruta. Podria obtenerse el id del paciente desde el store
const patientId = route.params.id as string;

// cosas para el modal
const authStore = useAuthStore();
const open = ref(false);
const lastSaved = ref<PlanFormValues | null>(null);
const nutritionistId = computed(() => authStore.nutritionistId);
const uploadProgress = ref<number | null>(null);
const isSavingPlan = ref(false);
const isLoadingPatient = ref(false);

onMounted(async () => {
  isLoadingPatient.value = true;
  patientStore.clearCurrentPatient();
  await detailPatient(patientId);
  isLoadingPatient.value = false;
});

async function onSaved(vals: PlanFormValues) {
  lastSaved.value = vals;

  const files = (vals as any).files as File[] | undefined;

  try {
    isSavingPlan.value = true;
    const result = await createPlanWithFiles({
      objetivo: vals.goals,
      patient_id: patientId ?? undefined,
      nutritionist_id: nutritionistId.value ?? undefined,
      files,
      onUploadProgress: (p) => {
        uploadProgress.value = p;
      },
    });
    toast.add({
      severity: 'success',
      summary: 'Plan creado',
      detail: 'El plan ha sido creado exitosamente.',
      life: 5000,
    });
    const updated = await detailPatient(patientId);
  } catch (error) {
    console.error('Error creando plan:', error);
  } finally {
    isSavingPlan.value = false;
    uploadProgress.value = null;
  }
}
</script>
<template>
  <div class="patient-page-wrapper">
    <div
      class="patient-page"
      :class="{ 'patient-page--disabled': isSavingPlan }"
      v-if="patient"
    >
      <CardPatient :patient="patient && { ...patient, plans: undefined }" />
      <GestionPlanes :plans="patient?.plans" @new-plan="open = true" />
      <NewPlanModal v-model="open" @saved="onSaved" />
    </div>

    <div v-if="isSavingPlan || isLoadingPatient" class="loading-overlay">
      <ProgressSpinner />
    </div>
  </div>
</template>
<style scoped>
.patient-page-wrapper {
  position: relative;
}

.patient-page {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.patient-page--disabled {
  pointer-events: none;
  user-select: none;
  opacity: 0.5;
}

.loading-overlay {
  position: fixed;
  inset: 0;
  background: rgba(255, 255, 255, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}
</style>
