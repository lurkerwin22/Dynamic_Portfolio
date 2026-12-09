import { Head, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import AdminPage from '@/components/admin/admin-page';
import FormActions from '@/components/admin/form-actions';
import FormField from '@/components/admin/form-field';
import ImageField from '@/components/admin/image-field';
import ListInput from '@/components/admin/list-input';
import PageHeader from '@/components/admin/page-header';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import admin from '@/routes/admin';
import type { Project } from '@/types';

export default function ProjectForm({ project }: { project: Project | null }) {
    const form = useForm({
        title: project?.title ?? '',
        description: project?.description ?? '',
        technologies: (project?.technologies ?? []).join(', '),
        github_url: project?.github_url ?? '',
        demo_url: project?.demo_url ?? '',
        is_featured: project?.is_featured ?? false,
        sort_order: String(project?.sort_order ?? 0),
        image: null as File | null,
        remove_image: false,
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        // Files need multipart POST; updates use Laravel's _method spoofing.
        const action = project
            ? admin.projects.update.form(project.id).action
            : admin.projects.store.url();

        form.post(action, { forceFormData: true });
    };

    const title = project ? 'Edit project' : 'Add project';

    return (
        <>
            <Head title={title} />
            <AdminPage narrow>
                <PageHeader title={title} />
                <form onSubmit={submit} className="space-y-6">
                    <FormField
                        label="Title"
                        htmlFor="title"
                        error={form.errors.title}
                    >
                        <Input
                            id="title"
                            value={form.data.title}
                            onChange={(e) =>
                                form.setData('title', e.target.value)
                            }
                            required
                        />
                    </FormField>

                    <FormField
                        label="Description"
                        htmlFor="description"
                        error={form.errors.description}
                        hint="What it does, why you built it, and your role."
                    >
                        <Textarea
                            id="description"
                            rows={5}
                            value={form.data.description}
                            onChange={(e) =>
                                form.setData('description', e.target.value)
                            }
                            required
                        />
                    </FormField>

                    <ListInput
                        id="technologies"
                        label="Technologies"
                        value={form.data.technologies}
                        onChange={(value) =>
                            form.setData('technologies', value)
                        }
                        errors={form.errors}
                        hint="Separate with commas, e.g. Laravel, React, SQLite"
                    />

                    <ImageField
                        id="image"
                        label="Image"
                        currentUrl={project?.image_url ?? null}
                        file={form.data.image}
                        remove={form.data.remove_image}
                        onFileChange={(file) => form.setData('image', file)}
                        onRemoveChange={(remove) =>
                            form.setData('remove_image', remove)
                        }
                        error={form.errors.image}
                    />

                    <div className="grid gap-6 sm:grid-cols-2">
                        <FormField
                            label="GitHub URL"
                            htmlFor="github_url"
                            error={form.errors.github_url}
                            optional
                        >
                            <Input
                                id="github_url"
                                type="url"
                                placeholder="https://github.com/…"
                                value={form.data.github_url}
                                onChange={(e) =>
                                    form.setData('github_url', e.target.value)
                                }
                            />
                        </FormField>
                        <FormField
                            label="Live demo URL"
                            htmlFor="demo_url"
                            error={form.errors.demo_url}
                            optional
                        >
                            <Input
                                id="demo_url"
                                type="url"
                                placeholder="https://"
                                value={form.data.demo_url}
                                onChange={(e) =>
                                    form.setData('demo_url', e.target.value)
                                }
                            />
                        </FormField>
                    </div>

                    <div className="flex flex-wrap items-end gap-6">
                        <FormField
                            label="Display order"
                            htmlFor="sort_order"
                            error={form.errors.sort_order}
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
                        <div className="flex h-9 items-center gap-2">
                            <Checkbox
                                id="is_featured"
                                checked={form.data.is_featured}
                                onCheckedChange={(checked) =>
                                    form.setData(
                                        'is_featured',
                                        checked === true,
                                    )
                                }
                            />
                            <Label
                                htmlFor="is_featured"
                                className="font-normal"
                            >
                                Feature this project (shown first, larger)
                            </Label>
                        </div>
                    </div>

                    <FormActions
                        processing={form.processing}
                        cancelHref={admin.projects.index()}
                    />
                </form>
            </AdminPage>
        </>
    );
}

ProjectForm.layout = {
    breadcrumbs: [{ title: 'Projects', href: admin.projects.index() }],
};
