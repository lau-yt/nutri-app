import api from './axiosClient';

export default {
  login(data) {
    return api.post('/auth/v1/token?grant_type=password', data);
  },
};
