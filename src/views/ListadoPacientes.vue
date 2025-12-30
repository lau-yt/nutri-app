<script setup lang="ts">
import { ref, onMounted } from 'vue';
import DataTable from '../components/DataTable.vue';
import type { Patient } from '@/modules/patients/patient.types';
import type { TableAction } from '@/types/datatable.types';
import Button from 'primevue/button';
import { getPatients } from '@/modules/patients/patient.service';
import { useAuthStore } from '@/stores/auth.store';

const authStore = useAuthStore();

const items = ref<Patient[]>([]);

//TODO: reempplazar con el id del nutricionista autenticado
const idNutricionista = authStore.nutritionistId || '';

onMounted(async () => {
  items.value = await getPatients(idNutricionista);
});

const actions: TableAction<Patient>[] = [
  {
    label: 'Editar',
    icon: 'pi pi-pencil',
    command: (data: Patient) => {
      console.log('Editar', data);
    },
  },
  {
    label: 'Eliminar',
    icon: 'pi pi-trash',
    command: (data: Patient) => {
      console.log('Eliminar', data);
    },
  },
];
</script>

<template>
  <div class="header-pacientes">
    <h1>Pacientes</h1>
    <Button icon="pi pi-plus" label="Registrar nuevo paciente" />
  </div>
  <DataTable
    :items="items"
    :columns="[
      { field: 'apellido', header: 'Apellido', sortable: true },
      { field: 'nombre', header: 'Nombre' },
      { field: 'obraSocial', header: 'Obra Social' },
      { field: 'email', header: 'Email' },
      { field: 'genero', header: 'Género', sortable: true },
      { header: 'Acciones' },
    ]"
    :options="actions"
    :rows="5"
    :search="true"
    :rowPerPageOptions="[5, 10, 20]"
  />
</template>

<style scoped>
.header-pacientes {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 3.5rem;
}

.header-pacientes h1 {
  margin: 0;
}
</style>
