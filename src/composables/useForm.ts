import { computed, reactive, ref } from "vue";
import type { FormSchema, Field } from "@/types/forms";

type Errors<T> = Partial<Record<keyof T & string, string>>;

export function useForm<TValues extends Record<string, any>>(args: {
    schema: FormSchema<TValues>;
    initialValues: TValues;
}) {
    const values = reactive(structuredClone(args.initialValues)) as TValues;
    const errors = reactive<Errors<TValues>>({});
    const touched = reactive<Partial<Record<keyof TValues & string, boolean>>>({});
    const isSubmitting = ref(false);

    function clearErrors() {
        Object.keys(errors).forEach(
            (k) => delete errors[k as keyof Errors<TValues>]
        );
    }

    function markTouched(name: keyof TValues & string) {
        touched[name] = true;
    }

    function resetTouched() {
        Object.keys(touched).forEach(
            (k) => delete touched[k as keyof TValues & string]
        );
    }

    function isEmptyValue(value: unknown) {
        if (value === null || value === undefined) return true;
        if (typeof value === "string") return value.trim() === "";
        if (Array.isArray(value)) return value.length === 0;
        return false;
    }

    function validateField(field: Field<TValues>): string | null {
        const value = values[field.name];
        const rules = field.rules ?? [];

        // required básico
        if (field.required) {
            const empty =
                value === null ||
                value === undefined ||
                (typeof value === "string" && value.trim() === "") ||
                (Array.isArray(value) && value.length === 0);
            if (empty) return "Este campo es obligatorio.";
        }

        for (const rule of rules) {
            const res = rule(value, values);
            if (res) return res;
        }

        return null;
    }

    function getFieldByName(name: keyof TValues & string): Field<TValues> | null {
        for (const section of args.schema.sections) {
            for (const field of section.fields) {
                if (field.name === name) return field;
            }
        }
        return null;
    }

    function validateFieldByName(name: keyof TValues & string, opts?: { force?: boolean }) {
        const field = getFieldByName(name);
        if (!field) return;
        if (!opts?.force && !touched[name]) return;
        const msg = validateField(field);
        if (msg) {
            errors[name] = msg;
        } else {
            delete errors[name];
        }
    }

    function validate(): boolean {
        clearErrors();
        for (const section of args.schema.sections) {
            for (const field of section.fields) {
                touched[field.name] = true;
            }
        }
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
        validateFieldByName,
        markTouched,
        resetTouched,
        handleSubmit,
        clearErrors,
    };
}
