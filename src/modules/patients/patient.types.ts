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

// Payload para la relación paciente-actividad en el endpoint
export interface PatientActivityPayload {
  activityType: string;
  activityFrequencyWeekly: number;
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

// Payload que espera el endpoint /functions/v1/create-patient
export interface PatientPayload {
  // REQUIRED
  nutritionist_id: string; // FK -> profiles.id (UUID)
  name: string; // se mapea a patients.nombre
  surname: string; // se mapea a patients.apellido

  // Opcionales (la función los maneja con ?? null)
  gender?: 'M' | 'F' | 'O' | string | null;
  email?: string | null;
  dni?: string | null;
  birthdate?: string | null; // "YYYY-MM-DD" o ISO date
  insurance?: string | null;
  occupation?: string | null;
  heightM?: number | null;
  foodPreferences?: string | null;
  intolerancias?: string | null;
  notes?: string | null;

  // Relaciones opcionales
  activities?: PatientActivityPayload[] | null;
}

export interface TipoActividad {
  id: string;
  nombre: string;
}
