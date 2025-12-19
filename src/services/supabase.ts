import axios from "axios";
import { env } from '../config/env';

export const api = axios.create({
  baseURL: `${env.urldb}`,
  headers: {
    apikey: env.keydb,
    'Content-Type': 'application/json',
  },
})