export interface Patient {
  apellido: string;
  nombre: string;
  obraSocial: string;
  email: string;
  genero?: string;
}

export interface NewPatient {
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
}