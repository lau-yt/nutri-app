import { createPlan, getSignedUrl ,type PlanPayload } from './plan.api';
import {
  uploadPlanFile,
  type UploadPlanFileResult,
} from './plan.storage';

export type CreatePlanInput = PlanPayload & {
  files?: File[];
  onUploadProgress?: (percent: number) => void;
};

export type CreatePlanWithFilesResult = {
  plan: any;
  uploads: UploadPlanFileResult[];
};

export const createPlanWithFiles = async (
  input: CreatePlanInput
): Promise<CreatePlanWithFilesResult> => {
  const { files, onUploadProgress, ...planData } = input;

  const { data } = await createPlan(planData);
  const plan = Array.isArray(data) ? data[0] : data;

  if (!plan || !plan.id) {
    throw new Error('No plan returned from API');
  }

  const uploads: UploadPlanFileResult[] = [];

  if (files && files.length) {
    for (const file of files) {
      const upload = await uploadPlanFile({
        file,
        planId: String(plan.id),
        onProgress: onUploadProgress,
      });
      uploads.push(upload);
    }
  }

  return { plan, uploads };
};

//use getSignedUrl
export const getPlanFileSignedUrl = async (bucket: string, path: string, expires: number) => {
  const result = await getSignedUrl(bucket, path, expires);  

  if(!result || !result.data || !result.data.signed_url) {
    return null;
  }

  return result.data.signed_url;
}