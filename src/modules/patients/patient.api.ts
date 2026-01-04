import api from '../../api/axiosClient';

export const fetchPatients = (idNutricionista: string) =>
  api.get(
    `/rest/v1/patients?nutritionist_id=eq.${idNutricionista}&active=eq.${true}&select=*`
  );

export const createPatient = (patientData: any) =>
  api.post('/functions/v1/create-patient', patientData);

export const deletePatient = (patientId: string) =>
  // api.patch(`/rest/v1/patients?id=eq.${patientId}`, { active: false });
  api.patch(
    `/rest/v1/patients?id=eq.${patientId}`,
    { active: false },
    {
      headers: {
        Prefer: 'return=representation',
      },
    }
  );

export const fetchPatientById = (idPatient: string) =>
  api.get(`/rest/v1/patients?id=eq.${idPatient}&select=*`);

export const activityPatientId = (idPatient: string) =>
  api.get(
    `/rest/v1/patient_activity_with_name?patient_id=eq.${idPatient}&select=*`
  );

export const getPlansByPatientId = (idPatient: string) =>
  api.get(`/rest/v1/patient_plans_with_file?patient_id=eq.${idPatient}`);

export const getActivitiesByPatient = () =>
  api.get(`/rest/v1/activities?select=*`);
