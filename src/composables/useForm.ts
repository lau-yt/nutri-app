import { computed, reactive, ref } from "vue";
import type { FormSchema, Field } from "@/types/forms";

type Errors<T> = Partial<Record<keyof T & string, string>>;

export function useForm<TValues extends Record<string, any>>(args: {
    schema: FormSchema<TValues>;
    initialValues: TValues;
}) {
    const values = reactive(structuredClone(args.initialValues)) as TValues;
    const errors = reactive<Errors<TValues>>({});
    const isSubmitting = ref(false);

    function clearErrors() {
        Object.keys(errors).forEach(
            (k) => delete errors[k as keyof Errors<TValues>]
        );
    }

    function validateField(field: Field<TValues>): string | null {
        const value = values[field.name];
        const rules = field.rules ?? [];

        // required básico
        if (field.required) {
            const empty =
                value === null ||
                value === undefined ||
                value === "" ||
                (Array.isArray(value) && value.length === 0);
            if (empty) return "Este campo es obligatorio.";
        }

        for (const rule of rules) {
            const res = rule(value, values);
            if (res) return res;
        }

        return null;
    }

    function validate(): boolean {
        clearErrors();
        let ok = true;

        for (const section of args.schema.sections) {
            for (const field of section.fields) {
                const msg = validateField(field);
                if (msg) {
                    errors[field.name] = msg;
                    ok = false;
                }
            }
        }
        return ok;
    }

    const hasErrors = computed(() => Object.keys(errors).length > 0);

    function snapshotValues(vals: TValues): TValues {
        const out = { ...(vals as any) };

        // Copiá arrays para evitar mutaciones raras
        for (const k of Object.keys(out)) {
            if (Array.isArray(out[k])) out[k] = [...out[k]];
        }

        return out as TValues;
    }



    async function handleSubmit(
        submitFn: (vals: TValues) => Promise<void> | void
    ) {
        if (!validate()) return;

        isSubmitting.value = true;

        try {
            await submitFn(snapshotValues(values));

        } finally {
            isSubmitting.value = false;
        }
    }

    return {
        values,
        errors,
        hasErrors,
        isSubmitting,
        validate,
        handleSubmit,
        clearErrors,
    };
}
