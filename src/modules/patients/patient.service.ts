import {
  fetchPatients,
  createPatient,
  fetchPatientById,
  activityPatientId,
  deletePatient,
} from './patient.api';
import type { Patient } from './patient.types';

export const getPatients = async (idNutricionista: string) => {
  const { data } = await fetchPatients(idNutricionista);
  return data;
};

export const addPatient = async (patientData: Patient) => {
  const { data } = await createPatient(patientData);
};

export const patchPatientSoft = async (patientId: string) => {
  try {
    const { data } = await deletePatient(patientId);
    return data[0];
  } catch (error) {
    console.log(`error: ${error}`);
    return false;
  }
};

export const getPatientById = async (idPatient: string) => {
  const { data } = await fetchPatientById(idPatient);
  return data;
};

export const getPatientActivityById = async (idPatient: string) => {
  const { data } = await activityPatientId(idPatient);
  return data;
};
