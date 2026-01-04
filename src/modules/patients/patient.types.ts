export interface ListPatient {
  id?: string;
  apellido: string;
  nombre: string;
  obra_social: string;
  email: string;
  genero?: string;
}

export interface Activity {
  id?: string;
  patient_id?: string;
  activity_nombre: string;
  frecuencia_semanal: number;
}

export interface Plan {
  id: string;
  plan_id: string;
  file_url: string;
  file_name: string;
  uploaded_at: string;
  objetivo: string;
}

export interface Patient {
  id?: string;
  nutritionist_id: string;
  nombre: string;
  apellido: string;
  email: string;
  genero: string;
  dni: string;
  fecha_nacimiento: string;
  obra_social: string;
  ocupacion: string;
  altura: number;
  intolerancias: string;
  preferencias_alimentarias: string;
  notas: string;
  plans?: Plan[];
  activities?: Activity[];
}
