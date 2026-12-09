import { Link } from '@inertiajs/react';
import { Pencil } from 'lucide-react';
import type { ReactNode } from 'react';
import ConfirmDelete from '@/components/admin/confirm-delete';
import { Button } from '@/components/ui/button';

/** A row in a dashboard list with edit and delete actions. */
export default function ListRow({
    title,
    meta,
    media,
    editHref,
    deleteUrl,
    deleteTitle,
    extra,
}: {
    title: ReactNode;
    meta?: ReactNode;
    media?: ReactNode;
    editHref: string;
    deleteUrl: string;
    deleteTitle: string;
    extra?: ReactNode;
}) {
    return (
        <li className="flex items-center gap-4 px-4 py-3">
            {media}
            <div className="min-w-0 flex-1">
                <div className="truncate font-medium">{title}</div>
                {meta && (
                    <div className="truncate text-sm text-muted-foreground">
                        {meta}
                    </div>
                )}
            </div>
            {extra}
            <div className="flex shrink-0 items-center">
                <Button variant="ghost" size="icon" asChild>
                    <Link href={editHref} aria-label="Edit">
                        <Pencil />
                    </Link>
                </Button>
                <ConfirmDelete url={deleteUrl} title={deleteTitle} />
            </div>
        </li>
    );
}

export function ListCard({ children }: { children: ReactNode }) {
    return (
        <ul className="divide-y overflow-hidden rounded-xl border bg-card">
            {children}
        </ul>
    );
}
