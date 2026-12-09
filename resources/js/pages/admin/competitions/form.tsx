import { Head, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import AdminPage from '@/components/admin/admin-page';
import ChoiceSelect from '@/components/admin/choice-select';
import FormActions from '@/components/admin/form-actions';
import FormField from '@/components/admin/form-field';
import ImageField from '@/components/admin/image-field';
import PageHeader from '@/components/admin/page-header';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { competitionTypeLabels, toDateInput } from '@/lib/portfolio';
import admin from '@/routes/admin';
import type { Competition } from '@/types';

export default function CompetitionForm({
    competition,
    types,
}: {
    competition: Competition | null;
    types: string[];
}) {
    const form = useForm({
        type: competition?.type ?? 'hackathon',
        name: competition?.name ?? '',
        organizer: competition?.organizer ?? '',
        location: competition?.location ?? '',
        event_date: toDateInput(competition?.event_date),
        role: competition?.role ?? '',
        achievement: competition?.achievement ?? '',
        description: competition?.description ?? '',
        url: competition?.url ?? '',
        sort_order: String(competition?.sort_order ?? 0),
        image: null as File | null,
        remove_image: false,
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        const action = competition
            ? admin.competitions.update.form(competition.id).action
            : admin.competitions.store.url();

        form.post(action, { forceFormData: true });
    };

    const title = competition ? 'Edit entry' : 'Add hackathon or competition';

    const text = (
        field:
            | 'name'
            | 'organizer'
            | 'location'
            | 'role'
            | 'achievement'
            | 'url',
    ) => ({
        id: field,
        value: form.data[field],
        onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
            form.setData(field, e.target.value),
    });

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
                                        value as Competition['type'],
                                    )
                                }
                                choices={types.map((type) => ({
                                    value: type,
                                    label: competitionTypeLabels[type] ?? type,
                                }))}
                            />
                        </FormField>
                        <FormField
                            label="Name"
                            htmlFor="name"
                            error={form.errors.name}
                        >
                            <Input {...text('name')} required />
                        </FormField>
                        <FormField
                            label="Organizer"
                            htmlFor="organizer"
                            error={form.errors.organizer}
                            optional
                        >
                            <Input {...text('organizer')} />
                        </FormField>
                        <FormField
                            label="Date"
                            htmlFor="event_date"
                            error={form.errors.event_date}
                            optional
                        >
                            <Input
                                id="event_date"
                                type="date"
                                value={form.data.event_date}
                                onChange={(e) =>
                                    form.setData('event_date', e.target.value)
                                }
                            />
                        </FormField>
                        <FormField
                            label="Location"
                            htmlFor="location"
                            error={form.errors.location}
                            hint="City, or “Online”."
                            optional
                        >
                            <Input {...text('location')} />
                        </FormField>
                        <FormField
                            label="Your role"
                            htmlFor="role"
                            error={form.errors.role}
                            hint="e.g. Team lead, Backend developer"
                            optional
                        >
                            <Input {...text('role')} />
                        </FormField>
                        <FormField
                            label="Achievement"
                            htmlFor="achievement"
                            error={form.errors.achievement}
                            hint="e.g. 1st place, Finalist, Best pitch"
                            optional
                        >
                            <Input {...text('achievement')} />
                        </FormField>
                        <FormField
                            label="Link"
                            htmlFor="url"
                            error={form.errors.url}
                            hint="Project, Devpost or event page."
                            optional
                        >
                            <Input
                                {...text('url')}
                                type="url"
                                placeholder="https://"
                            />
                        </FormField>
                    </div>

                    <FormField
                        label="Description"
                        htmlFor="description"
                        error={form.errors.description}
                        hint="What you built and what you learned."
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

                    <ImageField
                        id="image"
                        label="Photo"
                        currentUrl={competition?.image_url ?? null}
                        file={form.data.image}
                        remove={form.data.remove_image}
                        onFileChange={(file) => form.setData('image', file)}
                        onRemoveChange={(remove) =>
                            form.setData('remove_image', remove)
                        }
                        error={form.errors.image}
                    />

                    <FormField
                        label="Display order"
                        htmlFor="sort_order"
                        error={form.errors.sort_order}
                        hint="Leave at 0 to sort by date (newest first)."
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
                        cancelHref={admin.competitions.index()}
                    />
                </form>
            </AdminPage>
        </>
    );
}

CompetitionForm.layout = {
    breadcrumbs: [
        {
            title: 'Hackathons & competitions',
            href: admin.competitions.index(),
        },
    ],
};
