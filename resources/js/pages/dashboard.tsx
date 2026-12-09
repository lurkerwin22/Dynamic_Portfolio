import { Head, Link } from '@inertiajs/react';
import {
    ArrowUpRight,
    Briefcase,
    FolderGit2,
    Github,
    Inbox,
    Link2,
    Sparkles,
    Trophy,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import AdminPage from '@/components/admin/admin-page';
import PageHeader from '@/components/admin/page-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatDateTime } from '@/lib/portfolio';
import { dashboard, home } from '@/routes';
import admin from '@/routes/admin';
import type { ContactMessage } from '@/types';

type Counts = {
    skills: number;
    experiences: number;
    projects: number;
    competitions: number;
    socialLinks: number;
    repositories: number;
    visibleRepositories: number;
    unreadMessages: number;
};

type Props = {
    hasProfile: boolean;
    counts: Counts;
    lastSyncedAt: string | null;
    recentMessages: ContactMessage[];
};

function StatCard({
    title,
    value,
    detail,
    icon: Icon,
    href,
}: {
    title: string;
    value: number;
    detail?: string;
    icon: LucideIcon;
    href: string;
}) {
    return (
        <Link
            href={href}
            className="group rounded-xl border bg-card p-5 transition-colors hover:bg-accent/50"
        >
            <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>{title}</span>
                <Icon className="size-4" />
            </div>
            <div className="mt-3 text-3xl font-semibold tabular-nums">
                {value}
            </div>
            {detail && (
                <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
            )}
        </Link>
    );
}

export default function Dashboard({
    hasProfile,
    counts,
    lastSyncedAt,
    recentMessages,
}: Props) {
    return (
        <>
            <Head title="Dashboard" />
            <AdminPage>
                <PageHeader
                    title="Overview"
                    description="Manage the content shown on your public portfolio."
                    actions={
                        <Button variant="outline" asChild>
                            <a href={home().url} target="_blank" rel="noopener">
                                View portfolio
                                <ArrowUpRight />
                            </a>
                        </Button>
                    }
                />

                {!hasProfile && (
                    <div className="mb-6 flex flex-col gap-3 rounded-xl border bg-muted/40 p-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="font-medium">
                                Start by filling in your profile
                            </p>
                            <p className="text-sm text-muted-foreground">
                                Your name, headline and introduction appear at
                                the top of the portfolio.
                            </p>
                        </div>
                        <Button asChild>
                            <Link href={admin.profile.edit()}>
                                Set up profile
                            </Link>
                        </Button>
                    </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <StatCard
                        title="Projects"
                        value={counts.projects}
                        icon={FolderGit2}
                        href={admin.projects.index().url}
                    />
                    <StatCard
                        title="GitHub repositories"
                        value={counts.visibleRepositories}
                        detail={`${counts.repositories} synced · last sync ${formatDateTime(lastSyncedAt)}`}
                        icon={Github}
                        href={admin.github.index().url}
                    />
                    <StatCard
                        title="Hackathons & competitions"
                        value={counts.competitions}
                        icon={Trophy}
                        href={admin.competitions.index().url}
                    />
                    <StatCard
                        title="Experience"
                        value={counts.experiences}
                        icon={Briefcase}
                        href={admin.experiences.index().url}
                    />
                    <StatCard
                        title="Skills"
                        value={counts.skills}
                        icon={Sparkles}
                        href={admin.skills.index().url}
                    />
                    <StatCard
                        title="Social links"
                        value={counts.socialLinks}
                        icon={Link2}
                        href={admin.socialLinks.index().url}
                    />
                </div>

                <section className="mt-8">
                    <div className="mb-3 flex items-center justify-between">
                        <h2 className="font-medium">
                            Recent messages
                            {counts.unreadMessages > 0 && (
                                <Badge className="ml-2">
                                    {counts.unreadMessages} unread
                                </Badge>
                            )}
                        </h2>
                        <Button variant="ghost" size="sm" asChild>
                            <Link href={admin.messages.index()}>View all</Link>
                        </Button>
                    </div>
                    {recentMessages.length === 0 ? (
                        <div className="flex items-center gap-3 rounded-xl border border-dashed p-5 text-sm text-muted-foreground">
                            <Inbox className="size-4" />
                            No messages yet. Messages sent from the contact form
                            will appear here.
                        </div>
                    ) : (
                        <ul className="divide-y rounded-xl border bg-card">
                            {recentMessages.map((message) => (
                                <li
                                    key={message.id}
                                    className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
                                >
                                    <div className="min-w-0">
                                        <p
                                            className={
                                                message.read_at
                                                    ? 'truncate'
                                                    : 'truncate font-semibold'
                                            }
                                        >
                                            {message.subject || 'No subject'}
                                        </p>
                                        <p className="truncate text-muted-foreground">
                                            {message.name} · {message.email}
                                        </p>
                                    </div>
                                    <span className="shrink-0 text-xs text-muted-foreground">
                                        {formatDateTime(message.created_at)}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </AdminPage>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
