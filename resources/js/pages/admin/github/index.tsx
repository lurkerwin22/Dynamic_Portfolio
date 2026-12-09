import { Head, Link, router } from '@inertiajs/react';
import { Eye, EyeOff, Github, Pencil, RefreshCw, Star } from 'lucide-react';
import { useState } from 'react';
import AdminPage from '@/components/admin/admin-page';
import EmptyState from '@/components/admin/empty-state';
import PageHeader from '@/components/admin/page-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { formatDateTime } from '@/lib/portfolio';
import { cn } from '@/lib/utils';
import admin from '@/routes/admin';
import type { GithubRepository } from '@/types';

export default function GithubIndex({
    username,
    repositories,
    lastSyncedAt,
}: {
    username: string;
    repositories: GithubRepository[];
    lastSyncedAt: string | null;
}) {
    const [syncing, setSyncing] = useState(false);
    const visibleCount = repositories.filter((repo) => repo.is_visible).length;

    const sync = () => {
        router.post(
            admin.github.sync.url(),
            {},
            {
                preserveScroll: true,
                onStart: () => setSyncing(true),
                onFinish: () => setSyncing(false),
            },
        );
    };

    const toggle = (repository: GithubRepository) => {
        router.patch(
            admin.github.toggle.url(repository.id),
            {},
            { preserveScroll: true },
        );
    };

    const syncButton = (
        <Button onClick={sync} disabled={syncing}>
            {syncing ? <Spinner /> : <RefreshCw />}
            {repositories.length ? 'Sync now' : 'Fetch repositories'}
        </Button>
    );

    return (
        <>
            <Head title="GitHub repositories" />
            <AdminPage>
                <PageHeader
                    title="GitHub repositories"
                    description={`Public repositories of @${username}. Choose which ones appear in the Projects section. Last synced: ${formatDateTime(lastSyncedAt)}.`}
                    actions={repositories.length > 0 && syncButton}
                />

                {repositories.length === 0 ? (
                    <EmptyState
                        icon={Github}
                        title="No repositories synced yet"
                        description={`Fetch the public repositories of @${username} from GitHub, then pick the ones to show.`}
                        action={syncButton}
                    />
                ) : (
                    <>
                        <p className="mb-3 text-sm text-muted-foreground">
                            {visibleCount} of {repositories.length} shown on
                            your portfolio.
                        </p>
                        <ul className="divide-y overflow-hidden rounded-xl border bg-card">
                            {repositories.map((repository) => (
                                <li
                                    key={repository.id}
                                    className={cn(
                                        'flex items-start gap-4 px-4 py-3',
                                        !repository.is_visible && 'opacity-70',
                                    )}
                                >
                                    <div className="min-w-0 flex-1 space-y-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <a
                                                href={repository.html_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="font-medium hover:underline"
                                            >
                                                {repository.custom_title ||
                                                    repository.name}
                                            </a>
                                            {repository.is_visible && (
                                                <Badge>Shown</Badge>
                                            )}
                                            {repository.is_fork && (
                                                <Badge variant="outline">
                                                    Fork
                                                </Badge>
                                            )}
                                            {repository.is_archived && (
                                                <Badge variant="outline">
                                                    Archived
                                                </Badge>
                                            )}
                                        </div>
                                        <p className="line-clamp-2 text-sm text-muted-foreground">
                                            {repository.custom_description ||
                                                repository.description ||
                                                'No description'}
                                        </p>
                                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                                            {repository.language && (
                                                <span>
                                                    {repository.language}
                                                </span>
                                            )}
                                            <span className="inline-flex items-center gap-1">
                                                <Star className="size-3" />
                                                {repository.stars}
                                            </span>
                                            {(repository.topics ?? [])
                                                .slice(0, 5)
                                                .map((topic) => (
                                                    <span key={topic}>
                                                        #{topic}
                                                    </span>
                                                ))}
                                        </div>
                                    </div>
                                    <div className="flex shrink-0 items-center gap-1">
                                        <Button
                                            variant={
                                                repository.is_visible
                                                    ? 'secondary'
                                                    : 'outline'
                                            }
                                            size="sm"
                                            onClick={() => toggle(repository)}
                                        >
                                            {repository.is_visible ? (
                                                <>
                                                    <EyeOff />
                                                    Hide
                                                </>
                                            ) : (
                                                <>
                                                    <Eye />
                                                    Show
                                                </>
                                            )}
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            asChild
                                        >
                                            <Link
                                                href={admin.github.edit(
                                                    repository.id,
                                                )}
                                                aria-label="Edit portfolio details"
                                            >
                                                <Pencil />
                                            </Link>
                                        </Button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </>
                )}
            </AdminPage>
        </>
    );
}

GithubIndex.layout = {
    breadcrumbs: [{ title: 'GitHub repositories', href: admin.github.index() }],
};
