import axios from 'axios';
import { env } from '../config/env';

const apiGeoref = axios.create({
  baseURL: `${env.apiURLGeoref}`,
  headers: {
    apikey: env.keydb,
    'Content-Type': 'application/json',
  },
});

export default apiGeoref;
