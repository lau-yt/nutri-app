import api from './axiosClient';

export default {
  getPacientes(idNutricionista) {
    return api.get(
      `/rest/v1/patients?nutritionist_id=eq.${idNutricionista}&select=*`
    );
  },
};
