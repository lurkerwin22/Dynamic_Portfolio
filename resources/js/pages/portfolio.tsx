import { Head, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    FileText,
    GitFork,
    Github,
    MapPin,
    Star,
    Trophy,
} from 'lucide-react';
import { useRef, type ReactNode } from 'react';
import ContactForm from '@/components/portfolio/contact-form';
import Markdown from '@/components/markdown';
import Section, { Tag } from '@/components/portfolio/section';
import SiteHeader from '@/components/portfolio/site-header';
import type { NavLink } from '@/components/portfolio/site-header';
import SocialIcons from '@/components/portfolio/social-icons';
import {
    competitionTypeLabels,
    experienceTypeLabels,
    formatDateRange,
    formatMonthYear,
} from '@/lib/portfolio';
import { cn } from '@/lib/utils';
import type {
    Certificate,
    Competition,
    Experience,
    GithubRepository,
    Profile,
    Project,
    SkillCategory,
    SocialLink,
} from '@/types';

type Props = {
    profile: Profile | null;
    socialLinks: SocialLink[];
    skillCategories: SkillCategory[];
    certificates: Certificate[];
    experiences: Experience[];
    projects: Project[];
    repositories: GithubRepository[];
    competitions: Competition[];
};
const levelStyles: Record<string, string> = {
    beginner:
        'bg-[#8C6239]/10 text-[#C49A6C] border border-[#8C6239]/30',

    intermediate:
        'bg-[#9299A3]/10 text-[#C2C8D0] border border-[#9299A3]/30',

    expert:
        'bg-[#B89645]/10 text-[#D8BD78] border border-[#B89645]/30',
};
const focusRing =
    'focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:outline-none';

function TextLink({
    href,
    children,
    tone = 'light',
}: {
    href: string;
    children: ReactNode;
    tone?: 'light' | 'dark';
}) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
                'inline-flex items-center gap-1 text-sm font-medium underline-offset-4 transition-colors hover:underline',
                tone === 'dark'
                    ? 'text-gold-400 hover:text-paper-50'
                    : 'text-coal-950 hover:text-gold-700',
                focusRing,
            )}
        >
            {children}
            <ArrowUpRight className="size-3.5" />
        </a>
    );
}

function Hero({
    profile,
    socialLinks,
    siteName,
}: {
    profile: Profile | null;
    socialLinks: SocialLink[];
    siteName: string;
}) {
    return (
        <section
            id="home"
            className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl scroll-mt-16 flex-col justify-center px-5 py-20 md:px-8"
        >
            <div className="portfolio-rise flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
                <div className="max-w-5xl">
                    {profile?.location && (
                        <p className="mb-6 inline-flex items-center gap-1.5 text-sm text-coal-700">
                            <MapPin className="size-4 text-gold-700" />
                            {profile.location}
                        </p>
                    )}
                    <h1 className="font-display text-[clamp(3rem,10vw,8.5rem)] leading-[0.92] font-semibold tracking-[-0.04em] text-coal-950">
                        {profile?.name ?? siteName}
                    </h1>
                    {profile?.headline && (
                        <p className="mt-8 max-w-2xl border-l-2 border-gold-500 pl-4 text-xl text-coal-800 sm:text-2xl">
                            {profile.headline}
                        </p>
                    )}
                    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-coal-700">
                        {profile?.intro ??
                            (profile
                                ? ''
                                : 'This portfolio is being set up. Check back soon.')}
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-4">
                        <a
                            href="#contact"
                            className={cn(
                                'rounded-lg bg-coal-950 px-5 py-2.5 font-medium text-paper-50 transition-colors hover:bg-coal-800',
                                focusRing,
                            )}
                        >
                            Get in touch
                        </a>
                        {profile?.resume_url && (
                            <a
                                href={profile.resume_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cn(
                                    'inline-flex items-center gap-2 rounded-lg border border-coal-950/20 px-5 py-2.5 text-coal-950 transition-colors hover:border-gold-500',
                                    focusRing,
                                )}
                            >
                                <FileText className="size-4" />
                                View CV
                            </a>
                        )}
                        <SocialIcons links={socialLinks} />
                    </div>
                </div>
                {profile?.avatar_url && (
                    <img
                        src={profile.avatar_url}
                        alt={profile.name}
                        className="size-40 shrink-0 rounded-2xl object-cover shadow-[8px_8px_0_0_var(--color-gold-500)] md:size-56"
                    />
                )}
            </div>
        </section>
    );
}

function ExperienceList({ experiences }: { experiences: Experience[] }) {
    return (
        <ol className="space-y-10">
            {experiences.map((item) => (
                <li
                    key={item.id}
                    className="grid gap-2 sm:grid-cols-[10rem_1fr] sm:gap-6"
                >
                    <p className="pt-0.5 text-sm text-coal-700 tabular-nums">
                        {formatDateRange(item.start_date, item.end_date)}
                    </p>
                    <div>
                        <h3 className="text-lg font-semibold text-coal-950">
                            {item.title}
                        </h3>
                        <p className="text-coal-700">
                            {item.organization}
                            {item.location && `, ${item.location}`}
                        </p>
                        <p className="mt-1 text-xs font-medium text-gold-700">
                            {experienceTypeLabels[item.type]}
                        </p>
                        {item.description && (
                            <Markdown
                                html={item.description_html}
                                className="mt-3 max-w-prose leading-relaxed text-coal-700"
                            />
                        )}
                    </div>
                </li>
            ))}
        </ol>
    );
}

/** Up to two initials, e.g. "AI CV Evaluator" → "AC". */
function monogram(title: string): string {
    return title
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0]!.toUpperCase())
        .join('');
}

/** Project image, or a black cover with initials when there is no image. */
function ProjectMedia({ project }: { project: Project }) {
    if (project.image_url) {
        return (
            <img
                src={project.image_url}
                alt=""
                loading="lazy"
                className="aspect-[16/10] w-full rounded-2xl border border-paper-200 object-cover"
            />
        );
    }

    return (
        <div
            aria-hidden="true"
            className="flex aspect-[16/10] w-full flex-col justify-between rounded-2xl bg-coal-950 p-6 md:p-8"
        >
            <span className="size-3 rounded-full bg-gold-400" />
            <div className="flex items-end justify-between gap-6">
                <span className="font-display text-7xl leading-none font-semibold tracking-tighter text-gold-400 md:text-8xl">
                    {monogram(project.title)}
                </span>
                {(project.technologies ?? []).length > 0 && (
                    <ul className="flex flex-wrap justify-end gap-1.5">
                        {project.technologies!.slice(0, 4).map((tech) => (
                            <li key={tech}>
                                <Tag tone="dark">{tech}</Tag>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

/** Editorial project row: media and text side by side, alternating sides. */
function ProjectRow({ project, flip }: { project: Project; flip: boolean }) {
    return (
        <article className="grid items-center gap-6 md:grid-cols-12 md:gap-10">
            <div className={cn('md:col-span-7', flip && 'md:order-2')}>
                <ProjectMedia project={project} />
            </div>
            <div className="md:col-span-5">
                {project.is_featured && (
                    <p className="mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-gold-700">
                        <Star className="size-3.5 fill-current" />
                        Featured
                    </p>
                )}
                <h3 className="font-display text-2xl font-semibold tracking-tight text-coal-950 md:text-3xl">
                    {project.title}
                </h3>
                <Markdown
                    html={project.description_html}
                    className="mt-4 leading-relaxed text-coal-700"
                />
                {(project.technologies ?? []).length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                        {project.technologies!.map((tech) => (
                            <li key={tech}>
                                <Tag>{tech}</Tag>
                            </li>
                        ))}
                    </ul>
                )}
                {(project.github_url || project.demo_url) && (
                    <div className="mt-6 flex flex-wrap gap-3">
                        {project.demo_url && (
                            <a
                                href={project.demo_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cn(
                                    'inline-flex items-center gap-1.5 rounded-lg bg-coal-950 px-4 py-2 text-sm font-medium text-paper-50 transition-colors hover:bg-coal-800',
                                    focusRing,
                                )}
                            >
                                Live demo
                                <ArrowUpRight className="size-3.5" />
                            </a>
                        )}
                        {project.github_url && (
                            <a
                                href={project.github_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cn(
                                    'inline-flex items-center gap-1.5 rounded-lg border border-coal-950/20 px-4 py-2 text-sm font-medium text-coal-950 transition-colors hover:border-gold-500',
                                    focusRing,
                                )}
                            >
                                <Github className="size-4" />
                                Source code
                            </a>
                        )}
                    </div>
                )}
            </div>
        </article>
    );
}

function RepositoryGrid({
    repositories,
}: {
    repositories: GithubRepository[];
}) {
    return (
        <ul className="grid gap-4 sm:grid-cols-2">
            {repositories.map((repo) => (
                <li
                    key={repo.id}
                    className="flex flex-col rounded-2xl border border-paper-200 bg-paper-100/60 p-5"
                >
                    <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                            'inline-flex items-center gap-1 font-semibold text-coal-950 underline-offset-4 hover:text-gold-700 hover:underline',
                            focusRing,
                        )}
                    >
                        {repo.custom_title || repo.name}
                        <ArrowUpRight className="size-3.5" />
                    </a>
                    {repo.custom_description_html ? (
                        <Markdown
                            html={repo.custom_description_html}
                            className="mt-2 text-sm leading-relaxed text-coal-700"
                        />
                    ) : (
                        repo.description && (
                            <p className="mt-2 text-sm leading-relaxed text-coal-700">
                                {repo.description}
                            </p>
                        )
                    )}
                    {repo.notes && (
                        <p className="mt-2 text-sm font-medium text-gold-700">
                            {repo.notes}
                        </p>
                    )}
                    {(repo.topics ?? []).length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                            {(repo.topics ?? []).map((topic) => (
                                <Tag key={topic}>{topic}</Tag>
                            ))}
                        </div>
                    )}
                    <div className="mt-auto flex flex-wrap items-center gap-4 pt-4 text-sm text-coal-700 tabular-nums">
                        {repo.language && (
                            <span className="inline-flex items-center gap-1.5">
                                <span className="size-2 rounded-full bg-gold-500" />
                                {repo.language}
                            </span>
                        )}
                        <span
                            className="inline-flex items-center gap-1"
                            aria-label={`${repo.stars} stars`}
                        >
                            <Star className="size-3.5" />
                            {repo.stars}
                        </span>
                        {repo.forks > 0 && (
                            <span
                                className="inline-flex items-center gap-1"
                                aria-label={`${repo.forks} forks`}
                            >
                                <GitFork className="size-3.5" />
                                {repo.forks}
                            </span>
                        )}
                        {repo.homepage && (
                            <TextLink href={repo.homepage}>Website</TextLink>
                        )}
                    </div>
                </li>
            ))}
        </ul>
    );
}

/** Hackathons as a timeline on the black band, newest first. */
function CompetitionTimeline({
    competitions,
}: {
    competitions: Competition[];
}) {
    return (
        <ol className="relative border-l border-paper-50/15 md:ml-[9rem]">
            {competitions.map((item) => (
                <li
                    key={item.id}
                    className="relative pb-12 pl-8 last:pb-0 md:pl-10"
                >
                    <span
                        aria-hidden="true"
                        className="absolute top-1.5 -left-[7px] size-3.5 rounded-full border-2 border-coal-950 bg-gold-400"
                    />
                    {item.event_date && (
                        <p className="mb-2 text-sm font-medium text-gold-400 tabular-nums md:absolute md:top-0.5 md:-left-[9rem] md:mb-0 md:w-[7.5rem] md:text-right">
                            {formatMonthYear(item.event_date)}
                        </p>
                    )}
                    <div className="grid gap-6 lg:grid-cols-[1fr_15rem]">
                        <div>
                            <div className="flex flex-wrap items-center gap-3">
                                <h3 className="font-display text-2xl font-semibold tracking-tight text-paper-50">
                                    {item.name}
                                </h3>
                                {item.achievement && (
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-400 px-3 py-1 text-sm font-semibold text-coal-950">
                                        <Trophy className="size-3.5" />
                                        {item.achievement}
                                    </span>
                                )}
                            </div>
                            <p className="mt-2 text-sm text-paper-300">
                                {[
                                    competitionTypeLabels[item.type],
                                    item.organizer,
                                    item.location,
                                ]
                                    .filter(Boolean)
                                    .join(', ')}
                            </p>
                            {item.role && (
                                <p className="mt-3 text-paper-50">
                                    <span className="text-paper-300">
                                        Role:{' '}
                                    </span>
                                    {item.role}
                                </p>
                            )}
                            {item.description && (
                                <Markdown
                                    html={item.description_html}
                                    className="mt-3 max-w-prose leading-relaxed text-paper-300"
                                />
                            )}
                            {item.url && (
                                <div className="mt-4">
                                    <TextLink href={item.url} tone="dark">
                                        Learn more
                                    </TextLink>
                                </div>
                            )}
                        </div>
                        {item.image_url && (
                            <img
                                src={item.image_url}
                                alt=""
                                loading="lazy"
                                className="aspect-[4/3] w-full rounded-xl object-cover lg:w-60"
                            />
                        )}
                    </div>
                </li>
            ))}
        </ol>
    );
}

function CertificateCarousel({ certificates }: { certificates: Certificate[] }) {
    const track = useRef<HTMLDivElement>(null);
    const scroll = (direction: -1 | 1) => {
        const node = track.current;
        if (node) node.scrollBy({ left: direction * Math.max(280, node.clientWidth * 0.78), behavior: 'smooth' });
    };

    return (
        <div className="relative">
            <div className="mb-5 flex justify-end gap-2">
                <button type="button" aria-label="Previous certificates" onClick={() => scroll(-1)} className="rounded-full border border-paper-200 p-2 text-coal-800 transition hover:border-gold-500 hover:text-gold-700 focus-visible:ring-2 focus-visible:ring-gold-500"><ArrowLeft className="size-4" /></button>
                <button type="button" aria-label="Next certificates" onClick={() => scroll(1)} className="rounded-full border border-paper-200 p-2 text-coal-800 transition hover:border-gold-500 hover:text-gold-700 focus-visible:ring-2 focus-visible:ring-gold-500"><ArrowRight className="size-4" /></button>
            </div>
            <div ref={track} className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:thin]">
                {certificates.map((certificate) => (
                    <article key={certificate.id} className="w-[min(82vw,22rem)] shrink-0 snap-start overflow-hidden rounded-2xl border border-paper-200 bg-paper-100/70">
                        {certificate.image_url ? <img src={certificate.image_url} alt={`${certificate.title} certificate`} loading="lazy" className="aspect-[16/10] w-full bg-paper-200 object-contain" /> : <div className="flex aspect-[16/10] items-center justify-center bg-coal-950 text-gold-400"><Trophy className="size-12" /></div>}
                        <div className="p-5">
                            <h3 className="font-semibold text-coal-950">{certificate.title}</h3>
                            <p className="mt-1 text-sm text-coal-700">{certificate.issuer}</p>
                            {certificate.issued_at && <p className="mt-3 text-xs font-medium text-gold-700">Issued {formatMonthYear(certificate.issued_at)}</p>}
                            {certificate.credential_url && <a href={certificate.credential_url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-coal-950 underline-offset-4 hover:text-gold-700 hover:underline">View credential <ArrowUpRight className="size-3.5" /></a>}
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}

export default function Portfolio({
    profile,
    socialLinks,
    skillCategories,
    certificates,
    experiences,
    projects,
    repositories,
    competitions,
}: Props) {
    const { name: siteName, auth } = usePage().props;
    const displayName = profile?.name ?? siteName;

    const hasAbout = Boolean(profile?.about || profile?.interests?.length);
    const hasProjects = projects.length > 0 || repositories.length > 0;

    const navLinks: NavLink[] = [
        hasAbout && { id: 'about', label: 'About' },
        certificates.length > 0 && { id: 'certificates', label: 'Certificates' },
        skillCategories.length > 0 && { id: 'skills', label: 'Skills' },
        experiences.length > 0 && { id: 'experience', label: 'Experience' },
        hasProjects && { id: 'projects', label: 'Projects' },
        competitions.length > 0 && { id: 'hackathons', label: 'Hackathons' },
        { id: 'contact', label: 'Contact' },
    ].filter((link): link is NavLink => Boolean(link));

    const githubLink = socialLinks.find((link) => link.platform === 'github');

    return (
        <>
            <Head title={profile?.headline ?? 'Portfolio'}>
                {profile?.intro && (
                    <meta name="description" content={profile.intro} />
                )}
            </Head>

            <div className="portfolio-root min-h-screen bg-paper-50 font-sans text-coal-950 antialiased selection:bg-gold-400 selection:text-coal-950">
                <a
                    href="#main"
                    className="sr-only rounded-md bg-coal-950 px-4 py-2 text-paper-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
                >
                    Skip to content
                </a>
                <SiteHeader
                    name={displayName}
                    links={navLinks}
                    isAdmin={Boolean(auth.user?.is_admin)}
                />

                <main id="main">
                    <Hero
                        profile={profile}
                        socialLinks={socialLinks}
                        siteName={siteName}
                    />

                    {hasAbout && (
                        <Section id="about" title="About">
                            {profile?.about && (
                                <Markdown
                                    html={profile.about_html}
                                    className="max-w-prose text-lg leading-relaxed text-coal-700"
                                />
                            )}
                            {(profile?.interests ?? []).length > 0 && (
                                <div className="mt-10">
                                    <h3 className="mb-3 text-sm font-medium text-coal-700">
                                        Interests
                                    </h3>
                                    <ul className="flex flex-wrap gap-2">
                                        {profile!.interests!.map((interest) => (
                                            <li
                                                key={interest}
                                                className="rounded-full bg-coal-950 px-3.5 py-1.5 text-sm text-paper-50"
                                            >
                                                {interest}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </Section>
                    )}

                    {certificates.length > 0 && (
                        <Section id="certificates" title="Certificates">
                            <CertificateCarousel certificates={certificates} />
                        </Section>
                    )}

                    {skillCategories.length > 0 && (
                        <Section id="skills" title="Skills">
                            <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                                {skillCategories.map((category) => (
                                    <div key={category.id}>
                                        <dt className="mb-3 font-semibold text-coal-950">
                                            {category.name}
                                        </dt>
                                        <dd>
                                            <ul className="flex flex-wrap gap-2">
                                                {category.skills.map(
                                                    (skill) => (
                                                        <li
                                                            key={skill.id}
                                                            className="rounded-md border border-paper-200 bg-paper-100 px-3 py-1 text-sm text-coal-950"
                                                        >
                                                            <span>{skill.name}</span>
                                                            <span
                                                                className={`ml-2 rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide ${
                                                                    levelStyles[skill.level?.toLowerCase()] ??
                                                                    'bg-gray-500/15 text-gray-600'
                                                                }`}
                                                            >
                                                                {skill.level}
                                                            </span>
                                                        </li>
                                                    ),
                                                )}
                                            </ul>
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </Section>
                    )}

                    {experiences.length > 0 && (
                        <Section id="experience" title="Experience">
                            <ExperienceList experiences={experiences} />
                        </Section>
                    )}

                    {hasProjects && (
                        <Section
                            id="projects"
                            title="Projects"
                            layout="stacked"
                        >
                            {projects.length > 0 && (
                                <div className="space-y-16 md:space-y-24">
                                    {projects.map((project, index) => (
                                        <ProjectRow
                                            key={project.id}
                                            project={project}
                                            flip={index % 2 === 1}
                                        />
                                    ))}
                                </div>
                            )}
                            {repositories.length > 0 && (
                                <div
                                    className={
                                        projects.length
                                            ? 'mt-20 border-t border-paper-200 pt-12'
                                            : ''
                                    }
                                >
                                    <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
                                        <h3 className="inline-flex items-center gap-2 text-xl font-semibold text-coal-950">
                                            <Github className="size-5" />
                                            Open source on GitHub
                                        </h3>
                                        {githubLink && (
                                            <TextLink href={githubLink.url}>
                                                All repositories
                                            </TextLink>
                                        )}
                                    </div>
                                    <RepositoryGrid
                                        repositories={repositories}
                                    />
                                </div>
                            )}
                        </Section>
                    )}

                    {competitions.length > 0 && (
                        <Section
                            id="hackathons"
                            title="Hackathons & competitions"
                            tone="dark"
                            layout="stacked"
                        >
                            <CompetitionTimeline competitions={competitions} />
                        </Section>
                    )}

                    <Section id="contact" title="Contact">
                        <div className="grid gap-12 lg:grid-cols-[1fr_16rem]">
                            <div>
                                <p className="mb-8 max-w-prose text-lg leading-relaxed text-coal-700">
                                    Have a project, an internship or a hackathon
                                    team in mind? Send a message and I'll reply
                                    by email.
                                </p>
                                <ContactForm />
                            </div>
                            <div className="space-y-6">
                                {profile?.email && (
                                    <div>
                                        <h3 className="mb-1 text-sm text-coal-700">
                                            Email
                                        </h3>
                                        <a
                                            href={`mailto:${profile.email}`}
                                            className="font-medium break-all text-coal-950 underline-offset-4 hover:text-gold-700 hover:underline"
                                        >
                                            {profile.email}
                                        </a>
                                    </div>
                                )}
                                {socialLinks.length > 0 && (
                                    <div>
                                        <h3 className="mb-1 text-sm text-coal-700">
                                            Elsewhere
                                        </h3>
                                        <div className="-ml-2.5">
                                            <SocialIcons links={socialLinks} />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </Section>
                </main>

                <footer className="bg-coal-950 text-paper-300">
                    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-8 text-sm md:px-8">
                        <p>
                            © {new Date().getFullYear()} {displayName}
                        </p>
                        <a href="#home" className="hover:text-gold-400">
                            Back to top
                        </a>
                    </div>
                </footer>
            </div>
        </>
    );
}
