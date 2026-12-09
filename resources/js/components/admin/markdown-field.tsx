import { useEffect, useState } from 'react';
import FormField from '@/components/admin/form-field';
import Markdown from '@/components/markdown';
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import admin from '@/routes/admin';

function xsrfToken(): string {
    const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/);

    return match ? decodeURIComponent(match[1]) : '';
}

/**
 * A textarea with Write / Preview tabs. The preview is rendered by the
 * server so it looks exactly like the public portfolio.
 */
export default function MarkdownField({
    id,
    label,
    value,
    onChange,
    error,
    hint,
    rows = 6,
    optional = false,
    required = false,
}: {
    id: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
    error?: string;
    hint?: string;
    rows?: number;
    optional?: boolean;
    required?: boolean;
}) {
    const [mode, setMode] = useState<'write' | 'preview'>('write');
    const [html, setHtml] = useState('');
    const [loading, setLoading] = useState(false);
    const [previewError, setPreviewError] = useState<string | null>(null);

    useEffect(() => {
        if (mode !== 'preview') {
            return;
        }

        const controller = new AbortController();
        setLoading(true);
        setPreviewError(null);

        fetch(admin.markdown.preview.url(), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
                'X-Requested-With': 'XMLHttpRequest',
                'X-XSRF-TOKEN': xsrfToken(),
            },
            credentials: 'same-origin',
            body: JSON.stringify({ text: value }),
            signal: controller.signal,
        })
            .then(async (response) => {
                if (!response.ok) {
                    throw new Error(String(response.status));
                }

                const data = (await response.json()) as { html: string };
                setHtml(data.html);
            })
            .catch((err: unknown) => {
                if ((err as Error).name !== 'AbortError') {
                    setPreviewError(
                        'Preview could not be loaded. Your text is not affected.',
                    );
                }
            })
            .finally(() => setLoading(false));

        return () => controller.abort();
    }, [mode, value]);

    const tabClass = (active: boolean) =>
        cn(
            'rounded-md px-3 py-1 text-sm transition-colors',
            active
                ? 'bg-background font-medium text-foreground shadow-xs'
                : 'text-muted-foreground hover:text-foreground',
        );

    return (
        <FormField
            label={label}
            htmlFor={id}
            error={error}
            hint={
                hint
                    ? `${hint} Markdown supported: **bold**, *italic*, lists, [links](https://…).`
                    : 'Markdown supported: **bold**, *italic*, lists, [links](https://…).'
            }
            optional={optional}
        >
            <div className="overflow-hidden rounded-md border">
                <div
                    role="tablist"
                    aria-label={`${label} editor`}
                    className="flex gap-1 border-b bg-muted/60 p-1"
                >
                    <button
                        type="button"
                        role="tab"
                        aria-selected={mode === 'write'}
                        className={tabClass(mode === 'write')}
                        onClick={() => setMode('write')}
                    >
                        Write
                    </button>
                    <button
                        type="button"
                        role="tab"
                        aria-selected={mode === 'preview'}
                        className={tabClass(mode === 'preview')}
                        onClick={() => setMode('preview')}
                    >
                        Preview
                    </button>
                </div>

                {mode === 'write' ? (
                    <Textarea
                        id={id}
                        rows={rows}
                        value={value}
                        onChange={(event) => onChange(event.target.value)}
                        required={required}
                        className="rounded-none border-0 shadow-none focus-visible:ring-0"
                    />
                ) : (
                    <div
                        className="min-h-24 px-3 py-2 text-sm"
                        style={{ minHeight: `${rows * 1.5}rem` }}
                    >
                        {loading ? (
                            <Spinner />
                        ) : previewError ? (
                            <p className="text-destructive">{previewError}</p>
                        ) : html ? (
                            <Markdown html={html} />
                        ) : (
                            <p className="text-muted-foreground">
                                Nothing to preview yet.
                            </p>
                        )}
                    </div>
                )}
            </div>
        </FormField>
    );
}
