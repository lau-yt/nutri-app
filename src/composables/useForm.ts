import {computed, reactive, ref } from 'vue';
import type { FormSchema, Field } from '@/types/forms';

type Errors<T> = Partial<Record<keyof T & string, string>>;

export function useForm <TValues extends Record<string,any>>(args:{
    schema: FormSchema<TValues>,
    initialValues: TValues;
}){
    const values = reactive(structuredClone(args.initialValues)) as TValues;
    const errors = reactive<Errors<TValues>>({});
    const isSubmitting = ref(false);

    function clearErrors() {
        Object.keys(errors).forEach((k) => delete errors[k as keyof Errors<TValues>]);
    }

    
    function validateField(field: Field<TValues>): string | null {
        const value = values[field.name];
        const rules = field.rules ?? [];

        // required básico
        if (field.required) {
            const empty = value === null || value === undefined || value === "" || (Array.isArray(value) && value.length === 0);
            if (empty) return "Este campo es obligatorio.";
        }

        for (const rule of rules) {
            const res = rule(value, values);
            if (res) return res;
        }

        return null;
    }

}