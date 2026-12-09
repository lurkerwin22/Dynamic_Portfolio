import { Head, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import AdminPage from '@/components/admin/admin-page';
import FormActions from '@/components/admin/form-actions';
import FormField from '@/components/admin/form-field';
import PageHeader from '@/components/admin/page-header';
import { Input } from '@/components/ui/input';
import admin from '@/routes/admin';
import type { SkillCategory } from '@/types';

export default function SkillCategoryForm({
    category,
}: {
    category: Omit<SkillCategory, 'skills'> | null;
}) {
    const form = useForm({
        name: category?.name ?? '',
        sort_order: String(category?.sort_order ?? 0),
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(
            category
                ? admin.skillCategories.update(category.id)
                : admin.skillCategories.store(),
        );
    };

    const title = category ? 'Edit category' : 'Add category';

    return (
        <>
            <Head title={title} />
            <AdminPage narrow>
                <PageHeader title={title} />
                <form onSubmit={submit} className="space-y-6">
                    <FormField
                        label="Name"
                        htmlFor="name"
                        error={form.errors.name}
                        hint="e.g. Languages, Frameworks, Tools"
                    >
                        <Input
                            id="name"
                            value={form.data.name}
                            onChange={(e) =>
                                form.setData('name', e.target.value)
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
                        cancelHref={admin.skills.index()}
                    />
                </form>
            </AdminPage>
        </>
    );
}

SkillCategoryForm.layout = {
    breadcrumbs: [{ title: 'Skills', href: admin.skills.index() }],
};
