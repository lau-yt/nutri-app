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
