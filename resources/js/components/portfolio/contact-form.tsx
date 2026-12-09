import { useForm } from '@inertiajs/react';
import type { FormEvent, ReactNode } from 'react';
import contact from '@/routes/contact';

const fieldClass =
    'w-full rounded-lg border border-paper-200 bg-white/60 px-3.5 py-2.5 text-coal-950 placeholder:text-coal-500 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/25 focus:outline-none';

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
            <label htmlFor={id} className="text-sm text-coal-700">
                {label}
            </label>
            {children}
            {error && <p className="text-sm text-red-700">{error}</p>}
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
                    className="rounded-lg bg-coal-950 px-5 py-2.5 font-medium text-paper-50 transition-colors hover:bg-coal-800 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper-50 focus-visible:outline-none disabled:opacity-60"
                >
                    {form.processing ? 'Sending…' : 'Send message'}
                </button>
                {form.recentlySuccessful && (
                    <p role="status" className="text-sm text-gold-700">
                        Message sent. I'll get back to you soon.
                    </p>
                )}
            </div>
        </form>
    );
}
