// Representa los diferentes tipos de campos de formulario
export type FieldType =
  | 'text'
  | 'email'
  | 'number'
  | 'textarea'
  | 'select'
  | 'date'
  | 'password'
  | 'file'
  | 'activity-list';

// Representa una opción en un campo de selección
export type SelectOption = { label: string; value: string | number | boolean };

// Representa un campo de formulario genérico para tipos "simples"
// (el resto de tipos más complejos se modelan con tipos específicos)
export type BaseField<TValues extends Record<string, any>> = {
  name: keyof TValues & string;
  label: string;
  // Importante: EXCLUIMOS los tipos que tienen configuración propia
  // para que TypeScript pueda discriminar correctamente la unión Field
  type: Exclude<
    FieldType,
    'select' | 'date' | 'file' | 'activity-list' | 'number'
  >;

  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  readonly?: boolean;

  hint?: string; // Texto de ayuda adicional
  colSpan?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12; // Para diseño de cuadrícula

  rules?: Array<(value: any, values: TValues) => string | null>; // Reglas de validación personalizadas
};

// Campos específicos para cada tipo de campo
export type SelectField<Tvalues extends Record<string, any>> =
  BaseField<Tvalues> & {
    type: 'select';
    options: SelectOption[];
    optionLabel?: string;
    optionValue?: string;
  };

// Campo especИfico para campos numéricos
export type NumberField<TValues extends Record<string, any>> =
  BaseField<TValues> & {
    type: 'number';
    min?: number;
    max?: number;
    step?: number;
  };

// Campo especИfico para lista de actividades
export type ActivityListField<TValues extends Record<string, any>> =
  BaseField<TValues> & {
    type: 'activity-list';
    options: SelectOption[];
    addLabel?: string;
    typePlaceholder?: string;
    frequencyPlaceholder?: string;
    minFrequency?: number;
    maxFrequency?: number;
  };

// Campo específico para campos de fecha
export type DateField<TValues extends Record<string, any>> =
  BaseField<TValues> & {
    type: 'date';
    // PrimeVue Calendar props útiles
    dateFormat?: string; // "dd/mm/yy"
    showIcon?: boolean;
  };

// Campo específico para campos de archivo
export type FileField<TValues extends Record<string, any>> =
  BaseField<TValues> & {
    type: 'file';
    accept?: string; // "application/pdf,image/*"
    multiple?: boolean;
    maxFileSize?: number; // bytes
  };

// Unión de todos los tipos de campos posibles
export type Field<TValues extends Record<string, any>> =
  | BaseField<TValues> // text/email/number/textarea
  | SelectField<TValues>
  | DateField<TValues>
  | NumberField<TValues>
  | ActivityListField<TValues>
  | FileField<TValues>;

// Representa una sección del formulario que contiene múltiples campos
export type FormSection<TValues extends Record<string, any>> = {
  title?: string;
  description?: string;
  fields: Array<Field<TValues>>;
};

// Representa el esquema completo del formulario
export type FormSchema<TValues extends Record<string, any>> = {
  id: string;
  sections: Array<FormSection<TValues>>;
};
