import { Head, Link } from '@inertiajs/react';
import { Link2, Plus } from 'lucide-react';
import AdminPage from '@/components/admin/admin-page';
import EmptyState from '@/components/admin/empty-state';
import ListRow, { ListCard } from '@/components/admin/list-row';
import PageHeader from '@/components/admin/page-header';
import { Button } from '@/components/ui/button';
import { platformIcon, platformLabels } from '@/lib/portfolio';
import admin from '@/routes/admin';
import type { SocialLink } from '@/types';

export default function SocialLinksIndex({ links }: { links: SocialLink[] }) {
    const addButton = (
        <Button asChild>
            <Link href={admin.socialLinks.create()}>
                <Plus />
                Add link
            </Link>
        </Button>
    );

    return (
        <>
            <Head title="Social links" />
            <AdminPage narrow>
                <PageHeader
                    title="Social links"
                    description="Shown on the Home and Contact sections."
                    actions={links.length > 0 && addButton}
                />

                {links.length === 0 ? (
                    <EmptyState
                        icon={Link2}
                        title="No social links yet"
                        description="Add your GitHub, LinkedIn or other profiles so visitors can find you."
                        action={addButton}
                    />
                ) : (
                    <ListCard>
                        {links.map((link) => {
                            const Icon = platformIcon(link.platform);

                            return (
                                <ListRow
                                    key={link.id}
                                    media={
                                        <Icon className="size-5 shrink-0 text-muted-foreground" />
                                    }
                                    title={
                                        platformLabels[link.platform] ??
                                        link.platform
                                    }
                                    meta={link.url}
                                    editHref={
                                        admin.socialLinks.edit(link.id).url
                                    }
                                    deleteUrl={
                                        admin.socialLinks.destroy(link.id).url
                                    }
                                    deleteTitle="Delete this link?"
                                />
                            );
                        })}
                    </ListCard>
                )}
            </AdminPage>
        </>
    );
}

SocialLinksIndex.layout = {
    breadcrumbs: [{ title: 'Social links', href: admin.socialLinks.index() }],
};
