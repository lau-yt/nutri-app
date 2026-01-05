<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import DataTable from '../components/DataTable.vue';
import type { ListPatient } from '@/modules/patients/patient.types';
import type { TableAction } from '@/types/datatable.types';
import Button from 'primevue/button';
import ConfirmDialog from 'primevue/confirmdialog';
import { usePatient } from '@/composables/usePatient';
import { useToast } from 'primevue/usetoast';
import { useConfirm } from 'primevue/useconfirm';

const { listPatients, removePatient } = usePatient();
const router = useRouter();
const toast = useToast();
const confirm = useConfirm();

const items = ref<ListPatient[]>([]);

onMounted(async () => {
  items.value = await listPatients();
});

const actions: TableAction<ListPatient>[] = [
  {
    label: 'Ver detalle',
    icon: 'pi pi-eye',
    command: (data: ListPatient) => {
      router.push({ name: 'mis-pacientes-detalle', params: { id: data.id } });
    },
  },
  {
    label: 'Editar',
    icon: 'pi pi-pencil',
    command: (data: ListPatient) => {
      alert('Funcionalidad de edición en desarrollo.');
    },
  },
  {
    label: 'Eliminar',
    icon: 'pi pi-trash',
    command: (data: ListPatient) => {
      confirm.require({
        message: `¿Estás seguro de que deseas eliminar al paciente ${data.nombre} ${data.apellido}? Esta acción no se puede deshacer.`,
        header: 'Confirmar eliminación',
        icon: 'pi pi-exclamation-triangle',
        acceptLabel: 'Sí, eliminar',
        rejectLabel: 'Cancelar',
        accept: async () => {
          if (!data?.id) {
            toast.add({
              severity: 'error',
              summary: 'Error al eliminar',
              detail: 'No se pudo identificar al paciente.',
              life: 5000,
            });
            return;
          }

          const removed = await removePatient(data.id);
          if (removed) {
            items.value = items.value.filter((item) => item.id !== data.id);
            toast.add({
              severity: 'success',
              summary: 'Paciente eliminado',
              detail: 'El paciente fue eliminado correctamente.',
              life: 5000,
            });
            return;
          }

          toast.add({
            severity: 'error',
            summary: 'Error al eliminar',
            detail: 'No se pudo eliminar el paciente. Intente nuevamente.',
            life: 5000,
          });
        },
      });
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
    <ConfirmDialog></ConfirmDialog>

    <DataTable
      :items="items"
      :columns="[
        { field: 'apellido', header: 'Apellido', sortable: true },
        { field: 'nombre', header: 'Nombre' },
        { field: 'obra_social', header: 'Obra Social' },
        { field: 'email', header: 'Email' },
        { field: 'genero', header: 'Género', sortable: true },
        { header: 'Acciones' },
      ]"
      :options="actions"
      :rows="20"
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
