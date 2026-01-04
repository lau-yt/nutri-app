import {
  fetchPatients,
  createPatient,
  fetchPatientById,
  activityPatientId,
  deletePatient,
  getPlansByPatientId,
  getActivitiesByPatient,
} from './patient.api';
import type { Patient, PatientPayload } from './patient.types';

export const getPatients = async (idNutricionista: string) => {
  const { data } = await fetchPatients(idNutricionista);
  return data;
};

export const addPatient = async (patientData: PatientPayload) => {
  console.log('addPatient - patientData:', patientData);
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

export const getPatientPlansById = async (idPatient: string) => {
  const { data } = await getPlansByPatientId(idPatient);
  console.log('getPatientPlansById - data:', data);
  return data;
};

export const getAllActivities = async () => {
  const { data } = await getActivitiesByPatient();
  return data;
};
