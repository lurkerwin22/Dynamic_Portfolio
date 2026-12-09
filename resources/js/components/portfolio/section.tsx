import type { ReactNode } from 'react';

/** A portfolio section: title in its own column on wide screens. */
export default function Section({
    id,
    title,
    children,
}: {
    id: string;
    title: string;
    children: ReactNode;
}) {
    return (
        <section
            id={id}
            aria-labelledby={`${id}-title`}
            className="scroll-mt-20 border-t border-ink-800 py-16 md:py-24"
        >
            <div className="grid gap-8 lg:grid-cols-[13rem_1fr] lg:gap-12">
                <h2
                    id={`${id}-title`}
                    className="font-display text-2xl font-medium text-ink-100 lg:sticky lg:top-24 lg:self-start"
                >
                    {title}
                </h2>
                <div className="min-w-0">{children}</div>
            </div>
        </section>
    );
}

/** Render text with blank lines as paragraph breaks. */
export function Paragraphs({
    text,
    className,
}: {
    text: string;
    className?: string;
}) {
    return (
        <div className={className}>
            {text
                .split(/\n\s*\n/)
                .filter((paragraph) => paragraph.trim() !== '')
                .map((paragraph, index) => (
                    <p key={index} className="whitespace-pre-line">
                        {paragraph.trim()}
                    </p>
                ))}
        </div>
    );
}

export function Tag({ children }: { children: ReactNode }) {
    return (
        <span className="inline-flex items-center rounded-full border border-ink-800 px-2.5 py-0.5 text-xs text-ink-300">
            {children}
        </span>
    );
}
