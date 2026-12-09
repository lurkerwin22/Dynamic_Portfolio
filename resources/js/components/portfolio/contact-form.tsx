import { useForm } from '@inertiajs/react';
import type { FormEvent, ReactNode } from 'react';
import contact from '@/routes/contact';

const fieldClass =
    'w-full rounded-lg border border-night-800 bg-night-900 px-3.5 py-2.5 text-cream-100 placeholder:text-night-600 focus:border-cream-300 focus:ring-2 focus:ring-cream-200/30 focus:outline-none';

function Field({
    id,
    label,
    error,
    children,
}: {
    id: string;
    label: string;
    error?: string;
    children: ReactNode;
}) {
    return (
        <div className="grid gap-1.5">
            <label htmlFor={id} className="text-sm text-cream-400">
                {label}
            </label>
            {children}
            {error && <p className="text-sm text-red-300">{error}</p>}
        </div>
    );
}

export default function ContactForm() {
    const form = useForm({
        name: '',
        email: '',
        subject: '',
        message: '',
        website: '',
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.post(contact.store.url(), {
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    };

    return (
        <form onSubmit={submit} className="grid gap-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
                <Field id="contact-name" label="Name" error={form.errors.name}>
                    <input
                        id="contact-name"
                        className={fieldClass}
                        value={form.data.name}
                        onChange={(e) => form.setData('name', e.target.value)}
                        autoComplete="name"
                        required
                    />
                </Field>
                <Field
                    id="contact-email"
                    label="Email"
                    error={form.errors.email}
                >
                    <input
                        id="contact-email"
                        type="email"
                        className={fieldClass}
                        value={form.data.email}
                        onChange={(e) => form.setData('email', e.target.value)}
                        autoComplete="email"
                        required
                    />
                </Field>
            </div>
            <Field
                id="contact-subject"
                label="Subject (optional)"
                error={form.errors.subject}
            >
                <input
                    id="contact-subject"
                    className={fieldClass}
                    value={form.data.subject}
                    onChange={(e) => form.setData('subject', e.target.value)}
                />
            </Field>
            <Field
                id="contact-message"
                label="Message"
                error={form.errors.message}
            >
                <textarea
                    id="contact-message"
                    rows={5}
                    className={fieldClass}
                    value={form.data.message}
                    onChange={(e) => form.setData('message', e.target.value)}
                    required
                />
            </Field>

            {/* Honeypot: hidden from people and screen readers. */}
            <div aria-hidden="true" className="absolute -left-[9999px]">
                <label htmlFor="contact-website">Website</label>
                <input
                    id="contact-website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.data.website}
                    onChange={(e) => form.setData('website', e.target.value)}
                />
            </div>

            <div className="flex flex-wrap items-center gap-4">
                <button
                    type="submit"
                    disabled={form.processing}
                    className="rounded-lg bg-cream-200 px-5 py-2.5 font-medium text-night-950 transition-colors hover:bg-cream-300 focus-visible:ring-2 focus-visible:ring-cream-200 focus-visible:ring-offset-2 focus-visible:ring-offset-night-950 focus-visible:outline-none disabled:opacity-60"
                >
                    {form.processing ? 'Sending…' : 'Send message'}
                </button>
                {form.recentlySuccessful && (
                    <p role="status" className="text-sm text-cream-400">
                        Message sent. I'll get back to you soon.
                    </p>
                )}
            </div>
        </form>
    );
}
