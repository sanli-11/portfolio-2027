import type {PortfolioConfig} from "./types.ts";

export const portfolio = {
    identity: {
        name: "Hassan Ali",
        handle: "hassanali",
        role: "Fullstack Developer",
        tagline: "Building apps from database to interface.",
        summary:
            "Fullstack developer with experience across all phases of development, from planning and design through building, testing, and delivery. Skilled at building applications from database to interface, with a focus on maintainable code.",
        tags: ["fullstack", "react", "svelte", "node.js", "hono", "typescript"],
    },
    contact: {
        location: "Islamabad, Pakistan",
        links: [
            {
                label: "email",
                href: "mailto:sanli.has11@gmail.com",
                icon: "hugeicons:mail-01",
            },
            {label: "phone", href: "tel:+923098193206", icon: "hugeicons:call"},
            {
                label: "github",
                href: "https://github.com/sanli-11",
                icon: "hugeicons:github",
            },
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
                "Led the development of a content management system and a reward system built with React and Hono.",
                "Guided the development team on architecture and delivery, and built full-stack features across the React frontend and Hono API, including content authoring workflows and reward logic.",
            ],
        },
        {
            company: "11ven Tech Yards",
            location: "Islamabad, Pakistan",
            role: "Lead developer",
            start: "Aug 2023",
            end: "Nov 2025",
            highlights: [
                "Led software development projects from planning through delivery, guiding a team of developers on architecture, code quality, and sprint priorities.",
                "Designed and built full-stack features across multiple frontend clients and backend APIs.",
                "Acted as the main technical point of contact for stakeholders, translating business requirements into scoped, deliverable work.",
            ],
        },
        {
            company: "Punjab Public Service Commission",
            location: "Lahore, Pakistan",
            role: "App developer",
            start: "Mar 2023",
            end: "Jul 2023",
            highlights: [
                "Built and maintained an internal data management tool as the sole developer, covering a React interface, a Node.js API, and a SQLite data layer.",
                "Handled deployment, access control, and feature updates based on direct user feedback.",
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
                "A trading platform that tracks live market data and runs automated trading bots that execute strategies on the user’s behalf, bringing market monitoring and bot-driven trading together in one application.",
        },
    ],
    skills: [
        {
            label: "frontend",
            items: [
                "JavaScript",
                "TypeScript",
                "React",
                "Svelte",
                "CSS",
                "Tailwind CSS",
                "Styled Components",
                "Motion",
                "A11Y",
            ],
        },
        {label: "fullstack", items: ["Next.js", "SvelteKit"]},
        {
            label: "backend",
            items: [
                "Node.js",
                "Express.js",
                "Nest.js",
                "Go",
                "Hono",
                "Zod",
                "BetterAuth",
                "Clerk",
            ],
        },
        {
            label: "database",
            items: [
                "SQL",
                "SQLite",
                "PostgreSQL",
                "MongoDB",
                "Cloudflare D1",
                "Supabase",
                "Firebase Firestore",
                "Redis",
                "Prisma",
                "Drizzle",
            ],
        },
        {
            label: "tooling",
            items: [
                "Claude Code",
                "Cursor",
                "Git",
                "PNPM",
                "Jest",
                "Vite",
                "Docker",
                "Prettier",
            ],
        },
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
} as const satisfies PortfolioConfig;
