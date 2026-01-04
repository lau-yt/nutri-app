<script setup lang="ts">
import { useRouter } from 'vue-router';
import Card from 'primevue/card';
import Button from 'primevue/button';
import type { Patient } from '@/modules/patients/patient.types';
import { formatDate } from '@/helpers/dateFormat';
import { onMounted } from 'vue';

const router = useRouter();

const props = defineProps<{
  patient: Patient | null;
}>();
</script>

<template>
  <div v-if="patient" class="patient-detail">
    <!-- Título principal -->
    <h2 class="patient-title">{{ patient.apellido }} {{ patient.nombre }}</h2>

    <!-- Card de información del paciente -->
    <Card class="patient-card">
      <template #header>
        <div class="card-header">
          <h3>Información del paciente</h3>
          <Button
            icon="pi pi-pencil"
            text
            rounded
            aria-label="Editar"
            size="small"
            outlined
            label="Editar paciente"
            @click="
              router.push({
                path: '/mis-pacientes/' + patient.id + '/editar',
              })
            "
          />
        </div>
      </template>
      <template #content>
        <!-- Grid de información básica -->
        <div class="info-grid">
          <div class="info-item">
            <span class="label">DNI:</span>
            <span class="value">{{ patient.dni || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="label">A qué se dedica:</span>
            <span class="value">{{ patient.ocupacion || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="label">Fecha de nacimiento:</span>
            <span class="value">{{
              formatDate(patient.fecha_nacimiento)
            }}</span>
          </div>
          <div class="info-item">
            <span class="label">Altura (m):</span>
            <span class="value">{{ patient.altura || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="label">Género:</span>
            <span class="value">{{ patient.genero || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="label">Peso (kg):</span>
            <span class="value">-</span>
          </div>
          <div class="info-item">
            <span class="label">Email:</span>
            <span class="value">{{ patient.email }}</span>
          </div>
          <div class="info-item">
            <span class="label">Obra social:</span>
            <span class="value">{{ patient.obra_social || '-' }}</span>
          </div>
        </div>

        <!-- Preferencias e intolerancias -->
        <div class="preferences-section">
          <div class="preference-item">
            <span class="label">Preferencias alimentarias:</span>
            <span class="value">{{
              patient.preferencias_alimentarias || '-'
            }}</span>
          </div>
          <div class="preference-item">
            <span class="label">Intolerancias:</span>
            <span class="value">{{ patient.intolerancias || '-' }}</span>
          </div>
        </div>

        <!-- Nivel de actividad física -->
        <div class="activity-section">
          <h4>Nivel de actividad física</h4>
          <div v-if="!patient.activities || patient.activities.length === 0">
            <p>Sin actividades registradas</p>
          </div>
          <table v-else class="activity-table">
            <thead>
              <tr>
                <th>Tipo de actividad</th>
                <th>Frecuencia</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="activity in patient.activities" :key="activity.id">
                <td>{{ activity.activity_nombre }}</td>
                <td>{{ activity.frecuencia_semanal }} por semana</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Notas adicionales -->
        <div class="notes-section">
          <h4>Notas adicionales:</h4>
          <p class="notes-content">{{ patient.notas || '-' }}</p>
        </div>
      </template>
    </Card>
  </div>
</template>

<style scoped>
.patient-detail {
  max-width: 1800px;
  margin: 0 auto;
  padding: 0 3rem;
  flex: 1;
}

/* ======================
   TÍTULO PRINCIPAL
====================== */
.patient-title {
  font-size: 1.7rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  color: var(--text-color);
}

/* ======================
   CARD BASE (neutra)
====================== */
.patient-card {
  box-shadow: none;
  border: none;
  background: transparent;
}

:deep(.p-card-content) {
  padding: 2rem 3rem;
  min-height: 600px;

  /* Fondo papel */
  background-color: #fdfcf8;

  /* Líneas horizontales + margen izquierdo */
  background-image:
    /* margen rojo */ linear-gradient(
      to right,
      rgba(220, 38, 38, 0),
      rgba(220, 38, 38, 0)
    ),
    /* líneas horizontales */
      repeating-linear-gradient(
        to bottom,
        transparent,
        transparent 28px,
        rgba(0, 0, 0, 0.15) 29px
      );

  /* posición del margen */
  background-size: 2px 100%, 100% 100%;

  background-position: 3.5rem 0, 0 0;

  background-repeat: no-repeat;
}

.card-header {
  padding: 0;
  margin-bottom: 1.25rem;
  border: none;
}

.card-header h3 {
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--text-color);
}

/* ======================
   INFO PRINCIPAL
====================== */
.info-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 6rem;
  row-gap: 0.75rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--p-surface-border);
}

.info-item {
  display: flex;
  gap: 0.4rem;
  font-size: 0.95rem;
}

.info-item .label {
  color: var(--text-color-secondary);
}

.info-item .value {
  color: var(--text-color);
  font-weight: 500;
}

/* ======================
   PREFERENCIAS
====================== */
.preferences-section {
  margin-top: 1.5rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--p-surface-border);
}

.preference-item {
  display: flex;
  gap: 0.4rem;
  font-size: 0.95rem;
  margin-bottom: 0.5rem;
}

.preference-item .label {
  color: var(--text-color-secondary);
}

.preference-item .value {
  color: var(--text-color);
}

/* ======================
   ACTIVIDAD FÍSICA
====================== */
.activity-table {
  width: 100%;
  border-collapse: collapse;
  background-color: var(--p-surface-100);
  color: var(--text-color);
}

.activity-table thead th {
  background-color: var(--p-surface-200);
  color: var(--text-color);
  font-weight: 600;
  text-align: left;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--p-surface-300);
}

.activity-table tbody td {
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--p-surface-100);
}

/* ======================
   NOTAS
====================== */
.notes-section {
  margin-top: 1.5rem;
}

.notes-section h4 {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.notes-content {
  max-width: 900px;
  font-size: 0.95rem;
  line-height: 1.65;
  color: var(--text-color);
}

/* ======================
   RESPONSIVE
====================== */
@media (max-width: 1024px) {
  .patient-detail {
    padding: 0 2rem;
  }

  .info-grid {
    column-gap: 3rem;
  }
}

@media (max-width: 768px) {
  .patient-detail {
    padding: 0 1.25rem;
  }

  .info-grid {
    grid-template-columns: 1fr;
    row-gap: 0.5rem;
  }

  .activity-table th {
    padding-right: 2rem;
  }
}
</style>
