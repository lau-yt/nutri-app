import api from "../../api/axiosClient";

export const fetchPatients = (idNutricionista: string) =>
  api.get(`/rest/v1/patients?nutritionist_id=eq.${idNutricionista}&select=*`);

export const createPatient = (patientData: any) =>
  api.post("/rest/v1/patients", patientData);

export const deletePatient = (patientId: string) =>
  // api.patch(`/rest/v1/patients?id=eq.${patientId}`, { active: false });
  api.patch( `/rest/v1/patients?id=eq.${patientId}`,
    { active: false },
    {
      headers: {
        Prefer: "return=representation",
      },
    }
  );

export const fetchPatientById = (idPatient: string) =>
  api.get(`/rest/v1/patients?id=eq.${idPatient}&select=*`);
