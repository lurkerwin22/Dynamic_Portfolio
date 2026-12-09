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
        'rounded-md px-3 py-2 text-sm text-coal-700 transition-colors hover:text-coal-950 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:outline-none';

    return (
        <header className="sticky top-0 z-40 border-b border-paper-200 bg-paper-50/90 backdrop-blur">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
                <a
                    href="#home"
                    className="font-display text-lg font-semibold text-coal-950 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:outline-none"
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
                                    className="ml-2 rounded-md bg-coal-950 px-3 py-1.5 text-sm text-paper-50 hover:bg-coal-800"
                                >
                                    Dashboard
                                </Link>
                            </li>
                        )}
                    </ul>
                </nav>

                <button
                    type="button"
                    className="rounded-md p-2 text-coal-950 md:hidden"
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
                    className="border-t border-paper-200 px-3 py-3 md:hidden"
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
