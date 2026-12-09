import { Head, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import AdminPage from '@/components/admin/admin-page';
import ChoiceSelect from '@/components/admin/choice-select';
import FormActions from '@/components/admin/form-actions';
import FormField from '@/components/admin/form-field';
import PageHeader from '@/components/admin/page-header';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { experienceTypeLabels, toDateInput } from '@/lib/portfolio';
import admin from '@/routes/admin';
import type { Experience } from '@/types';

export default function ExperienceForm({
    experience,
    types,
}: {
    experience: Experience | null;
    types: string[];
}) {
    const form = useForm({
        type: experience?.type ?? 'work',
        title: experience?.title ?? '',
        organization: experience?.organization ?? '',
        location: experience?.location ?? '',
        start_date: toDateInput(experience?.start_date),
        end_date: toDateInput(experience?.end_date),
        description: experience?.description ?? '',
        sort_order: String(experience?.sort_order ?? 0),
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(
            experience
                ? admin.experiences.update(experience.id)
                : admin.experiences.store(),
        );
    };

    const title = experience ? 'Edit experience' : 'Add experience';

    return (
        <>
            <Head title={title} />
            <AdminPage narrow>
                <PageHeader title={title} />
                <form onSubmit={submit} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                        <FormField
                            label="Type"
                            htmlFor="type"
                            error={form.errors.type}
                        >
                            <ChoiceSelect
                                id="type"
                                value={form.data.type}
                                onChange={(value) =>
                                    form.setData(
                                        'type',
                                        value as Experience['type'],
                                    )
                                }
                                choices={types.map((type) => ({
                                    value: type,
                                    label: experienceTypeLabels[type] ?? type,
                                }))}
                            />
                        </FormField>
                        <FormField
                            label="Role / title"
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
                            label="Organization"
                            htmlFor="organization"
                            error={form.errors.organization}
                        >
                            <Input
                                id="organization"
                                value={form.data.organization}
                                onChange={(e) =>
                                    form.setData('organization', e.target.value)
                                }
                                required
                            />
                        </FormField>
                        <FormField
                            label="Location"
                            htmlFor="location"
                            error={form.errors.location}
                            optional
                        >
                            <Input
                                id="location"
                                value={form.data.location}
                                onChange={(e) =>
                                    form.setData('location', e.target.value)
                                }
                            />
                        </FormField>
                        <FormField
                            label="Start date"
                            htmlFor="start_date"
                            error={form.errors.start_date}
                        >
                            <Input
                                id="start_date"
                                type="date"
                                value={form.data.start_date}
                                onChange={(e) =>
                                    form.setData('start_date', e.target.value)
                                }
                                required
                            />
                        </FormField>
                        <FormField
                            label="End date"
                            htmlFor="end_date"
                            error={form.errors.end_date}
                            hint="Leave empty if this is ongoing."
                        >
                            <Input
                                id="end_date"
                                type="date"
                                value={form.data.end_date}
                                onChange={(e) =>
                                    form.setData('end_date', e.target.value)
                                }
                            />
                        </FormField>
                    </div>

                    <FormField
                        label="Description"
                        htmlFor="description"
                        error={form.errors.description}
                        hint="What you did and achieved. Blank lines start a new paragraph."
                        optional
                    >
                        <Textarea
                            id="description"
                            rows={5}
                            value={form.data.description}
                            onChange={(e) =>
                                form.setData('description', e.target.value)
                            }
                        />
                    </FormField>

                    <FormField
                        label="Display order"
                        htmlFor="sort_order"
                        error={form.errors.sort_order}
                        hint="Leave at 0 to sort by date (current roles first)."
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
                        cancelHref={admin.experiences.index()}
                    />
                </form>
            </AdminPage>
        </>
    );
}

ExperienceForm.layout = {
    breadcrumbs: [{ title: 'Experience', href: admin.experiences.index() }],
};
