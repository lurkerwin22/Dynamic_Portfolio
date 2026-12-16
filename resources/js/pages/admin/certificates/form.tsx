import { Head, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import AdminPage from '@/components/admin/admin-page';
import FormActions from '@/components/admin/form-actions';
import FormField from '@/components/admin/form-field';
import ImageField from '@/components/admin/image-field';
import PageHeader from '@/components/admin/page-header';
import { Input } from '@/components/ui/input';
import type { Certificate } from '@/types';

export default function CertificateForm({ certificate }: { certificate: Certificate | null }) {
    const form = useForm({
        title: certificate?.title ?? '', issuer: certificate?.issuer ?? '',
        issued_at: certificate?.issued_at ?? '', credential_url: certificate?.credential_url ?? '',
        sort_order: String(certificate?.sort_order ?? 0), image: null as File | null, remove_image: false,
    });
    const submit = (event: FormEvent) => {
        event.preventDefault();
        const url = certificate
            ? `/admin/certificates/${certificate.id}?_method=PUT`
            : '/admin/certificates';
        form.post(url, { forceFormData: true });
    };
    const title = certificate ? 'Edit certificate' : 'Add certificate';
    return <>
        <Head title={title} />
        <AdminPage narrow>
            <PageHeader title={title} />
            <form onSubmit={submit} className="space-y-6">
                <FormField label="Certificate title" htmlFor="title" error={form.errors.title}><Input id="title" value={form.data.title} onChange={(e) => form.setData('title', e.target.value)} required /></FormField>
                <FormField label="Issuing organization" htmlFor="issuer" error={form.errors.issuer}><Input id="issuer" value={form.data.issuer} onChange={(e) => form.setData('issuer', e.target.value)} required /></FormField>
                <div className="grid gap-6 sm:grid-cols-2">
                    <FormField label="Issue date" htmlFor="issued_at" error={form.errors.issued_at} optional><Input id="issued_at" type="date" value={form.data.issued_at} onChange={(e) => form.setData('issued_at', e.target.value)} /></FormField>
                    <FormField label="Credential URL" htmlFor="credential_url" error={form.errors.credential_url} optional><Input id="credential_url" type="url" placeholder="https://" value={form.data.credential_url} onChange={(e) => form.setData('credential_url', e.target.value)} /></FormField>
                </div>
                <ImageField id="image" label="Certificate image" currentUrl={certificate?.image_url ?? null} file={form.data.image} remove={form.data.remove_image} onFileChange={(file) => form.setData('image', file)} onRemoveChange={(remove) => form.setData('remove_image', remove)} error={form.errors.image} />
                <FormField label="Display order" htmlFor="sort_order" error={form.errors.sort_order} hint="Lower numbers appear first."><Input id="sort_order" type="number" min={0} className="w-32" value={form.data.sort_order} onChange={(e) => form.setData('sort_order', e.target.value)} /></FormField>
                <FormActions processing={form.processing} cancelHref="/admin/certificates" />
            </form>
        </AdminPage>
    </>;
}
CertificateForm.layout = { breadcrumbs: [{ title: 'Certificates', href: '/admin/certificates' }] };
