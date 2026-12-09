import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * A portfolio section. "light" sits on the cream page, "dark" is a
 * full-width black band. "side" puts the title in its own column on wide
 * screens; "stacked" puts it above full-width content.
 */
export default function Section({
    id,
    title,
    tone = 'light',
    layout = 'side',
    children,
}: {
    id: string;
    title: string;
    tone?: 'light' | 'dark';
    layout?: 'side' | 'stacked';
    children: ReactNode;
}) {
    const dark = tone === 'dark';

    return (
        <section
            id={id}
            aria-labelledby={`${id}-title`}
            className={cn(
                'scroll-mt-16',
                dark
                    ? 'bg-coal-950 text-paper-50'
                    : 'border-t border-paper-200',
            )}
        >
            <div
                className={cn(
                    'mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24',
                    layout === 'side' &&
                        'grid gap-8 lg:grid-cols-[16rem_1fr] lg:gap-12',
                )}
            >
                <h2
                    id={`${id}-title`}
                    className={cn(
                        'font-display text-3xl font-semibold tracking-tight lg:text-4xl',
                        dark ? 'text-paper-50' : 'text-coal-950',
                        layout === 'side'
                            ? 'lg:sticky lg:top-24 lg:self-start'
                            : 'mb-10 md:mb-14',
                    )}
                >
                    {title}
                </h2>
                <div className="min-w-0">{children}</div>
            </div>
        </section>
    );
}

export function Tag({
    children,
    tone = 'light',
}: {
    children: ReactNode;
    tone?: 'light' | 'dark';
}) {
    return (
        <span
            className={cn(
                'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs',
                tone === 'dark'
                    ? 'border-paper-50/20 text-paper-300'
                    : 'border-coal-950/15 text-coal-700',
            )}
        >
            {children}
        </span>
    );
}
