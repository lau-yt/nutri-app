import { createPlan, type PlanPayload } from './plan.api';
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
