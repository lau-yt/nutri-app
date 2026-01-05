/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_API_GEOREF_URL: string;
  readonly VITE_APP_NAME: string;
  readonly VITE_APP_URL: string;
  readonly VITE_URL_DB: string;
  readonly VITE_KEY_DB: string;
  readonly VITE_EDGE_UPLOAD_PLAN_URL: string;
  readonly VITE_EDGE_CREATE_PATIENT_URL: string;
  readonly VITE_BUCKET_STORAGE: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
