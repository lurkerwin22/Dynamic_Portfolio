import { Head, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import AdminPage from '@/components/admin/admin-page';
import ChoiceSelect from '@/components/admin/choice-select';
import FormActions from '@/components/admin/form-actions';
import FormField from '@/components/admin/form-field';
import PageHeader from '@/components/admin/page-header';
import { Input } from '@/components/ui/input';
import { platformLabels } from '@/lib/portfolio';
import admin from '@/routes/admin';
import type { SocialLink } from '@/types';

export default function SocialLinkForm({
    link,
    platforms,
}: {
    link: SocialLink | null;
    platforms: string[];
}) {
    const form = useForm({
        platform: link?.platform ?? 'github',
        url: link?.url ?? '',
        sort_order: String(link?.sort_order ?? 0),
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();

        if (link) {
            form.submit(admin.socialLinks.update(link.id));
        } else {
            form.submit(admin.socialLinks.store());
        }
    };

    const isEmail = form.data.platform === 'email';

    return (
        <>
            <Head title={link ? 'Edit social link' : 'Add social link'} />
            <AdminPage narrow>
                <PageHeader
                    title={link ? 'Edit social link' : 'Add social link'}
                />

                <form onSubmit={submit} className="space-y-6">
                    <FormField
                        label="Platform"
                        htmlFor="platform"
                        error={form.errors.platform}
                    >
                        <ChoiceSelect
                            id="platform"
                            value={form.data.platform}
                            onChange={(value) =>
                                form.setData('platform', value)
                            }
                            choices={platforms.map((platform) => ({
                                value: platform,
                                label: platformLabels[platform] ?? platform,
                            }))}
                        />
                    </FormField>

                    <FormField
                        label={isEmail ? 'Email address' : 'URL'}
                        htmlFor="url"
                        error={form.errors.url}
                    >
                        <Input
                            id="url"
                            type={isEmail ? 'email' : 'url'}
                            placeholder={
                                isEmail ? 'you@example.com' : 'https://'
                            }
                            value={form.data.url}
                            onChange={(e) =>
                                form.setData('url', e.target.value)
                            }
                            required
                        />
                    </FormField>

                    <FormField
                        label="Display order"
                        htmlFor="sort_order"
                        error={form.errors.sort_order}
                        hint="Lower numbers are shown first."
                    >
                        <Input
                            id="sort_order"
                            type="number"
                            min={0}
                            className="w-32"
                            value={form.data.sort_order}
                            onChange={(e) =>
                                form.setData('sort_order', e.target.value)
                            }
                        />
                    </FormField>

                    <FormActions
                        processing={form.processing}
                        cancelHref={admin.socialLinks.index()}
                    />
                </form>
            </AdminPage>
        </>
    );
}

SocialLinkForm.layout = {
    breadcrumbs: [{ title: 'Social links', href: admin.socialLinks.index() }],
};
