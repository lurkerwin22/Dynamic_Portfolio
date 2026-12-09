import { Link } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { dashboard } from '@/routes';

export type NavLink = { id: string; label: string };

export default function SiteHeader({
    name,
    links,
    isAdmin,
}: {
    name: string;
    links: NavLink[];
    isAdmin: boolean;
}) {
    const [open, setOpen] = useState(false);

    const linkClass =
        'rounded-md px-3 py-2 text-sm text-cream-400 transition-colors hover:text-cream-100 focus-visible:ring-2 focus-visible:ring-cream-200 focus-visible:outline-none';

    return (
        <header className="sticky top-0 z-40 border-b border-night-800/80 bg-night-950/90 backdrop-blur">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
                <a
                    href="#home"
                    className="font-display text-lg text-cream-100 focus-visible:ring-2 focus-visible:ring-cream-200 focus-visible:outline-none"
                >
                    {name}
                </a>

                <nav aria-label="Sections" className="hidden md:block">
                    <ul className="flex items-center">
                        {links.map((link) => (
                            <li key={link.id}>
                                <a href={`#${link.id}`} className={linkClass}>
                                    {link.label}
                                </a>
                            </li>
                        ))}
                        {isAdmin && (
                            <li>
                                <Link
                                    href={dashboard()}
                                    className="ml-2 rounded-md border border-night-800 px-3 py-1.5 text-sm text-cream-100 hover:border-night-600"
                                >
                                    Dashboard
                                </Link>
                            </li>
                        )}
                    </ul>
                </nav>

                <button
                    type="button"
                    className="rounded-md p-2 text-cream-100 md:hidden"
                    aria-expanded={open}
                    aria-controls="mobile-nav"
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    onClick={() => setOpen(!open)}
                >
                    {open ? (
                        <X className="size-5" />
                    ) : (
                        <Menu className="size-5" />
                    )}
                </button>
            </div>

            {open && (
                <nav
                    id="mobile-nav"
                    aria-label="Sections"
                    className="border-t border-night-800 px-3 py-3 md:hidden"
                >
                    <ul className="grid">
                        {links.map((link) => (
                            <li key={link.id}>
                                <a
                                    href={`#${link.id}`}
                                    className={`${linkClass} block`}
                                    onClick={() => setOpen(false)}
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                        {isAdmin && (
                            <li>
                                <Link
                                    href={dashboard()}
                                    className={`${linkClass} block`}
                                >
                                    Dashboard
                                </Link>
                            </li>
                        )}
                    </ul>
                </nav>
            )}
        </header>
    );
}
