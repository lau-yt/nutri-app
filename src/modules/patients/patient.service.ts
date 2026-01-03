import { fetchPatients, createPatient, fetchPatientById } from './patient.api';
import type { Patient } from './patient.types';

export const getPatients = async (idNutricionista: string) => {
  const { data } = await fetchPatients(idNutricionista);
  return data;
};

export const addPatient = async (patientData: Patient) => {
  const { data } = await createPatient(patientData);
};

export const getPatientById = async (idPatient: string) => {
  const { data } = await fetchPatientById(idPatient);
  return data;
};
