import type { FormSchema } from '@/types/forms';
import apiGeoref from '@/api/axiosClientGeoref';
import { value } from '@primeuix/themes/aura/knob';

export type RegisterFormValues = {
  name: string;
  surname: string;
  email: string;
  password: string;
  confirmPassword: string;
  nroMatricula: string;
  province: string;
};

export const registerFormInitialValues: RegisterFormValues = {
  name: '',
  surname: '',
  email: '',
  password: '',
  confirmPassword: '',
  nroMatricula: '',
  province: '',
};

const provincesList = await apiGeoref.get('/provincias').then((response) => {
  return response.data.provincias.map((prov: any) => ({
    label: prov.nombre,
    value: prov.nombre,
  }));
});

export const registerFormSchema: FormSchema<RegisterFormValues> = {
  id: 'register',
  sections: [
    {
      title: '',
      fields: [
        {
          name: 'name',
          label: 'Nombre',
          type: 'text',
          placeholder: 'Ingrese su nombre',
          required: true,
          colSpan: 6,
        },
        {
          name: 'surname',
          label: 'Apellido',
          type: 'text',
          placeholder: 'Ingrese su apellido',
          required: true,
          colSpan: 6,
        },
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
          rules: [
            (value: string) => {
              if (value.length < 6) {
                return 'La contraseña debe tener al menos 6 caracteres.';
              } else {
                return null;
              }
            },
            (value: string, values: RegisterFormValues) => {
              if (values.confirmPassword && value !== values.confirmPassword) {
                return 'Las contraseñas no coinciden.';
              } else {
                return null;
              }
            },
          ],
          colSpan: 6,
        },
        {
          name: 'confirmPassword',
          label: 'Confirmar Contraseña',
          type: 'password',
          placeholder: 'Confirme su contraseña',
          required: true,
          rules: [
            (value: string, values: RegisterFormValues) => {
              if (value !== values.password) {
                return 'Las contraseñas no coinciden.';
              } else {
                return null;
              }
            },
          ],
          colSpan: 6,
        },
        {
          name: 'nroMatricula',
          label: 'Nro. de Matrícula',
          type: 'text',
          placeholder: 'Ingrese su número de matrícula',
          required: true,
          colSpan: 6,
        },
        {
          name: 'province',
          label: 'Provincia',
          type: 'select',
          options: provincesList,
          placeholder: 'Ingrese su provincia',
          required: true,
          colSpan: 6,
        },
      ],
    },
  ],
};
