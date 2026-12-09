import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Consistent padding and width for every dashboard page. */
export default function AdminPage({
    children,
    narrow = false,
}: {
    children: ReactNode;
    narrow?: boolean;
}) {
    return (
        <div
            className={cn(
                'w-full flex-1 p-4 md:p-6',
                narrow ? 'max-w-3xl' : 'max-w-6xl',
            )}
        >
            {children}
        </div>
    );
}
