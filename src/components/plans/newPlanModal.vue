<template>
  <Dialog
    v-model:visible="visibleProxy"
    modal
    header="Nuevo plan"
    class="plan-dialog"
    :style="{ width: 'min(720px, 92vw)' }"
  >
    <FormRenderer
        :schema="planFormSchema"
        :values="values"
        :errors="errors"
        :isSubmitting="isSubmitting"
        :showActions="false"
        @file-select="onFileSelect"
        @submit="onSubmit"
    />

    <!-- Footer real del Dialog -->
    <template #footer>
      <div class="plan-footer">
        <Button
          label="Cancelar"
          class="btn-cancel"
          type="button"
          :disabled="isSubmitting"
          @click="close"
        />
        <Button
          label="Guardar"
          class="btn-save"
          type="button"
          :loading="isSubmitting"
          :disabled="isSubmitting"
          @click="onSubmit"
        />
      </div>
    </template>
  </Dialog>
</template>

<script setup lang="ts">
import { computed } from "vue";
import Dialog from "primevue/dialog";
import Button from "primevue/button";

import FormRenderer from "@/components/form/FormRenderer.vue";
import { useForm } from "@/composables/useForm";

import {
  planFormSchema,
  planFormInitialValues,
  type PlanFormValues,
} from "@/schemas/planFormSchema"; // (si es plural en tu proyecto: planFormSchemas)

const props = defineProps<{ modelValue: boolean }>();

const emit = defineEmits<{
  (e: "update:modelValue", value: boolean): void;
  (e: "saved", payload: PlanFormValues): void;
}>();

const visibleProxy = computed({
  get: () => props.modelValue,
  set: (v) => emit("update:modelValue", v),
});

const { values, errors, isSubmitting, handleSubmit } = useForm<PlanFormValues>({
  schema: planFormSchema,
  initialValues: planFormInitialValues,
});

function onFileSelect(payload: { name: string; files: File[] }) {
  values[payload.name] = payload.files as any;
}

function close() {
  visibleProxy.value = false;
  Object.assign(values, planFormInitialValues);
}

function onSubmit() {
  handleSubmit(async (vals) => {
    emit("saved", vals);
    close();
  });
}
</script>

<style scoped>
/* En vez de pelear con width en CSS, lo pusimos inline en :style, pero igual ajustamos lo demás */
:deep(.p-dialog.plan-dialog) {
  border-radius: 12px;
}

:deep(.p-dialog.plan-dialog .p-dialog-header) {
  padding: 22px 28px;
}

:deep(.p-dialog.plan-dialog .p-dialog-title) {
  font-size: 22px;
  font-weight: 700;
}

:deep(.p-dialog.plan-dialog .p-dialog-content) {
  padding: 10px 28px 0 28px;
}

:deep(.p-dialog.plan-dialog .p-dialog-footer) {
  padding: 16px 28px 22px 28px;
}

.plan-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

/* Botones */
:deep(.p-button.btn-cancel) {
  background: transparent;
  border-color: transparent;
  color: var(--text-color);
}

:deep(.p-button.btn-cancel:hover) {
  background: rgba(0, 0, 0, 0.04);
}

:deep(.p-button.btn-save) {
  background: #6d28d9;
  border-color: #6d28d9;
}

:deep(.p-button.btn-save:hover) {
  background: #5b21b6;
  border-color: #5b21b6;
}
</style>
