import { defineStore } from 'pinia';
import type { Patient } from '@/modules/patients/patient.types';
import { ref } from 'vue';

// TODO: se utiliza este store para mantener el paciente actual en la vista de detalle del paciente.
export const usePatientStore = defineStore('patient', () => {
  const currentPatient = ref<Patient | null>(null);

  const setCurrentPatient = (patient: Patient | null) => {
    currentPatient.value = patient;
  };

  const clearCurrentPatient = () => {
    currentPatient.value = null;
  };

  return {
    currentPatient,
    setCurrentPatient,
    clearCurrentPatient,
  };
});
