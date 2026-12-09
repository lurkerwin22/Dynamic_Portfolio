import { platformIcon, platformLabels, socialHref } from '@/lib/portfolio';
import type { SocialLink } from '@/types';

export default function SocialIcons({ links }: { links: SocialLink[] }) {
    if (links.length === 0) {
        return null;
    }

    return (
        <ul className="flex flex-wrap items-center gap-1">
            {links.map((link) => {
                const Icon = platformIcon(link.platform);
                const label = platformLabels[link.platform] ?? link.platform;

                return (
                    <li key={link.id}>
                        <a
                            href={socialHref(link.platform, link.url)}
                            target={
                                link.platform === 'email' ? undefined : '_blank'
                            }
                            rel="noopener noreferrer"
                            aria-label={label}
                            title={label}
                            className="flex size-10 items-center justify-center rounded-full text-coal-700 transition-colors hover:bg-paper-100 hover:text-gold-700 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:outline-none"
                        >
                            <Icon className="size-5" />
                        </a>
                    </li>
                );
            })}
        </ul>
    );
}
