<script setup lang="ts">
import { computed, ref } from 'vue';
import Button from 'primevue/button';
import { formatDate } from '@/helpers/dateFormat';
import { env } from '@/config/env';
import type { Plan } from '@/modules/patients/patient.types';
import { getPlanFileSignedUrl } from '@/modules/plans/plan.service';

type PlanItem = Plan & {
  plan_created_at?: string;
  created_at?: string;
  uploaded_at?: string;
  file_id?: string | null;
  file_url?: string | null;
  file_name?: string | null;
};

const props = defineProps<{ plans?: PlanItem[] | null }>();

const emit = defineEmits<{
  (e: 'new-plan'): void;
}>();

const activeTab = ref<'all' | 'date'>('all');

const normalizedPlans = computed(() => props.plans ?? []);

const plansSortedByDate = computed(() => {
  return [...normalizedPlans.value].sort((a, b) => {
    const aTime = new Date(getPlanDate(a)).getTime() || 0;
    const bTime = new Date(getPlanDate(b)).getTime() || 0;
    return bTime - aTime;
  });
});

const visiblePlans = computed(() => {
  return activeTab.value === 'date' ? plansSortedByDate.value : normalizedPlans.value;
});

function getPlanDate(plan: PlanItem) {
  return plan.plan_created_at || plan.uploaded_at || plan.created_at || '';
}

function getPlanFileUrl(plan: PlanItem) {
  if (!plan.file_url) return '';
  
  getPlanFileSignedUrl(env.supabaseStorageBucket, "/"+plan.file_url, 60)
    .then((signedUrl) => {
      if (signedUrl) {
        window.open(signedUrl, '_blank', 'noopener');
      }
    })
    .catch(() => {
      // Handle error if needed
    });


}

function onNewPlan() {
  emit('new-plan');
}

function onOpenAttachment(plan: PlanItem) {
  const url = getPlanFileUrl(plan);
  if (!url) return;
  window.open(url, '_blank', 'noopener');
}
</script>

<template>
  <section class="plans">
    <div class="plans-header">
      <div class="plans-title">
        <h3>Gestion de planes</h3>
        <div class="plans-tabs">
          <button
            class="tab"
            :class="{ active: activeTab === 'all' }"
            type="button"
            @click="activeTab = 'all'"
          >
            Todas
          </button>
          <button
            class="tab"
            :class="{ active: activeTab === 'date' }"
            type="button"
            @click="activeTab = 'date'"
          >
            Por fechas
          </button>
        </div>
      </div>

      <Button label="Nuevo plan" icon="pi pi-plus" class="new-plan" @click="onNewPlan" />
    </div>

    <div v-if="visiblePlans.length === 0" class="empty">
      <span>No hay planes registrados.</span>
    </div>

    <div v-else class="plans-list">
      <article
        v-for="(plan, index) in visiblePlans"
        :key="plan.plan_id || plan.id || index"
        class="plan-card"
      >
        <div class="plan-row">
          <span class="label">Objetivos:</span>
          <span class="value">{{ plan.objetivo || '-' }}</span>
        </div>
        <div class="plan-row">
          <span class="label">Fecha de emision:</span>
          <span class="value">{{ formatDate(getPlanDate(plan)) }}</span>
        </div>
        <div v-if="plan.file_url" class="plan-actions">
          <Button
            label="Ver detalle adjunto"
            icon="pi pi-file-pdf"
            severity="secondary"
            outlined
            @click="onOpenAttachment(plan)"
          />
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.plans {
  width: min(1100px, 100%);
  margin: 28px auto 40px;
  padding: 0 3rem;
}

.plans-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
}

.plans-title h3 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-color);
}

.plans-tabs {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

.tab {
  border: none;
  background: transparent;
  color: var(--text-color-secondary);
  font-size: 0.95rem;
  padding: 6px 12px;
  border-radius: 10px;
  cursor: pointer;
}

.tab.active {
  background: #e6f0ff;
  color: #1d4ed8;
  font-weight: 600;
}

:deep(.p-button.new-plan) {
  background: #6d28d9;
  border-color: #6d28d9;
  border-radius: 10px;
}

:deep(.p-button.new-plan:hover) {
  background: #5b21b6;
  border-color: #5b21b6;
}

.plans-list {
  display: grid;
  gap: 16px;
}

.plan-card {
  background: #ffffff;
  border-radius: 12px;
  padding: 18px 22px;
  border: 1px solid #eef2f6;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
}

.plan-row {
  display: flex;
  gap: 8px;
  margin-bottom: 10px;
  color: var(--text-color);
  font-size: 0.95rem;
}

.plan-row:last-child {
  margin-bottom: 0;
}

.plan-actions {
  margin-top: 10px;
}

.label {
  color: var(--text-color-secondary);
}

.value {
  font-weight: 500;
}

.empty {
  border-radius: 12px;
  border: 1px dashed #d7dde5;
  padding: 22px;
  text-align: center;
  color: var(--text-color-secondary);
}

@media (max-width: 1024px) {
  .plans {
    padding: 0 2rem;
  }
}

@media (max-width: 768px) {
  .plans-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .plans {
    padding: 0 1.25rem;
  }
}
</style>
