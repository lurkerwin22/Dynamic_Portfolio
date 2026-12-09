import { Head, Link } from '@inertiajs/react';
import { Plus, Trophy } from 'lucide-react';
import AdminPage from '@/components/admin/admin-page';
import EmptyState from '@/components/admin/empty-state';
import ListRow, { ListCard } from '@/components/admin/list-row';
import PageHeader from '@/components/admin/page-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { competitionTypeLabels, formatMonthYear } from '@/lib/portfolio';
import admin from '@/routes/admin';
import type { Competition } from '@/types';

export default function CompetitionsIndex({
    competitions,
}: {
    competitions: Competition[];
}) {
    const addButton = (
        <Button asChild>
            <Link href={admin.competitions.create()}>
                <Plus />
                Add entry
            </Link>
        </Button>
    );

    return (
        <>
            <Head title="Hackathons & competitions" />
            <AdminPage>
                <PageHeader
                    title="Hackathons & competitions"
                    description="Hackathons, competitions and events you took part in, with your role and results."
                    actions={competitions.length > 0 && addButton}
                />

                {competitions.length === 0 ? (
                    <EmptyState
                        icon={Trophy}
                        title="Nothing here yet"
                        description="Add a hackathon, competition or event you participated in."
                        action={addButton}
                    />
                ) : (
                    <ListCard>
                        {competitions.map((item) => (
                            <ListRow
                                key={item.id}
                                title={item.name}
                                meta={[
                                    item.achievement,
                                    item.role,
                                    formatMonthYear(item.event_date),
                                ]
                                    .filter(Boolean)
                                    .join(' · ')}
                                extra={
                                    <Badge
                                        variant="secondary"
                                        className="hidden sm:inline-flex"
                                    >
                                        {competitionTypeLabels[item.type]}
                                    </Badge>
                                }
                                editHref={admin.competitions.edit(item.id).url}
                                deleteUrl={
                                    admin.competitions.destroy(item.id).url
                                }
                                deleteTitle={`Delete “${item.name}”?`}
                            />
                        ))}
                    </ListCard>
                )}
            </AdminPage>
        </>
    );
}

CompetitionsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Hackathons & competitions',
            href: admin.competitions.index(),
        },
    ],
};
