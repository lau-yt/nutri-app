<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import Button from 'primevue/button';
import NewPlanModal from '@/components/plans/newPlanModal.vue';
import type { PlanFormValues } from '@/schemas/planFormSchema';
import { createPlanWithFiles } from '@/modules/plans/plan.service';
import { useAuthStore } from '@/stores/auth.store';

const open = ref(false);
const lastSaved = ref<PlanFormValues | null>(null);
const uploadProgress = ref<number | null>(null);

const route = useRoute();
const authStore = useAuthStore();

// Paciente: lo obtenemos de la ruta. Puede venir como
// /mis-pacientes/:id/... (params.id) o por query (?patientId=...)
const patientId = computed(() => {
  return (
    (route.params.id as string | undefined) ||
    (route.query.patientId as string | undefined) ||
    null
  );
});

// Nutricionista: desde el store de auth
const nutritionistId = computed(() => authStore.nutritionistId);

const lastSavedPretty = computed(() => {
  if (!lastSaved.value) return '—';
  return JSON.stringify(
    {
      ...lastSaved.value,
      files: (lastSaved.value as any).files?.map((f: File) => ({
        name: f.name,
        type: f.type,
        size: f.size,
        lastModified: f.lastModified,
      })),
    },
    null,
    2
  );
});

async function onSaved(vals: PlanFormValues) {
  lastSaved.value = vals;

  const files = (vals as any).files as File[] | undefined;

  try {
    const result = await createPlanWithFiles({
      objetivo: vals.goals,
      patient_id: patientId.value ?? undefined,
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
  <div class="page">
    <h2>Playground</h2>

    <Button label="Nuevo plan" icon="pi pi-plus" @click="open = true" />

    <NewPlanModal v-model="open" @saved="onSaved" />

    <div v-if="uploadProgress !== null">
      Subiendo archivo: {{ uploadProgress }}%
    </div>

    <pre class="debug">{{ lastSavedPretty }}</pre>
  </div>
</template>

<style scoped>
.page {
  padding: 16px;
  display: grid;
  gap: 12px;
}

.debug {
  background: #0b1020;
  color: #e6e6e6;
  padding: 12px;
  border-radius: 12px;
  overflow: auto;
}
</style>
