import api from './axiosClient';

interface loginData {
  email: string;
  password: string;
}

export default {
  login(data: loginData) {
    return api.post('/auth/v1/token?grant_type=password', data);
  },
  refresh(payload: { refresh_token: string }) {
    return api.post('/auth/v1/token?grant_type=refresh_token', payload);
  },
};
