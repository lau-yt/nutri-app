<script setup lang="ts">
import { ref } from 'vue';
import DataTable, {
  type Patient,
  type TableAction,
} from '../components/DataTable.vue';

const items = ref([
  {
    apellido: 'García',
    nombre: 'María',
    obraSocial: 'OSDE',
    email: 'mariagarcia@gmail.com',
    genero: 'Femenino',
  },
  {
    apellido: 'Pérez',
    nombre: 'Juan',
    obraSocial: 'Swiss Medical',
    email: 'perezj@gmail.com',
    genero: 'Masculino',
  },
  {
    apellido: 'López',
    nombre: 'Ana',
    obraSocial: 'Galeno',
    email: 'analopez@gmail.com',
    genero: 'Femenino',
  },
  {
    apellido: 'Martínez',
    nombre: 'Carlos',
    obraSocial: 'Medifé',
    email: '',
    genero: 'Masculino',
  },
  {
    apellido: 'Sánchez',
    nombre: 'Lucía',
    obraSocial: 'OSDE',
    email: '',
    genero: 'Femenino',
  },
  {
    apellido: 'EEEEE',
    nombre: 'MarEEEEía',
    obraSocial: 'OSDE',
    email: 'mariagarcia@gmail.com',
    genero: 'Femenino',
  },
  {
    apellido: 'Pérez',
    nombre: 'Juan',
    obraSocial: 'Swiss Medical',
    email: 'perezj@gmail.com',
    genero: 'Masculino',
  },
  {
    apellido: 'López',
    nombre: 'Ana',
    obraSocial: 'Galeno',
    email: 'analopez@gmail.com',
    genero: 'Femenino',
  },
  {
    apellido: 'Martínez',
    nombre: 'Carlos',
    obraSocial: 'Medifé',
    email: '',
    genero: 'Masculino',
  },
  {
    apellido: 'Sánchez',
    nombre: 'Lucía',
    obraSocial: 'OSDE',
    email: '',
    genero: 'Femenino',
  },
  {
    apellido: 'García',
    nombre: 'María',
    obraSocial: 'OSDE',
    email: 'mariagarcia@gmail.com',
    genero: 'Femenino',
  },
  {
    apellido: 'Pérez',
    nombre: 'Juan',
    obraSocial: 'Swiss Medical',
    email: 'perezj@gmail.com',
    genero: 'Masculino',
  },
  {
    apellido: 'AAAAA',
    nombre: 'AAAAAna',
    obraSocial: 'Galeno',
    email: 'analopez@gmail.com',
    genero: 'Femenino',
  },
  {
    apellido: 'fsefa',
    nombre: 'fes',
    obraSocial: 'Medifé',
    email: '',
    genero: 'Masculino',
  },
  {
    apellido: 'faesfa',
    nombre: 'fasefa',
    obraSocial: 'OSDE',
    email: '',
    genero: 'Femenino',
  },
]);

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
    :rowPerPageOptions="[5, 10, 20]"
  />
</template>

<style scoped></style>
