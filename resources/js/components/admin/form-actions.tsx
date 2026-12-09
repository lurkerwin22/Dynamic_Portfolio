import { Link } from '@inertiajs/react';
import type { InertiaLinkProps } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';

export default function FormActions({
    processing,
    cancelHref,
    submitLabel = 'Save',
}: {
    processing: boolean;
    cancelHref?: NonNullable<InertiaLinkProps['href']>;
    submitLabel?: string;
}) {
    return (
        <div className="flex items-center gap-3 border-t pt-6">
            <Button type="submit" disabled={processing}>
                {processing && <Spinner />}
                {submitLabel}
            </Button>
            {cancelHref && (
                <Button variant="ghost" asChild>
                    <Link href={cancelHref}>Cancel</Link>
                </Button>
            )}
        </div>
    );
}
