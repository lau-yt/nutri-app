import type { FormSchema } from '@/types/forms';

export type LoginFormValues = {
  email: string;
  password: string;
};

export const loginFormInitialValues: LoginFormValues = {
  email: '',
  password: '',
};

export const loginFormSchema: FormSchema<LoginFormValues> = {
  id: 'login',
  sections: [
    {
      title: '',
      fields: [
        {
          name: 'email',
          label: 'Correo Electrónico',
          type: 'email',
          placeholder: 'Ingrese su correo electrónico',
          required: true,
          colSpan: 12,
        },
        {
          name: 'password',
          label: 'Contraseña',
          type: 'password',
          placeholder: 'Ingrese su contraseña',
          required: true,
          colSpan: 12,
        },
      ],
    },
  ],
};
