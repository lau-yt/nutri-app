import {
  addPatient,
  getPatients,
  getPatientById,
  getPatientActivityById,
  patchPatientSoft,
  getPatientPlansById,
} from '@/modules/patients/patient.service';
import type { Patient, PatientPayload } from '@/modules/patients/patient.types';
import { useAuthStore } from '@/stores/auth.store';
import { usePatientStore } from '@/stores/patient.store';
import { type PatientFormValues } from '@/schemas/patientFormSchema';

const authStore = useAuthStore();
const idNutricionista = authStore.nutritionistId || '';
const patientStore = usePatientStore();

function mapFormToNewPatient(
  vals: PatientFormValues,
  nutritionistId: string
): PatientPayload {
  const hasAnyActivityFilled =
    Array.isArray(vals.activities) &&
    vals.activities.some((activity: any) => {
      const rawName =
        typeof activity.activity_nombre === 'string'
          ? activity.activity_nombre
          : typeof activity.activityType === 'string'
          ? activity.activityType
          : '';

      const name = rawName.trim();

      const frequency =
        activity.frecuencia_semanal ?? activity.activityFrequencyWeekly ?? null;

      return name !== '' || typeof frequency === 'number';
    });

  return {
    nutritionist_id: nutritionistId,
    name: vals.name.trim(),
    surname: vals.surname.trim(),
    gender: vals.gender ? vals.gender : null,
    email: vals.email?.trim() ? vals.email.trim() : null,
    dni: vals.dni?.trim() ? vals.dni.trim() : null,
    birthdate: vals.birthdate
      ? vals.birthdate.toISOString().slice(0, 10)
      : null,
    insurance: vals.insurance?.trim() ? vals.insurance.trim() : null,
    occupation: vals.occupation?.trim() ? vals.occupation.trim() : null,
    heightM:
      typeof vals.heightM === 'number' && !Number.isNaN(vals.heightM)
        ? vals.heightM
        : null,
    foodPreferences: vals.foodPreferences?.trim()
      ? vals.foodPreferences.trim()
      : null,
    intolerancias: vals.intolerances?.trim() ? vals.intolerances.trim() : null,
    notes: vals.notes?.trim() ? vals.notes.trim() : null,
    activities:
      hasAnyActivityFilled && vals.activities && vals.activities.length > 0
        ? vals.activities
        : null,
  };
}

export const usePatient = () => {
  const createPatient = async (patientData: PatientFormValues) => {
    const newPatientData = mapFormToNewPatient(patientData, idNutricionista);
    return await addPatient(newPatientData);
  };

  const removePatient = async (patientId: string) => {
    return await patchPatientSoft(patientId);
  };

  const listPatients = async () => {
    const patients = await getPatients(idNutricionista);
    return patients as Patient[];
  };

  // Obtiene detalle completo del paciente, incluyendo actividades y planes
  const detailPatient = async (idPatient: string) => {
    const patient = await getPatientById(idPatient);
    const activities = await getPatientActivityById(idPatient);
    const plans = await getPatientPlansById(idPatient);
    if (patient && patient.length > 0) {
      patient[0].activities = activities;
      patient[0].plans = plans || [];
      patientStore.setCurrentPatient(patient[0] as Patient);
    } else {
      patientStore.clearCurrentPatient();
    }
    return patient;
  };

  return {
    createPatient,
    listPatients,
    removePatient,
    detailPatient,
  };
};
