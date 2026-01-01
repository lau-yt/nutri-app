import api from '../../api/axiosClient';

export const fetchPatients = (idNutricionista: string) =>
  api.get(`/rest/v1/patients?nutritionist_id=eq.${idNutricionista}&select=*`);
