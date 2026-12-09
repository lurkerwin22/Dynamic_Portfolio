import { Head, Link } from '@inertiajs/react';
import { FolderGit2, ImageIcon, Plus } from 'lucide-react';
import AdminPage from '@/components/admin/admin-page';
import EmptyState from '@/components/admin/empty-state';
import ListRow, { ListCard } from '@/components/admin/list-row';
import PageHeader from '@/components/admin/page-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import admin from '@/routes/admin';
import type { Project } from '@/types';

export default function ProjectsIndex({ projects }: { projects: Project[] }) {
    const addButton = (
        <Button asChild>
            <Link href={admin.projects.create()}>
                <Plus />
                Add project
            </Link>
        </Button>
    );

    return (
        <>
            <Head title="Projects" />
            <AdminPage>
                <PageHeader
                    title="Projects"
                    description="Projects you want to showcase. Selected GitHub repositories are listed separately."
                    actions={projects.length > 0 && addButton}
                />

                {projects.length === 0 ? (
                    <EmptyState
                        icon={FolderGit2}
                        title="No projects yet"
                        description="Add a project with a description, technologies, an image and links."
                        action={addButton}
                    />
                ) : (
                    <ListCard>
                        {projects.map((project) => (
                            <ListRow
                                key={project.id}
                                media={
                                    <div className="flex h-12 w-16 shrink-0 items-center justify-center overflow-hidden rounded-md border bg-muted">
                                        {project.image_url ? (
                                            <img
                                                src={project.image_url}
                                                alt=""
                                                className="size-full object-cover"
                                            />
                                        ) : (
                                            <ImageIcon className="size-4 text-muted-foreground" />
                                        )}
                                    </div>
                                }
                                title={project.title}
                                meta={(project.technologies ?? []).join(' · ')}
                                extra={
                                    project.is_featured && (
                                        <Badge className="hidden sm:inline-flex">
                                            Featured
                                        </Badge>
                                    )
                                }
                                editHref={admin.projects.edit(project.id).url}
                                deleteUrl={
                                    admin.projects.destroy(project.id).url
                                }
                                deleteTitle={`Delete “${project.title}”?`}
                            />
                        ))}
                    </ListCard>
                )}
            </AdminPage>
        </>
    );
}

ProjectsIndex.layout = {
    breadcrumbs: [{ title: 'Projects', href: admin.projects.index() }],
};
