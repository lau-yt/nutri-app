<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import DataTable from '../components/DataTable.vue';
import type { Patient } from '@/modules/patients/patient.types';
import type { TableAction } from '@/types/datatable.types';
import Button from 'primevue/button';
import { getPatients } from '@/modules/patients/patient.service';
import { useAuthStore } from '@/stores/auth.store';

const authStore = useAuthStore();
const router = useRouter();

const items = ref<Patient[]>([]);

const idNutricionista = authStore.nutritionistId || '';

//TODO: reempplazar con el id del nutricionista autenticado

onMounted(async () => {
  console.log('idNutricionista', authStore.nutritionistId);
  items.value = await getPatients(idNutricionista);
});

const actions: TableAction<Patient>[] = [
  {
    label: 'Ver detalle',
    icon: 'pi pi-eye',
    command: (data: Patient) => {
      console.log('Ver', data);
    },
  },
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
  <div class="patients-page">
    <div class="header-pacientes">
      <h1>Pacientes</h1>
      <Button
        icon="pi pi-plus"
        label="Registrar nuevo paciente"
        @click="router.push({ name: 'mis-pacientes-crear' })"
      />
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
      :rowsPerPageOptions="[5, 10, 20]"
    />
  </div>
</template>

<style scoped>
.patients-page {
  width: 100%;
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  align-self: stretch;
}

.header-pacientes {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header-pacientes h1 {
  margin: 0;
}
</style>
