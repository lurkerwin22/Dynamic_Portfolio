import {
    Facebook,
    Github,
    Globe,
    Instagram,
    Link as LinkIcon,
    Linkedin,
    Mail,
    Trophy,
    Twitter,
    Youtube,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const platformLabels: Record<string, string> = {
    github: 'GitHub',
    linkedin: 'LinkedIn',
    x: 'X (Twitter)',
    facebook: 'Facebook',
    instagram: 'Instagram',
    youtube: 'YouTube',
    devpost: 'Devpost',
    email: 'Email',
    website: 'Website',
    other: 'Other',
};

const platformIcons: Record<string, LucideIcon> = {
    github: Github,
    linkedin: Linkedin,
    x: Twitter,
    facebook: Facebook,
    instagram: Instagram,
    youtube: Youtube,
    devpost: Trophy,
    email: Mail,
    website: Globe,
};

export function platformIcon(platform: string): LucideIcon {
    return platformIcons[platform] ?? LinkIcon;
}

export function socialHref(platform: string, url: string): string {
    return platform === 'email' ? `mailto:${url}` : url;
}

export const experienceTypeLabels: Record<string, string> = {
    work: 'Work',
    internship: 'Internship',
    activity: 'Activity',
};

export const competitionTypeLabels: Record<string, string> = {
    hackathon: 'Hackathon',
    competition: 'Competition',
    event: 'Event',
};

/** Parse a "YYYY-MM-DD" (or ISO) date without timezone shifts. */
function parseDate(value: string): Date {
    const [year, month, day] = value.slice(0, 10).split('-').map(Number);

    return new Date(year, (month || 1) - 1, day || 1);
}

export function formatMonthYear(value: string | null): string {
    if (!value) {
        return '';
    }

    return parseDate(value).toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
    });
}

export function formatDateRange(start: string, end: string | null): string {
    return `${formatMonthYear(start)} – ${end ? formatMonthYear(end) : 'Present'}`;
}

export function formatDateTime(value: string | null): string {
    if (!value) {
        return 'Never';
    }

    return new Date(value).toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
    });
}

/** "2024-05-01T00:00:00.000000Z" → "2024-05-01" for date inputs. */
export function toDateInput(value: string | null | undefined): string {
    return value ? value.slice(0, 10) : '';
}
