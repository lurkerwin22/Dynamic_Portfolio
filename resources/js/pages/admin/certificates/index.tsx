import { Head, Link } from '@inertiajs/react';
import { Award, Plus } from 'lucide-react';
import AdminPage from '@/components/admin/admin-page';
import EmptyState from '@/components/admin/empty-state';
import ListRow, { ListCard } from '@/components/admin/list-row';
import PageHeader from '@/components/admin/page-header';
import { Button } from '@/components/ui/button';
import { formatMonthYear } from '@/lib/portfolio';
import type { Certificate } from '@/types';

export default function CertificatesIndex({ certificates }: { certificates: Certificate[] }) {
    const addButton = <Button asChild><Link href="/admin/certificates/create"><Plus /> Add certificate</Link></Button>;
    return <>
        <Head title="Certificates" />
        <AdminPage>
            <PageHeader title="Certificates" description="Manage the certificates displayed on your public portfolio." actions={certificates.length > 0 && addButton} />
            {certificates.length === 0 ? <EmptyState icon={Award} title="No certificates yet" description="Add your first certificate to showcase your learning and achievements." action={addButton} /> :
                <ListCard>{certificates.map((item) => <ListRow key={item.id} title={item.title} meta={[item.issuer, formatMonthYear(item.issued_at)].filter(Boolean).join(' · ')} editHref={`/admin/certificates/${item.id}/edit`} deleteUrl={`/admin/certificates/${item.id}`} deleteTitle={`Delete “${item.title}”?`} />)}</ListCard>}
        </AdminPage>
    </>;
}
CertificatesIndex.layout = { breadcrumbs: [{ title: 'Certificates', href: '/admin/certificates' }] };
