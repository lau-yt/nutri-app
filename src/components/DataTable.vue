<script setup lang="ts" generic="T">
import Button from 'primevue/button';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import Menu from 'primevue/menu';
import { ref, computed } from 'vue';

export interface Patient {
  apellido: string;
  nombre: string;
  obraSocial: string;
  email: string;
  genero?: string;
}

export interface TableAction<T> {
  label: string;
  icon?: string;
  command?: (data: T) => void;
}
const props = defineProps<{
  items: Array<T>;
  columns: {
    field?: string;
    header: string;
    sortable?: boolean;
  }[];
  options?: TableAction<T>[];
}>();

const menu = ref();
const selectedRow = ref<T | null>(null);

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
</script>

<template>
  <DataTable
    :value="items"
    paginator
    :rows="columns.length"
    tableStyle="min-width: 50rem"
  >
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
