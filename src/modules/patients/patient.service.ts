import { fetchPatients, createPatient } from './patient.api';
import type { NewPatient } from './patient.types';

export const getPatients = async (idNutricionista: string) => {
  const { data } = await fetchPatients(idNutricionista);
  return data;
};

export const addPatient = async (patientData: NewPatient) => {
  const { data } = await createPatient(patientData);
  return data;
};
