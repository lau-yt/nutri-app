import { defineStore } from 'pinia';
import type { Patient } from '@/modules/patients/patient.types';
import { ref } from 'vue';

export const usePatientStore = defineStore('patient', () => {
  const patientCurrent = ref<Patient | null>(null);
});
