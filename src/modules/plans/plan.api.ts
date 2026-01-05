import api from '@/api/axiosClient';

export type PlanPayload = {
  objetivo: string;
  patient_id?: string;
  nutritionist_id?: string;
};

export const createPlan = (payload: PlanPayload) =>
  api.post('/rest/v1/plans', payload, {
    headers: {
      Prefer: 'return=representation',
    },
  });

  ///functions/v1/get-signed-url?bucket={{bucket}}&path={{path}}&expires={{expires}}
  export const getSignedUrl = (bucket: string, path: string, expires: number) =>
  api.get(`/functions/v1/get-signed-url`, {
    params: {
      bucket,
      path,
      expires,
    },
  });