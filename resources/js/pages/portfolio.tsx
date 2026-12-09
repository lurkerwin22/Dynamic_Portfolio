import { Head, usePage } from '@inertiajs/react';
import {
    ArrowUpRight,
    FileText,
    Github,
    GitFork,
    MapPin,
    Star,
} from 'lucide-react';
import ContactForm from '@/components/portfolio/contact-form';
import Section, { Paragraphs, Tag } from '@/components/portfolio/section';
import SiteHeader from '@/components/portfolio/site-header';
import type { NavLink } from '@/components/portfolio/site-header';
import SocialIcons from '@/components/portfolio/social-icons';
import {
    competitionTypeLabels,
    experienceTypeLabels,
    formatDateRange,
    formatMonthYear,
} from '@/lib/portfolio';
import type {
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
    experiences: Experience[];
    projects: Project[];
    repositories: GithubRepository[];
    competitions: Competition[];
};

const linkClass =
    'inline-flex items-center gap-1 text-sm text-cream-400 underline-offset-4 transition-colors hover:text-cream-200 hover:underline focus-visible:ring-2 focus-visible:ring-cream-200 focus-visible:outline-none';

function ExternalLink({
    href,
    children,
}: {
    href: string;
    children: React.ReactNode;
}) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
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
            className="flex min-h-[calc(100svh-4rem)] scroll-mt-20 flex-col justify-center py-20"
        >
            <div className="portfolio-rise flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
                <div className="max-w-5xl">
                    {profile?.location && (
                        <p className="mb-6 inline-flex items-center gap-1.5 text-sm text-cream-400">
                            <MapPin className="size-4" />
                            {profile.location}
                        </p>
                    )}
                    <h1 className="font-display text-[clamp(3rem,10vw,8.5rem)] leading-[0.92] font-semibold tracking-[-0.04em] text-cream-100">
                        {profile?.name ?? siteName}
                    </h1>
                    {profile?.headline && (
                        <p className="mt-8 max-w-2xl border-l-2 border-cream-200 pl-4 text-xl text-cream-200 sm:text-2xl">
                            {profile.headline}
                        </p>
                    )}
                    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream-400">
                        {profile?.intro ??
                            (profile
                                ? ''
                                : 'This portfolio is being set up. Check back soon.')}
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-4">
                        <a
                            href="#contact"
                            className="rounded-lg bg-cream-200 px-5 py-2.5 font-medium text-night-950 transition-colors hover:bg-cream-300 focus-visible:ring-2 focus-visible:ring-cream-200 focus-visible:ring-offset-2 focus-visible:ring-offset-night-950 focus-visible:outline-none"
                        >
                            Get in touch
                        </a>
                        {profile?.resume_url && (
                            <a
                                href={profile.resume_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-lg border border-night-800 px-5 py-2.5 text-cream-100 transition-colors hover:border-night-600 focus-visible:ring-2 focus-visible:ring-cream-200 focus-visible:outline-none"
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
                        className="size-40 shrink-0 rounded-2xl border border-night-800 object-cover grayscale md:size-56"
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
                    <p className="pt-0.5 text-sm text-cream-400 tabular-nums">
                        {formatDateRange(item.start_date, item.end_date)}
                    </p>
                    <div>
                        <h3 className="text-lg font-medium text-cream-100">
                            {item.title}
                        </h3>
                        <p className="text-cream-400">
                            {item.organization}
                            {item.location && `, ${item.location}`}
                        </p>
                        <p className="mt-1 text-xs text-cream-200">
                            {experienceTypeLabels[item.type]}
                        </p>
                        {item.description && (
                            <Paragraphs
                                text={item.description}
                                className="mt-3 max-w-prose space-y-3 leading-relaxed text-cream-400"
                            />
                        )}
                    </div>
                </li>
            ))}
        </ol>
    );
}

function ProjectCard({ project }: { project: Project }) {
    const featured = project.is_featured;

    return (
        <article
            className={
                featured
                    ? `grid overflow-hidden rounded-2xl border border-night-800 bg-night-900 md:col-span-2 ${project.image_url ? 'md:grid-cols-2' : ''}`
                    : 'flex flex-col overflow-hidden rounded-2xl border border-night-800 bg-night-900'
            }
        >
            {project.image_url && (
                <img
                    src={project.image_url}
                    alt=""
                    loading="lazy"
                    className={
                        featured
                            ? 'aspect-video size-full object-cover md:aspect-auto'
                            : 'aspect-video w-full object-cover'
                    }
                />
            )}
            <div className="flex flex-1 flex-col p-6">
                {featured && (
                    <p className="mb-2 text-xs text-cream-200">
                        Featured project
                    </p>
                )}
                <h3 className="font-display text-xl font-medium text-cream-100">
                    {project.title}
                </h3>
                <Paragraphs
                    text={project.description}
                    className="mt-3 space-y-3 leading-relaxed text-cream-400"
                />
                {(project.technologies ?? []).length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                        {project.technologies!.map((tech) => (
                            <li key={tech}>
                                <Tag>{tech}</Tag>
                            </li>
                        ))}
                    </ul>
                )}
                {(project.github_url || project.demo_url) && (
                    <div className="mt-auto flex flex-wrap gap-5 pt-5">
                        {project.github_url && (
                            <ExternalLink href={project.github_url}>
                                Source code
                            </ExternalLink>
                        )}
                        {project.demo_url && (
                            <ExternalLink href={project.demo_url}>
                                Live demo
                            </ExternalLink>
                        )}
                    </div>
                )}
            </div>
        </article>
    );
}

function RepositoryList({
    repositories,
}: {
    repositories: GithubRepository[];
}) {
    return (
        <ul className="divide-y divide-night-800 border-y border-night-800">
            {repositories.map((repo) => (
                <li key={repo.id} className="py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-cream-100 underline-offset-4 hover:text-cream-200 hover:underline focus-visible:ring-2 focus-visible:ring-cream-200 focus-visible:outline-none"
                        >
                            {repo.custom_title || repo.name}
                        </a>
                        <div className="flex items-center gap-4 text-sm text-cream-400 tabular-nums">
                            {repo.language && <span>{repo.language}</span>}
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
                        </div>
                    </div>
                    {(repo.custom_description || repo.description) && (
                        <p className="mt-1.5 max-w-prose leading-relaxed text-cream-400">
                            {repo.custom_description || repo.description}
                        </p>
                    )}
                    {repo.notes && (
                        <p className="mt-1.5 max-w-prose text-sm text-cream-200">
                            {repo.notes}
                        </p>
                    )}
                    {((repo.topics ?? []).length > 0 || repo.homepage) && (
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                            {(repo.topics ?? []).map((topic) => (
                                <Tag key={topic}>{topic}</Tag>
                            ))}
                            {repo.homepage && (
                                <ExternalLink href={repo.homepage}>
                                    Website
                                </ExternalLink>
                            )}
                        </div>
                    )}
                </li>
            ))}
        </ul>
    );
}

function CompetitionList({ competitions }: { competitions: Competition[] }) {
    return (
        <ul className="grid gap-5 md:grid-cols-2">
            {competitions.map((item) => (
                <li
                    key={item.id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-night-800"
                >
                    {item.image_url && (
                        <img
                            src={item.image_url}
                            alt=""
                            loading="lazy"
                            className="aspect-[16/9] w-full object-cover"
                        />
                    )}
                    <div className="flex flex-1 flex-col p-6">
                        {item.achievement && (
                            <p className="font-display text-lg text-cream-200">
                                {item.achievement}
                            </p>
                        )}
                        <h3 className="mt-1 text-lg font-medium text-cream-100">
                            {item.name}
                        </h3>
                        <p className="mt-1 text-sm text-cream-400">
                            {[
                                competitionTypeLabels[item.type],
                                item.organizer,
                                item.location,
                                formatMonthYear(item.event_date),
                            ]
                                .filter(Boolean)
                                .join(', ')}
                        </p>
                        {item.role && (
                            <p className="mt-3 text-sm text-cream-100">
                                Role: {item.role}
                            </p>
                        )}
                        {item.description && (
                            <Paragraphs
                                text={item.description}
                                className="mt-3 space-y-3 leading-relaxed text-cream-400"
                            />
                        )}
                        {item.url && (
                            <div className="mt-auto pt-5">
                                <ExternalLink href={item.url}>
                                    Learn more
                                </ExternalLink>
                            </div>
                        )}
                    </div>
                </li>
            ))}
        </ul>
    );
}

export default function Portfolio({
    profile,
    socialLinks,
    skillCategories,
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

            <div className="portfolio-root dark min-h-screen bg-night-950 font-sans text-cream-100 antialiased selection:bg-cream-200 selection:text-night-950">
                <a
                    href="#main"
                    className="sr-only rounded-md bg-cream-200 px-4 py-2 text-night-950 focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
                >
                    Skip to content
                </a>
                <SiteHeader
                    name={displayName}
                    links={navLinks}
                    isAdmin={Boolean(auth.user?.is_admin)}
                />

                <main id="main" className="mx-auto max-w-6xl px-5 md:px-8">
                    <Hero
                        profile={profile}
                        socialLinks={socialLinks}
                        siteName={siteName}
                    />

                    {hasAbout && (
                        <Section id="about" title="About">
                            {profile?.about && (
                                <Paragraphs
                                    text={profile.about}
                                    className="max-w-prose space-y-5 text-lg leading-relaxed text-cream-400"
                                />
                            )}
                            {(profile?.interests ?? []).length > 0 && (
                                <div className="mt-10">
                                    <h3 className="mb-3 text-sm text-cream-400">
                                        Interests
                                    </h3>
                                    <ul className="flex flex-wrap gap-2">
                                        {profile!.interests!.map((interest) => (
                                            <li
                                                key={interest}
                                                className="rounded-full bg-night-900 px-3.5 py-1.5 text-sm text-cream-100"
                                            >
                                                {interest}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </Section>
                    )}

                    {skillCategories.length > 0 && (
                        <Section id="skills" title="Skills">
                            <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                                {skillCategories.map((category) => (
                                    <div key={category.id}>
                                        <dt className="mb-3 font-medium text-cream-100">
                                            {category.name}
                                        </dt>
                                        <dd>
                                            <ul className="flex flex-wrap gap-2">
                                                {category.skills.map(
                                                    (skill) => (
                                                        <li
                                                            key={skill.id}
                                                            className="rounded-md border border-night-800 bg-night-900 px-3 py-1 text-sm text-cream-100"
                                                        >
                                                            {skill.name}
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
                        <Section id="projects" title="Projects">
                            {projects.length > 0 && (
                                <div className="grid gap-5 md:grid-cols-2">
                                    {projects.map((project) => (
                                        <ProjectCard
                                            key={project.id}
                                            project={project}
                                        />
                                    ))}
                                </div>
                            )}
                            {repositories.length > 0 && (
                                <div className={projects.length ? 'mt-14' : ''}>
                                    <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                                        <h3 className="inline-flex items-center gap-2 font-medium text-cream-100">
                                            <Github className="size-4" />
                                            Open source on GitHub
                                        </h3>
                                        {githubLink && (
                                            <ExternalLink href={githubLink.url}>
                                                All repositories
                                            </ExternalLink>
                                        )}
                                    </div>
                                    <RepositoryList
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
                        >
                            <CompetitionList competitions={competitions} />
                        </Section>
                    )}

                    <Section id="contact" title="Contact">
                        <div className="grid gap-12 lg:grid-cols-[1fr_16rem]">
                            <div>
                                <p className="mb-8 max-w-prose text-lg leading-relaxed text-cream-400">
                                    Have a project, an internship or a hackathon
                                    team in mind? Send a message and I'll reply
                                    by email.
                                </p>
                                <ContactForm />
                            </div>
                            <div className="space-y-6">
                                {profile?.email && (
                                    <div>
                                        <h3 className="mb-1 text-sm text-cream-400">
                                            Email
                                        </h3>
                                        <a
                                            href={`mailto:${profile.email}`}
                                            className="break-all text-cream-100 underline-offset-4 hover:text-cream-200 hover:underline"
                                        >
                                            {profile.email}
                                        </a>
                                    </div>
                                )}
                                {socialLinks.length > 0 && (
                                    <div>
                                        <h3 className="mb-1 text-sm text-cream-400">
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

                <footer className="border-t border-night-800">
                    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-8 text-sm text-cream-400 md:px-8">
                        <p>
                            © {new Date().getFullYear()} {displayName}
                        </p>
                        <a href="#home" className="hover:text-cream-100">
                            Back to top
                        </a>
                    </div>
                </footer>
            </div>
        </>
    );
}
