import { Head, useForm } from '@inertiajs/react';
import { ExternalLink } from 'lucide-react';
import type { FormEvent } from 'react';
import AdminPage from '@/components/admin/admin-page';
import FormActions from '@/components/admin/form-actions';
import FormField from '@/components/admin/form-field';
import PageHeader from '@/components/admin/page-header';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import admin from '@/routes/admin';
import type { GithubRepository } from '@/types';

export default function GithubEdit({
    repository,
}: {
    repository: GithubRepository;
}) {
    const form = useForm({
        is_visible: repository.is_visible ?? false,
        custom_title: repository.custom_title ?? '',
        custom_description: repository.custom_description ?? '',
        notes: repository.notes ?? '',
        sort_order: String(repository.sort_order ?? 0),
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(admin.github.update(repository.id));
    };

    return (
        <>
            <Head title={`Edit ${repository.name}`} />
            <AdminPage narrow>
                <PageHeader
                    title={repository.name}
                    description="These details only change how the repository looks on your portfolio. Nothing is changed on GitHub, and syncing never overwrites them."
                />

                <div className="mb-6 space-y-2 rounded-xl border bg-muted/40 p-4 text-sm">
                    <p className="font-medium">From GitHub</p>
                    <p className="text-muted-foreground">
                        {repository.description || 'No description on GitHub.'}
                    </p>
                    <a
                        href={repository.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
                    >
                        {repository.full_name}
                        <ExternalLink className="size-3" />
                    </a>
                </div>

                <form onSubmit={submit} className="space-y-6">
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="is_visible"
                            checked={form.data.is_visible}
                            onCheckedChange={(checked) =>
                                form.setData('is_visible', checked === true)
                            }
                        />
                        <Label htmlFor="is_visible" className="font-normal">
                            Show this repository on my portfolio
                        </Label>
                    </div>

                    <FormField
                        label="Display title"
                        htmlFor="custom_title"
                        error={form.errors.custom_title}
                        hint={`Leave empty to use “${repository.name}”.`}
                        optional
                    >
                        <Input
                            id="custom_title"
                            value={form.data.custom_title}
                            onChange={(e) =>
                                form.setData('custom_title', e.target.value)
                            }
                        />
                    </FormField>

                    <FormField
                        label="Portfolio description"
                        htmlFor="custom_description"
                        error={form.errors.custom_description}
                        hint="Replaces the GitHub description on your portfolio. Leave empty to use GitHub's."
                        optional
                    >
                        <Textarea
                            id="custom_description"
                            rows={4}
                            value={form.data.custom_description}
                            onChange={(e) =>
                                form.setData(
                                    'custom_description',
                                    e.target.value,
                                )
                            }
                        />
                    </FormField>

                    <FormField
                        label="Extra information"
                        htmlFor="notes"
                        error={form.errors.notes}
                        hint="Shown under the description, e.g. “Won 1st place at …” or your role."
                        optional
                    >
                        <Textarea
                            id="notes"
                            rows={3}
                            value={form.data.notes}
                            onChange={(e) =>
                                form.setData('notes', e.target.value)
                            }
                        />
                    </FormField>

                    <FormField
                        label="Display order"
                        htmlFor="sort_order"
                        error={form.errors.sort_order}
                        hint="Leave at 0 to sort by stars."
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
                        cancelHref={admin.github.index()}
                    />
                </form>
            </AdminPage>
        </>
    );
}

GithubEdit.layout = {
    breadcrumbs: [{ title: 'GitHub repositories', href: admin.github.index() }],
};
