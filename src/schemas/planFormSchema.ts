import type { FormSchema } from "@/types/forms";

export type PlanFormValues = {
  goals: string;
  files: File[];
};

export const planFormInitialValues: PlanFormValues = {
  goals: "",
  files: [],
};

export const planFormSchema: FormSchema<PlanFormValues> = {
  id: "plan",
  sections: [
    {
      title: "Nuevo plan",
      fields: [
        {
          name: "goals",
          label: "Objetivo/s",
          type: "textarea",
          placeholder: "Ej: - Mejorar plan de alimentación, etc.",
          required: true,
          colSpan: 12,
        },
        {
          name: "files",
          label: "Subir archivo/s",
          type: "file",
          multiple: false,
          accept: "application/pdf,image/*",
          colSpan: 12,
        },
      ],
    },
  ],
};
