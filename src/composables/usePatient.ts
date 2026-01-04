import {
  addPatient,
  getPatients,
  getPatientById,
  getPatientActivityById,
  patchPatientSoft,
  getPatientPlansById,
} from '@/modules/patients/patient.service';
import type { Patient } from '@/modules/patients/patient.types';
import { useAuthStore } from '@/stores/auth.store';
import { type PatientFormValues } from '@/schemas/patientFormSchema';

const authStore = useAuthStore();
const idNutricionista = authStore.nutritionistId || '';

function mapFormToNewPatient(
  vals: PatientFormValues,
  nutritionistId: string
): Patient {
  return {
    nutritionist_id: nutritionistId,
    nombre: vals.name.trim(),
    apellido: vals.surname.trim(),
    email: vals.email.trim(),
    genero: vals.gender,
    dni: vals.dni.trim(),
    fecha_nacimiento: vals.birthdate
      ? vals.birthdate.toISOString().slice(0, 10)
      : '',
    obra_social: vals.insurance.trim(),
    ocupacion: vals.occupation.trim(),
    altura: vals.heightM ?? 0,
    intolerancias: vals.intolerances.trim(),
    preferencias_alimentarias: vals.foodPreferences.trim(),
    notas: vals.notes.trim(),
    activities: vals.activities || [],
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

  const detailPatient = async (idPatient: string) => {
    const patient = await getPatientById(idPatient);
    const activities = await getPatientActivityById(idPatient);
    const plans = await getPatientPlansById(idPatient);
    if (patient && patient.length > 0) {
      patient[0].activities = activities;
      patient[0].plans = plans || [];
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
