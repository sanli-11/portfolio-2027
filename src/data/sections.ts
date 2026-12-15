import type {SectionMeta} from "./types.ts";

export const SECTIONS = {
    whoami: {id: "whoami", command: "whoami"},
    summary: {id: "summary", command: "cat summary.md"},
    experience: {id: "experience", command: "ls -l experience/"},
    projects: {id: "projects", command: "ls projects/"},
    skills: {id: "skills", command: "cat skills.json"},
    education: {id: "education", command: "cat education.txt"},
} as const satisfies Record<string, SectionMeta>;

export const NAV_SECTIONS: readonly SectionMeta[] = [
    SECTIONS.experience,
    SECTIONS.projects,
    SECTIONS.skills,
    SECTIONS.education,
];
