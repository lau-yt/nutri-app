import type { SupabaseClient } from '@supabase/supabase-js';
import { supabase } from '@/supabase/supabaseClient';
import { env } from '@/config/env';

const EDGE_FUNCTION_URL = env.edgeUploadPlanUrl;

export type UploadPlanFileParams = {
  file: File;
  planId: string;
  supabaseClient?: SupabaseClient;
  onProgress?: (progress: number) => void;
};

export type UploadPlanFileResult = {
  key: string;
  signed_url: string;
  db_record: unknown | null;
};

export async function uploadPlanFile({
  file,
  planId,
  supabaseClient = supabase as SupabaseClient,
  onProgress = () => {},
}: UploadPlanFileParams): Promise<UploadPlanFileResult> {
  console.log({ EDGE_FUNCTION_URL });
  if (!file) throw new Error('No file provided');
  if (!planId) throw new Error('planId is required');
  if (!supabaseClient) throw new Error('supabase client is required');
  if (!EDGE_FUNCTION_URL) throw new Error('Edge function URL not configured');

  const {
    data: { session },
    error: sessionError,
  } = await supabaseClient.auth.getSession();

  if (sessionError) throw sessionError;
  const token = session?.access_token;
  if (!token) throw new Error('User not authenticated');

  const form = new FormData();
  form.append('file', file);
  form.append('plan_id', planId);
  form.append('filename', file.name);

  return new Promise<UploadPlanFileResult>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', EDGE_FUNCTION_URL, true);
    // Enviar el JWT del usuario para que la función tenga contexto de auth
    xhr.setRequestHeader('Authorization', `Bearer ${token}`);
    // Enviar también el apikey (anon key) como hace supabase-js internamente
    if (env.keydb) {
      xhr.setRequestHeader('apikey', env.keydb);
    }

    xhr.upload.onprogress = function (event) {
      if (event.lengthComputable) {
        const percent = Math.round((event.loaded / event.total) * 100);
        try {
          onProgress(percent);
        } catch {
          // ignore progress handler errors
        }
      }
    };

    xhr.onreadystatechange = function () {
      if (xhr.readyState !== 4) return;

      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const resp = JSON.parse(xhr.responseText) as UploadPlanFileResult;
          resolve(resp);
        } catch {
          reject(new Error('Invalid JSON response from upload function'));
        }
      } else {
        let msg = `Upload failed with status ${xhr.status}`;
        try {
          const json = JSON.parse(xhr.responseText);
          msg = (json && (json.error as string)) || JSON.stringify(json) || msg;
        } catch {
          // keep default msg
        }
        reject(new Error(msg));
      }
    };

    xhr.onerror = function () {
      reject(new Error('Network error during upload'));
    };

    xhr.send(form);
  });
}
