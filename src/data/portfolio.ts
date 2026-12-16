import type {PortfolioConfig} from "./types.ts";

export const portfolio = {
    identity: {
        name: "Hassan Ali",
        handle: "hassanali",
        role: "Fullstack Developer",
        tagline: "I build apps, from the database to the screen.",
        summary:
            "I'm a fullstack developer. I've planned, designed, built, tested and shipped software, and I like working on both the database and the interface. I try to write code that the next person can change without dread.",
        tags: ["fullstack", "react", "svelte", "next.js", "node.js", "hono", "typescript"],
    },
    contact: {
        location: "Islamabad, Pakistan",
        links: [
            {label: "email", href: "mailto:sanli.has11@gmail.com", icon: "hugeicons:mail-01"},
            {label: "phone", href: "tel:+923098193206", icon: "hugeicons:call"},
            {label: "github", href: "https://github.com/sanli-11", icon: "hugeicons:github"},
        ],
    },
    experience: [
        {
            company: "Cashout Kingz",
            location: "Remote",
            role: "Lead developer",
            start: "Nov 2025",
            end: "Sep 2026",
            highlights: [
                "Led the build of a content management system and a reward system in React and Hono.",
                "Helped the team with architecture and delivery, and built full-stack features on both sides, including content authoring and reward logic.",
            ],
        },
        {
            company: "11ven Tech Yards",
            location: "Islamabad, Pakistan",
            role: "Lead developer",
            start: "Aug 2023",
            end: "Nov 2025",
            highlights: [
                "Ran projects from planning to delivery and guided the developers on architecture, code quality and sprint priorities.",
                "Designed and built features across several frontends and backend APIs.",
                "Acted as the main technical contact for stakeholders and turned what they needed into scoped work.",
            ],
        },
        {
            company: "Punjab Public Service Commission",
            location: "Lahore, Pakistan",
            role: "App developer",
            start: "Mar 2023",
            end: "Jul 2023",
            highlights: [
                "Built an internal data management tool on my own: React interface, Node.js API and SQLite database.",
                "Deployed it, set up access control and updated it based on what users told me.",
            ],
        },
    ],
    projects: [
        {
            name: "Play4Perks",
            role: "Lead developer, Designer",
            stack: ["React", "React Router", "Node.js", "PostgreSQL"],
            url: "https://play4perks.com",
            start: "Nov 2025",
            end: "Sep 2026",
            description:
                "A private platform for a closed group of online game players, combining a reward system, a CMS, and a player information system.",
        },
        {
            name: "Tradeity",
            role: "Fullstack developer",
            stack: ["React", "Hono", "D1", "Prisma"],
            url: "https://tradeity.vercel.app",
            start: "Oct 2026",
            end: "Nov 2026",
            description:
                "A trading app that follows live market data and runs bots that trade your strategies for you.",
        },
    ],
    skills: [
        {
            label: "frontend",
            items: ["JavaScript", "TypeScript", "React", "Svelte", "CSS", "Tailwind CSS", "Styled Components", "Motion", "A11Y"]
        },
        {label: "fullstack", items: ["Next.js", "SvelteKit"]},
        {label: "backend", items: ["Node.js", "Express.js", "Nest.js", "Go", "Hono", "Zod", "BetterAuth", "Clerk"]},
        {
            label: "database",
            items: ["SQL", "SQLite", "PostgreSQL", "MongoDB", "Cloudflare D1", "Supabase", "Firebase Firestore", "Redis", "Prisma", "Drizzle"]
        },
        {label: "tooling", items: ["Claude Code", "Cursor", "Git", "PNPM", "Jest", "Vite", "Docker", "Prettier"]},
        {label: "mobile", items: ["Flutter"]},
    ],
    education: [
        {
            school: "BUITEMS",
            degree: "Bachelor of Computer Science",
            gpa: "3.9",
            start: "Sep 2019",
            end: "Sep 2023",
        },
    ],
    interests: [
        "Making interfaces that work for people using a keyboard or screen reader.",
        "Finding what slows an app down, fixing it, and then measuring again.",
        "Improving development environments so that setting up and shipping feels less painful.",
        "Building small automations for repetitive tasks I'd rather not do by hand.",
        "Simplifying code and project structures until they're easy to follow and change.",
        "Learning how systems work underneath the libraries and frameworks I use daily.",
        "Reworking algorithms into simpler steps that are easier to read and test.",
        "Improving data structures so the code around them becomes simpler and faster."
    ],
} as const satisfies PortfolioConfig;
