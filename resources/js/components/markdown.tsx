import { cn } from '@/lib/utils';

/**
 * Displays Markdown that the server already rendered and sanitized
 * (raw HTML stripped, unsafe links removed) with App\Support\Markdown.
 */
export default function Markdown({
    html,
    className,
}: {
    html: string | null | undefined;
    className?: string;
}) {
    if (!html) {
        return null;
    }

    return (
        <div
            className={cn('markdown', className)}
            dangerouslySetInnerHTML={{ __html: html }}
        />
    );
}
