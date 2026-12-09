import { Input } from '@/components/ui/input';
import FormField from '@/components/admin/form-field';

/** Comma-separated list input (technologies, interests…). */
export default function ListInput({
    id,
    label,
    value,
    onChange,
    errors,
    hint,
}: {
    id: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
    errors: Record<string, string | undefined>;
    hint: string;
}) {
    const error =
        errors[id] ??
        Object.entries(errors).find(([key]) => key.startsWith(`${id}.`))?.[1];

    return (
        <FormField
            label={label}
            htmlFor={id}
            error={error}
            hint={hint}
            optional
        >
            <Input
                id={id}
                value={value}
                onChange={(event) => onChange(event.target.value)}
            />
        </FormField>
    );
}
