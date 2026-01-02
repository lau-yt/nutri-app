<template>
  <div class="page">
    <h2>Playground</h2>

    <Button label="Nuevo plan" icon="pi pi-plus" @click="open = true" />

    <NewPlanModal v-model="open" @saved="onSaved" />

    <pre class="debug">{{ lastSavedPretty }}</pre>

  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import Button from "primevue/button";
import NewPlanModal from "@/components/plans/newPlanModal.vue";
import type { PlanFormValues } from "@/schemas/planFormSchema";

const open = ref(false);
const lastSaved = ref<PlanFormValues | null>(null);

const lastSavedPretty = computed(() => {
  if (!lastSaved.value) return "—";
  return JSON.stringify(
    {
      ...lastSaved.value,
      files: (lastSaved.value as any).files?.map((f: File) => ({
        name: f.name,
        type: f.type,
        size: f.size,
        lastModified: f.lastModified
      }))
    },
    null,
    2
  );
});



function onSaved(vals: PlanFormValues) {
  lastSaved.value = vals;
  const payloadPreview = {
    ...vals,
    files: (vals as any).files?.map((f: File) => ({
      name: f.name,
      type: f.type,
      size: f.size
    }))
  };

  console.log("PLAN GUARDADO (raw):", vals);
  console.log("PLAN GUARDADO (payload preview):", payloadPreview);

}
</script>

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
