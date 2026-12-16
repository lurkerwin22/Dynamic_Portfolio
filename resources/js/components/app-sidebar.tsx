import { Link } from '@inertiajs/react';
import {
    Award,
    Briefcase,
    FolderGit2,
    Github,
    Inbox,
    LayoutGrid,
    Link2,
    PanelsTopLeft,
    Sparkles,
    Trophy,
    UserRound,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard, home } from '@/routes';
import admin from '@/routes/admin';
import type { NavItem } from '@/types';

const overviewItems: NavItem[] = [
    {
        title: 'Overview',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Messages',
        href: admin.messages.index(),
        icon: Inbox,
    },
];

const contentItems: NavItem[] = [
    { title: 'Profile & About', href: admin.profile.edit(), icon: UserRound },
    { title: 'Social links', href: admin.socialLinks.index(), icon: Link2 },
    { title: 'Certificates', href: '/admin/certificates', icon: Award },
    { title: 'Skills', href: admin.skills.index(), icon: Sparkles },
    { title: 'Experience', href: admin.experiences.index(), icon: Briefcase },
    { title: 'Projects', href: admin.projects.index(), icon: FolderGit2 },
    { title: 'Hackathons', href: admin.competitions.index(), icon: Trophy },
    { title: 'GitHub repos', href: admin.github.index(), icon: Github },
];

const footerNavItems: NavItem[] = [
    {
        title: 'View portfolio',
        href: home(),
        icon: PanelsTopLeft,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={overviewItems} label="Dashboard" />
                <NavMain items={contentItems} label="Portfolio content" />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
