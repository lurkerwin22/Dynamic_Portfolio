import { Head, Link } from '@inertiajs/react';
import { Briefcase, Plus } from 'lucide-react';
import AdminPage from '@/components/admin/admin-page';
import EmptyState from '@/components/admin/empty-state';
import ListRow, { ListCard } from '@/components/admin/list-row';
import PageHeader from '@/components/admin/page-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { experienceTypeLabels, formatDateRange } from '@/lib/portfolio';
import admin from '@/routes/admin';
import type { Experience } from '@/types';

export default function ExperiencesIndex({
    experiences,
}: {
    experiences: Experience[];
}) {
    const addButton = (
        <Button asChild>
            <Link href={admin.experiences.create()}>
                <Plus />
                Add experience
            </Link>
        </Button>
    );

    return (
        <>
            <Head title="Experience" />
            <AdminPage>
                <PageHeader
                    title="Experience"
                    description="Work, internships and relevant activities (clubs, volunteering, teaching…)."
                    actions={experiences.length > 0 && addButton}
                />

                {experiences.length === 0 ? (
                    <EmptyState
                        icon={Briefcase}
                        title="No experience added yet"
                        description="Add jobs, internships or activities you have been part of."
                        action={addButton}
                    />
                ) : (
                    <ListCard>
                        {experiences.map((experience) => (
                            <ListRow
                                key={experience.id}
                                title={`${experience.title} · ${experience.organization}`}
                                meta={formatDateRange(
                                    experience.start_date,
                                    experience.end_date,
                                )}
                                extra={
                                    <Badge
                                        variant="secondary"
                                        className="hidden sm:inline-flex"
                                    >
                                        {experienceTypeLabels[experience.type]}
                                    </Badge>
                                }
                                editHref={
                                    admin.experiences.edit(experience.id).url
                                }
                                deleteUrl={
                                    admin.experiences.destroy(experience.id).url
                                }
                                deleteTitle="Delete this experience?"
                            />
                        ))}
                    </ListCard>
                )}
            </AdminPage>
        </>
    );
}

ExperiencesIndex.layout = {
    breadcrumbs: [{ title: 'Experience', href: admin.experiences.index() }],
};
