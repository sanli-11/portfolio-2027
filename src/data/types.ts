export type SectionId =
    | "whoami"
    | "summary"
    | "experience"
    | "projects"
    | "skills"
    | "education"
    | "interests";

export interface Identity {
    name: string;
    handle: string;
    role: string;
    tagline: string;
    summary: string;
    tags: string[];
}

export interface ContactLink {
    label: string;
    href: string;
    icon: string;
}

export interface Contact {
    location: string;
    links: ContactLink[];
}

export interface Experience {
    company: string;
    location: string;
    role: string;
    start: string;
    end: string | null;
    highlights: string[];
}

export interface Project {
    name: string;
    role: string;
    stack: string[];
    url: string;
    start: string;
    end: string;
    description: string;
}

export interface SkillGroup {
    label: string;
    items: string[];
}

export interface Education {
    school: string;
    degree: string;
    gpa: string;
    start: string;
    end: string;
}

export interface PortfolioConfig {
    identity: Identity;
    contact: Contact;
    experience: Experience[];
    projects: Project[];
    skills: SkillGroup[];
    education: Education[];
    interests: string[];
}
