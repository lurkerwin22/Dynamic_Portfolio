import { Head, Link, router } from '@inertiajs/react';
import { Inbox, Mail, MailOpen } from 'lucide-react';
import AdminPage from '@/components/admin/admin-page';
import ConfirmDelete from '@/components/admin/confirm-delete';
import EmptyState from '@/components/admin/empty-state';
import PageHeader from '@/components/admin/page-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatDateTime } from '@/lib/portfolio';
import { cn } from '@/lib/utils';
import admin from '@/routes/admin';
import type { ContactMessage, Paginated } from '@/types';

export default function MessagesIndex({
    messages,
}: {
    messages: Paginated<ContactMessage>;
}) {
    const toggleRead = (message: ContactMessage) => {
        router.patch(
            admin.messages.update.url(message.id),
            {},
            { preserveScroll: true },
        );
    };

    return (
        <>
            <Head title="Messages" />
            <AdminPage narrow>
                <PageHeader
                    title="Messages"
                    description="Messages sent through the contact form on your portfolio."
                />

                {messages.data.length === 0 ? (
                    <EmptyState
                        icon={Inbox}
                        title="No messages yet"
                        description="When someone uses the contact form, their message will show up here."
                    />
                ) : (
                    <div className="space-y-3">
                        {messages.data.map((message) => (
                            <article
                                key={message.id}
                                className={cn(
                                    'rounded-xl border bg-card p-4',
                                    !message.read_at && 'border-primary/40',
                                )}
                            >
                                <header className="flex flex-wrap items-start justify-between gap-2">
                                    <div className="min-w-0">
                                        <h2 className="flex items-center gap-2 font-medium">
                                            {message.subject || 'No subject'}
                                            {!message.read_at && (
                                                <Badge>New</Badge>
                                            )}
                                        </h2>
                                        <p className="text-sm text-muted-foreground">
                                            {message.name} ·{' '}
                                            <a
                                                href={`mailto:${message.email}`}
                                                className="hover:text-foreground hover:underline"
                                            >
                                                {message.email}
                                            </a>{' '}
                                            ·{' '}
                                            {formatDateTime(message.created_at)}
                                        </p>
                                    </div>
                                    <div className="flex items-center">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => toggleRead(message)}
                                        >
                                            {message.read_at ? (
                                                <>
                                                    <Mail />
                                                    Mark unread
                                                </>
                                            ) : (
                                                <>
                                                    <MailOpen />
                                                    Mark read
                                                </>
                                            )}
                                        </Button>
                                        <ConfirmDelete
                                            url={
                                                admin.messages.destroy(
                                                    message.id,
                                                ).url
                                            }
                                            title="Delete this message?"
                                        />
                                    </div>
                                </header>
                                <p className="mt-3 text-sm whitespace-pre-line">
                                    {message.message}
                                </p>
                            </article>
                        ))}

                        {messages.last_page > 1 && (
                            <nav className="flex items-center justify-between pt-2 text-sm">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={!messages.prev_page_url}
                                    asChild={!!messages.prev_page_url}
                                >
                                    {messages.prev_page_url ? (
                                        <Link href={messages.prev_page_url}>
                                            Previous
                                        </Link>
                                    ) : (
                                        'Previous'
                                    )}
                                </Button>
                                <span className="text-muted-foreground">
                                    Page {messages.current_page} of{' '}
                                    {messages.last_page}
                                </span>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={!messages.next_page_url}
                                    asChild={!!messages.next_page_url}
                                >
                                    {messages.next_page_url ? (
                                        <Link href={messages.next_page_url}>
                                            Next
                                        </Link>
                                    ) : (
                                        'Next'
                                    )}
                                </Button>
                            </nav>
                        )}
                    </div>
                )}
            </AdminPage>
        </>
    );
}

MessagesIndex.layout = {
    breadcrumbs: [{ title: 'Messages', href: admin.messages.index() }],
};
