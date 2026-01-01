// Representa los diferentes tipos de campos de formulario
export type FieldType =
  | "text"
  | "email"
  | "number"
  | "textarea"
  | "select"
  | "date"
  | "file"
  | "activity-list";

// Representa una opciИn en un campo de selecciИn
export type SelectOption = { label: string; value: string | number | boolean };

// Representa un campo de formulario genゼrico
export type BaseField<TValues extends Record <string,any>> = {
    name: keyof TValues & string;
    label: string;
    type: FieldType;

    placeholder?: string;
    required?: boolean;
    disabled?: boolean;
    readonly?: boolean;

    hint?: string;                                               // Texto de ayuda adicional
    colSpan?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;  // Para diseヵo de cuadrヴcula

    rules?: Array<(value:any, values:TValues) => string | null>; // Reglas de validaciИn personalizadas
};

// Campos especヴficos para cada tipo de campo
export type SelectField<Tvalues extends Record<string, any>> = BaseField<Tvalues> & {
    type: "select";
    options: SelectOption[];
    optionLabel?: string;
    optionValue?: string; 
};

// Campo especИfico para campos numéricos
export type NumberField<TValues extends Record<string, any>> = BaseField<TValues> & {
    type: "number";
    min?: number;
    max?: number;
    step?: number;
};

// Campo especВfico para campos de fecha
export type DateField<TValues extends Record<string, any>> = BaseField<TValues> & {
    type: "date";
    // PrimeVue Calendar props カtiles
    dateFormat?: string;     // "dd/mm/yy"
    showIcon?: boolean;
};

// Campo especВfico para campos de archivo
export type FileField<TValues extends Record<string, any>> = BaseField<TValues> & {
    type: "file";
    accept?: string;         // "application/pdf,image/*"
    multiple?: boolean;
    maxFileSize?: number;    // bytes
  };

// Campo especИfico para lista de actividades
export type ActivityListField<TValues extends Record<string, any>> = BaseField<TValues> & {
    type: "activity-list";
    options: SelectOption[];
    addLabel?: string;
    typePlaceholder?: string;
    frequencyPlaceholder?: string;
    minFrequency?: number;
    maxFrequency?: number;
};

// UniИn de todos los tipos de campos posibles
export type Field<TValues extends Record<string, any>> =
  | BaseField<TValues>       // text/email/textarea
  | SelectField<TValues>
  | NumberField<TValues>
  | DateField<TValues>
  | FileField<TValues>
  | ActivityListField<TValues>;

// Representa una secciИn del formulario que contiene mカltiples campos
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
