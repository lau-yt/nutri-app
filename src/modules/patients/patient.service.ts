import { fetchPatients } from './patient.api';
export const getPatients = async (idNutricionista: string) => {
  const { data } = await fetchPatients(idNutricionista);
  return data;
};
