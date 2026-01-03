<script setup lang="ts" generic="T">
import Button from 'primevue/button';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import Menu from 'primevue/menu';
import { ref, computed } from 'vue';
import { FilterMatchMode } from '@primevue/core/api';
import InputText from 'primevue/inputtext';
import type { TableAction } from '../types/datatable.types';

const props = defineProps<{
  items: Array<T>;
  columns: {
    field?: string;
    header: string;
    sortable?: boolean;
  }[];
  options?: TableAction<T>[];

  paginator?: boolean;
  rows?: number;
  rowsPerPageOptions?: number[];

  search?: boolean;
}>();

const menu = ref();
const selectedRow = ref<T | null>(null);

const filters = ref({
  global: { value: null, matchMode: FilterMatchMode.CONTAINS },
});

const toggle = (event: any, row: T) => {
  selectedRow.value = row;
  menu.value?.toggle(event);
};

const menuModel = computed(() =>
  (props.options ?? []).map((action) => ({
    label: action.label,
    icon: action.icon,
    command: () => {
      if (selectedRow.value && action.command) {
        action.command(selectedRow.value);
      }
    },
  }))
);

const filtersApplied = computed(() => {
  return props.columns.filter((c) => c.field).map((c) => c.field as string);
});
</script>

<template>
  <div v-if="search ?? false" class="mb-3">
    <span class="p-input-icon-left">
      <i class="pi pi-search" />
      <InputText v-model="filters.global.value" placeholder="Buscar..." />
    </span>
  </div>
  <DataTable
    :value="items"
    :filters="filters"
    :globalFilterFields="filtersApplied"
    paginator
    :rows="rows ?? 10"
    :rowsPerPageOptions="rowsPerPageOptions ?? [10, 20, 50]"
    tableStyle="min-width: 50rem"
  >
    <template #empty> No hay coincidencias con la palabra buscada. </template>
    <template #loading> Cargando. Por favor, espere. </template>
    <Column
      v-for="column in columns"
      :key="column.field || column.header"
      :field="column.field"
      :header="column.header"
      :sortable="column.sortable"
    >
      <template v-if="!column.field" #body="{ data }">
        <Button
          type="button"
          icon="pi pi-ellipsis-v"
          @click="(event) => toggle(event, data)"
          aria-haspopup="true"
        />
      </template>
    </Column>
  </DataTable>
  <Menu ref="menu" id="overlay_menu" :model="menuModel" :popup="true" />
</template>
