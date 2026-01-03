<template>
  <form class="form" @submit.prevent="onSubmit">
    <div v-for="(section, sIdx) in schema.sections" :key="sIdx" class="section">
      <div v-if="section.title" class="section__header">
        <h3 class="section__title">{{ section.title }}</h3>
        <p v-if="section.description" class="section__desc">
          {{ section.description }}
        </p>
      </div>

      <div class="grid">
        <div
          v-for="field in section.fields"
          :key="field.name"
          class="col"
          :style="{ gridColumn: `span ${field.colSpan ?? 12}` }"
        >
          <label class="label">
            {{ field.label }}
            <span v-if="field.required" class="req">*</span>
          </label>

          <!-- TEXT / EMAIL / NUMBER -->
          <InputText
            v-if="field.type === 'text' || field.type === 'email'"
            v-model="values[field.name]"
            :placeholder="field.placeholder"
            :disabled="field.disabled"
            :type="field.type"
            class="w-full"
            :invalid="Boolean(errors[field.name])"
          />
          <Password
            v-else-if="field.type === 'password'"
            v-model="values[field.name]"
            :disabled="field.disabled"
            :placeholder="field.placeholder"
            :feedback="false"
            class="w-full"
            :invalid="Boolean(errors[field.name])"
          />
          <InputNumber
            v-else-if="field.type === 'number'"
            v-model="values[field.name]"
            :disabled="field.disabled"
            class="w-full"
            :invalid="Boolean(errors[field.name])"
          />

          <!-- TEXTAREA -->
          <Textarea
            v-else-if="field.type === 'textarea'"
            v-model="values[field.name]"
            :placeholder="field.placeholder"
            :disabled="field.disabled"
            autoResize
            class="w-full"
          />

          <!-- SELECT -->
          <Dropdown
            v-else-if="field.type === 'select'"
            v-model="values[field.name]"
            :options="field.options"
            optionLabel="label"
            optionValue="value"
            :placeholder="field.placeholder"
            :disabled="field.disabled"
            class="w-full"
            :invalid="Boolean(errors[field.name])"
          />

          <!-- DATE -->
          <Calendar
            v-else-if="field.type === 'date'"
            v-model="values[field.name]"
            :placeholder="field.placeholder"
            :disabled="field.disabled"
            :dateFormat="field.dateFormat ?? 'dd/mm/yy'"
            :showIcon="field.showIcon ?? true"
            class="w-full"
          />

          <!-- FILE -->
          <FileUpload
            v-else-if="field.type === 'file'"
            mode="basic"
            name="file"
            :multiple="field.multiple ?? false"
            :accept="field.accept"
            :maxFileSize="field.maxFileSize"
            chooseLabel="Subir archivo/s"
            class="w-full"
            @select="(e) => onFileSelect(field.name, e.files)"
          />

          <small v-if="field.hint" class="hint">{{ field.hint }}</small>
          <small v-if="errors[field.name]" class="error">{{
            errors[field.name]
          }}</small>
        </div>
      </div>
    </div>

    <div v-if="showActions" class="actions">
      <slot name="actions" :submitting="isSubmitting">
        <Button type="submit" label="Guardar" :loading="isSubmitting" />
      </slot>
    </div>
  </form>
</template>

<script setup lang="ts">
import type { FormSchema } from '@/types/forms';
import { computed } from 'vue';
import InputText from 'primevue/inputtext';
import InputNumber from 'primevue/inputnumber';
import Textarea from 'primevue/textarea';
import Dropdown from 'primevue/dropdown';
import Calendar from 'primevue/calendar';
import FileUpload from 'primevue/fileupload';
import Button from 'primevue/button';
import Password from 'primevue/password';

type ValidateField = (name: string) => void;
type MarkTouched = (name: string) => void;
type AnyValues = Record<string, any>;

const props = defineProps<{
  schema: FormSchema<AnyValues>;
  values: AnyValues;
  errors: Partial<Record<string, string>>;
  isSubmitting?: boolean;
  showActions?: boolean;
}>();

const showActions = computed(() => props.showActions !== false);

const emit = defineEmits<{
  (e: 'submit'): void;
  (e: 'file-select', payload: { name: string; files: File[] }): void;
}>();

function onSubmit() {
  emit('submit');
}

function onFileSelect(name: string, files: File[] | undefined) {
  emit('file-select', { name, files: files ?? [] });
}
</script>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.section {
  background: white;
  border-radius: 12px;
  padding: 16px;
}
.section__title {
  margin: 0;
  font-size: 16px;
}
.section__desc {
  margin: 4px 0 0;
  opacity: 0.7;
  font-size: 13px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 12px;
}
.col {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.label {
  font-size: 13px;
}
.req {
  color: #d00;
  margin-left: 4px;
}
.hint {
  opacity: 0.7;
}
.error {
  color: #d00;
}
.actions {
  display: flex;
  justify-content: flex-end;
}
.w-full {
  width: 100%;
}

/**Caso para componente Password de primeVue */
:deep(.p-password) {
  width: 100%;
}

:deep(.p-password input) {
  width: 100%;
}
</style>
