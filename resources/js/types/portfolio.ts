export type Profile = {
    id: number;
    name: string;
    headline: string | null;
    location: string | null;
    email: string | null;
    intro: string | null;
    about: string | null;
    about_html: string | null;
    interests: string[] | null;
    avatar_url: string | null;
    resume_url: string | null;
};

export type SocialLink = {
    id: number;
    platform: string;
    url: string;
    sort_order?: number;
};

export type Skill = {
    id: number;
    skill_category_id: number;
    name: string;
    level: 'beginner' | 'intermediate' | 'expert';
    sort_order?: number;
};

export type Certificate = {
    id: number;
    title: string;
    issuer: string;
    issued_at: string | null;
    credential_url: string | null;
    image_url: string | null;
    sort_order: number;
};

export type SkillCategory = {
    id: number;
    name: string;
    sort_order?: number;
    skills: Skill[];
};

export type ExperienceType = 'work' | 'internship' | 'activity';

export type Experience = {
    id: number;
    type: ExperienceType;
    title: string;
    organization: string;
    location: string | null;
    start_date: string;
    end_date: string | null;
    description: string | null;
    description_html: string | null;
    sort_order: number;
};

export type Project = {
    id: number;
    title: string;
    description: string;
    description_html: string | null;
    technologies: string[] | null;
    image_url: string | null;
    github_url: string | null;
    demo_url: string | null;
    is_featured: boolean;
    sort_order: number;
};

export type CompetitionType = 'hackathon' | 'competition' | 'event';

export type Competition = {
    id: number;
    type: CompetitionType;
    name: string;
    organizer: string | null;
    location: string | null;
    event_date: string | null;
    role: string | null;
    achievement: string | null;
    description: string | null;
    description_html: string | null;
    image_url: string | null;
    url: string | null;
    sort_order: number;
};

export type GithubRepository = {
    id: number;
    name: string;
    full_name?: string;
    description: string | null;
    language: string | null;
    topics: string[] | null;
    stars: number;
    forks: number;
    html_url: string;
    homepage: string | null;
    is_fork?: boolean;
    is_archived?: boolean;
    pushed_at?: string | null;
    synced_at?: string | null;
    is_visible?: boolean;
    custom_title: string | null;
    custom_description: string | null;
    custom_description_html?: string | null;
    notes: string | null;
    sort_order?: number;
};

export type ContactMessage = {
    id: number;
    name: string;
    email: string;
    subject: string | null;
    message?: string;
    read_at: string | null;
    created_at: string;
};

export type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    total: number;
    prev_page_url: string | null;
    next_page_url: string | null;
};
