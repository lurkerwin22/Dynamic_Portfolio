import { Head, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import AdminPage from '@/components/admin/admin-page';
import ChoiceSelect from '@/components/admin/choice-select';
import FormActions from '@/components/admin/form-actions';
import FormField from '@/components/admin/form-field';
import PageHeader from '@/components/admin/page-header';
import { Input } from '@/components/ui/input';
import admin from '@/routes/admin';
import type { Skill } from '@/types';

export default function SkillForm({
    skill,
    categories,
    defaultCategoryId,
}: {
    skill: Skill | null;
    categories: { id: number; name: string }[];
    defaultCategoryId: number | null;
}) {
    const form = useForm({
        skill_category_id: String(
            skill?.skill_category_id ??
                defaultCategoryId ??
                categories[0]?.id ??
                '',
        ),
        name: skill?.name ?? '',
        level: skill?.level ?? 'beginner',
        sort_order: String(skill?.sort_order ?? 0),
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(
            skill ? admin.skills.update(skill.id) : admin.skills.store(),
        );
    };

    const title = skill ? 'Edit skill' : 'Add skill';

    return (
        <>
            <Head title={title} />
            <AdminPage narrow>
                <PageHeader title={title} />
                {categories.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                        Create a skill category first.
                    </p>
                ) : (
                    <form onSubmit={submit} className="space-y-6">
                        <FormField
                            label="Category"
                            htmlFor="skill_category_id"
                            error={form.errors.skill_category_id}
                        >
                            <ChoiceSelect
                                id="skill_category_id"
                                value={form.data.skill_category_id}
                                onChange={(value) =>
                                    form.setData('skill_category_id', value)
                                }
                                choices={categories.map((category) => ({
                                    value: String(category.id),
                                    label: category.name,
                                }))}
                            />
                        </FormField>
                        <FormField
                            label="Skill"
                            htmlFor="name"
                            error={form.errors.name}
                            hint="e.g. TypeScript, Laravel, Docker"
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
                        <FormField label="Proficiency level" htmlFor="level" error={form.errors.level}>
                            <ChoiceSelect id="level" value={form.data.level} onChange={(value) => form.setData('level', value as 'beginner' | 'intermediate' | 'expert')} choices={[
                                { value: 'beginner', label: 'Beginner' },
                                { value: 'intermediate', label: 'Intermediate' },
                                { value: 'expert', label: 'Expert' },
                            ]} />
                        </FormField>
                        <FormField
                            label="Display order"
                            htmlFor="sort_order"
                            error={form.errors.sort_order}
                            hint="Lower numbers are shown first; ties are sorted by name."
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
                )}
            </AdminPage>
        </>
    );
}

SkillForm.layout = {
    breadcrumbs: [{ title: 'Skills', href: admin.skills.index() }],
};
