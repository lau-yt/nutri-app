// src/schemas/patientFormSchema.ts
import type { FormSchema } from "@/types/forms";

export type GenderOption =
  | "Femenino"
  | "Masculino"
  | "No binario"
  | "Transgénero"
  | "Prefiere no decir";

export type PatientFormValues = {
  name: string;
  surname: string;
  gender: GenderOption | "";
  email: string;

  dni: string; // opcional (lo tratamos como string para no perder ceros)
  birthdate: Date | null;

  insurance: string;
  occupation: string;

  weightKg: number | null;
  heightM: number | null;

  foodPreferences: string;
  intolerances: string;

  // Actividad física (opcional)
  activities: Array<{ activityType: string; activityFrequencyWeekly: number | null }>;

  notes: string;
};

export const patientFormInitialValues: PatientFormValues = {
  name: "",
  surname: "",
  gender: "",
  email: "",

  dni: "",
  birthdate: null,

  insurance: "",
  occupation: "",

  weightKg: null,
  heightM: null,

  foodPreferences: "",
  intolerances: "",

  activities: [
    {
      activityType: "",
      activityFrequencyWeekly: null,
    },
  ],

  notes: "",
};

const emailRegex =
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
const noSpecialCharsRegex = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s.'-]+$/;

function isEmpty(v: unknown) {
  return v === null || v === undefined || String(v).trim() === "";
}

function noSpecialChars(msg: string) {
  return (v: unknown) => {
    if (isEmpty(v)) return null;
    return noSpecialCharsRegex.test(String(v)) ? null : msg;
  };
}

function isNumeric(v: unknown) {
  if (isEmpty(v)) return true; // si está vacío, no falla acá (usá required si querés exigir)
  const n = Number(String(v).replace(",", "."));
  return Number.isFinite(n);
}

function minNumber(min: number, msg: string) {
  return (v: unknown) => {
    if (isEmpty(v)) return null;
    const n = Number(String(v).replace(",", "."));
    if (!Number.isFinite(n)) return "Debe ser un número válido.";
    if (n < min) return msg;
    return null;
  };
}

function intBetween(min: number, max: number) {
  return (v: unknown) => {
    if (isEmpty(v)) return null;
    const n = Number(String(v));
    if (!Number.isInteger(n)) return "Debe ser un número entero.";
    if (n < min || n > max) return `Debe estar entre ${min} y ${max}.`;
    return null;
  };
}

export const patientFormSchema: FormSchema<PatientFormValues> = {
  id: "patient-form",
  sections: [
    {
      title: "Datos generales",
      fields: [
        {
          name: "name",
          label: "Nombre",
          type: "text",
          placeholder: "Ej: Belén",
          required: true,
          colSpan: 6,
          rules: [noSpecialChars("No se permiten caracteres especiales.")],
        },
        {
          name: "surname",
          label: "Apellido",
          type: "text",
          placeholder: "Ej: Perez",
          required: true,
          colSpan: 6,
          rules: [noSpecialChars("No se permiten caracteres especiales.")],
        },
        {
          name: "gender",
          label: "Género",
          type: "select",
          placeholder: "Elegí una opción",
          required: true,
          colSpan: 6,
          options: [
            { label: "Femenino", value: "Femenino" },
            { label: "Masculino", value: "Masculino" },
            { label: "No binario", value: "No binario" },
            { label: "Transgénero", value: "Transgénero" },
            { label: "Prefiere no decir", value: "Prefiere no decir" },
          ],
        },
        {
          name: "email",
          label: "Email",
          type: "email",
          placeholder: "Ej: perezbelen@gmail.com",
          required: true,
          colSpan: 6,
          rules: [
            (v) => {
              if (isEmpty(v)) return null;
              return emailRegex.test(String(v))
                ? null
                : "Ingresá un email válido.";
            },
          ],
        },
        {
          name: "dni",
          label: "DNI (opcional)",
          type: "text",
          placeholder: "Ej: 51561326",
          required: false,
          colSpan: 6,
          rules: [
            (v) => {
              if (isEmpty(v)) return null;
              const s = String(v).trim();
              if (!/^\d{6,10}$/.test(s))
                return "Ingresá un DNI válido (solo números).";
              return null;
            },
          ],
        },
        {
          name: "birthdate",
          label: "Fecha de nacimiento",
          type: "date",
          placeholder: "Ej: 03/04/1999",
          required: true,
          colSpan: 6,
        },
        {
          name: "insurance",
          label: "Obra social",
          type: "text",
          placeholder: "Ej: ioma",
          required: true,
          colSpan: 6,
          rules: [noSpecialChars("No se permiten caracteres especiales.")],
        },
        {
          name: "occupation",
          label: "A qué se dedica",
          type: "text",
          placeholder: "Ej: Recepcionista",
          required: true,
          colSpan: 6,
          rules: [noSpecialChars("No se permiten caracteres especiales.")],
        },
        {
          name: "weightKg",
          label: "Peso (kg)",
          type: "number",
          placeholder: "Ej: 56.2",
          required: true,
          colSpan: 6,
          min: 0,
          rules: [
            (v) => (isNumeric(v) ? null : "Debe ser un número válido."),
            minNumber(1, "El peso debe ser mayor a 0."),
          ],
        },
        {
          name: "foodPreferences",
          label: "Preferencias alimentarias",
          type: "text",
          placeholder: "Ej: vegetariano",
          required: false,
          colSpan: 6,
        },
        {
          name: "intolerances",
          label: "Intolerancias",
          type: "text",
          placeholder: "Ej: lácteos",
          required: false,
          colSpan: 6,
        },
        {
          name: "heightM",
          label: "Altura (m)",
          type: "number",
          placeholder: "Ej: 1.78",
          required: true,
          colSpan: 6,
          min: 0,
          rules: [
            (v) => (isNumeric(v) ? null : "Debe ser un número válido."),
            minNumber(0.5, "La altura debe ser mayor a 0."),
          ],
        },
      ],
    },
    {
      title: "Nivel de actividad física (opcional)",
      fields: [
        {
          name: "activities",
          label: "",
          type: "activity-list",
          required: false,
          colSpan: 12,
          addLabel: "Agregar más actividades",
          typePlaceholder: "Elegí una opción",
          frequencyPlaceholder: "Frecuencia semanal",
          minFrequency: 0,
          maxFrequency: 14,
          options: [
            { label: "Running", value: "Running" },
            { label: "Natación", value: "Natación" },
            { label: "Gimnasio", value: "Gimnasio" },
            { label: "Caminata", value: "Caminata" },
            { label: "Ciclismo", value: "Ciclismo" },
            { label: "Otro", value: "Otro" },
          ],
        },
      ],
    },
    {
      title: "Notas adicionales (opcional)",
      fields: [
        {
          name: "notes",
          label: "Notas adicionales",
          type: "textarea",
          placeholder: "Ej: Es un curso sobre...",
          required: false,
          colSpan: 12,
        },
      ],
    },
  ],
};
