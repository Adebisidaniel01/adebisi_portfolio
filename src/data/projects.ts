export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  status: string;
  role: string;
  accent: string;
  tech: string[];
  summary: string;
  incentive: string;
  highlights: string[];
  features: string[];
  featured?: boolean;
  note?: string;
  links?: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: "suprecart",
    title: "SupreCart",
    tagline: "Campus-focused shopping platform making buying and selling easier for students.",
    category: "Marketplace / Startup",
    status: "Live",
    role: "Director of Operations",
    accent: "99, 102, 241",
    tech: ["React", "TypeScript", "Node.js", "Operations", "Product Strategy", "Marketplace UX"],
    summary:
      "A campus-focused shopping platform built to make buying and selling easier, with a safer, more trusted flow for buyers and sellers.",
    incentive:
      "SupreCart started from a real campus problem: buying and selling often depended on trust and guesswork. As Director of Operations, I work across operations, product decisions, and the platform so students could discover products, place orders, and trade with more confidence.",
    highlights: [
      "Lead day-to-day operations for a campus marketplace serving UNILORIN students.",
      "Oversee seller onboarding, order workflows, and coordination across the platform.",
      "Work with the team on product decisions and technical implementation.",
    ],
    features: [
      "Campus marketplace experience designed around trusted buyer-seller transactions.",
      "Buyer flow for discovering products, placing orders, and tracking delivery.",
      "Seller-facing flow for listing products and reaching more student customers.",
      "Product decisions shaped by real user feedback, onboarding, and iteration.",
      "Built with a focus on simplicity to reduce friction and mistakes for students.",
    ],
    links: [
      { label: "Website", href: "https://suprecart.com.ng" },
      { label: "Demo", href: "https://supre-cart.vercel.app" },
      { label: "Source code", href: "https://github.com/Adebisidaniel01/SupreCart" },
    ],
    featured: true,
  },
  {
    slug: "secondecwa-church",
    title: "Second ECWA Church",
    tagline: "A complete church website for sermons, events, giving, and community.",
    category: "Organization site",
    status: "Live",
    role: "Full-stack Developer",
    accent: "245, 158, 11",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "shadcn/ui", "TanStack Query"],
    summary:
      "A multi-page church site with sermons, events, ministries, online giving, galleries, and a Supabase-backed admin area.",
    incentive:
      "A church community needed a real online home - not just an about page, but a place for sermons, events, giving, prayer requests, and volunteers. I built the full experience, including backend functions and admin tools, so staff could keep it updated without touching code.",
    highlights: [
      "Built a full multi-page site plus an admin area for staff updates.",
      "Wrote Supabase edge functions for forms, registrations, and file uploads.",
      "Responsive, accessible UI built on shadcn and Radix components.",
    ],
    features: [
      "Pages for home, about, sermons, events, ministries, videos, gallery, giving, contact, and admin.",
      "Donation widget, newsletter signup, and YouTube live integration.",
      "Supabase edge functions for contact, event registration, prayer requests, volunteers, and uploads.",
      "Admin dashboard for content and photo management.",
      "Responsive, accessible layout built on shadcn and Radix components.",
    ],
    links: [
      { label: "Live site", href: "https://secondecwa-church.vercel.app" },
      { label: "Source code", href: "https://github.com/Adebisidaniel01/secondecwa-church" },
    ],
    featured: true,
  },
  {
    slug: "the-place-redux",
    title: "The Place Restaurant",
    tagline: "A modern restaurant web app with ordering, cart, and staff order management.",
    category: "Web app",
    status: "Complete",
    role: "Frontend Developer",
    accent: "239, 68, 68",
    tech: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Framer Motion"],
    summary:
      "A modern restaurant website for The Place - responsive ordering experience with cart, bank-transfer payment flow, and a staff dashboard for managing orders.",
    incentive:
      "I wanted to build a polished, real-feeling restaurant experience: browse a menu, place an order, and give staff a simple way to track and confirm payments. It was a good exercise in product UI, state, and end-to-end flow.",
    highlights: [
      "End-to-end ordering flow from menu browsing to cart and checkout.",
      "Bank-transfer payment flow with email receipts.",
      "Staff dashboard for tracking orders and confirming payments.",
    ],
    features: [
      "Responsive menu browsing and online ordering with cart functionality.",
      "Bank transfer payment integration and email receipt flow.",
      "Staff dashboard for order management and payment confirmation.",
      "Real-time order updates and clean, animated UI.",
      "Component-driven structure with reusable UI primitives.",
    ],
    links: [
      { label: "Source code", href: "https://github.com/Adebisidaniel01/the-place-redux" },
    ],
    featured: true,
  },
  {
    slug: "restaurant-chatbot",
    title: "Restaurant Chatbot",
    tagline: "A rule-based chatbot for placing and managing a restaurant order over chat.",
    category: "Conversational app",
    status: "Functional demo",
    role: "Developer",
    accent: "16, 185, 129",
    tech: ["Node.js", "Express", "express-session", "JavaScript"],
    summary:
      "A small web chat app that walks a customer through a menu and manages their order session end to end.",
    incentive:
      "I wanted to explore conversational ordering: how far could a simple, predictable flow take a user without a real payment backend? The bot handles the full order lifecycle in chat, with payments left as a clear next step.",
    highlights: [
      "Full order lifecycle handled inside a predictable chat flow.",
      "Session-based cart persists across messages.",
      "Express backend with a minimal browser chat UI.",
    ],
    features: [
      "Numeric menu ordering: add items, view the current order, and cancel.",
      "Session-based cart that persists across messages.",
      "Order history and a simple checkout flow.",
      "Minimal browser chat UI talking to an Express backend.",
    ],
    links: [
      { label: "Source code", href: "https://github.com/Adebisidaniel01/AltSchool-restaurant-chatbot" },
    ],
    featured: true,
  },
  {
    slug: "agent-orchestrator",
    title: "Local Agent Orchestrator",
    tagline: "A self-hosted control center to run and manage AI coding agents from your phone.",
    category: "AI tooling",
    status: "Complete",
    role: "Developer & Maintainer",
    accent: "168, 85, 247",
    tech: ["Flask", "SQLite", "Telegram Bot API", "croniter"],
    summary:
      "A local control center that queues tasks for AI coding agents and lets you drive them from Telegram or a mobile web dashboard.",
    incentive:
      "I work across several coding agents and wanted to run them on my own machine without a cloud account, then check on them from my phone. So I built the missing control layer: a queue, a worker, and a remote dashboard.",
    highlights: [
      "Task queue and worker dispatching to shell, Claude Code, Codex, and OpenCode agents.",
      "Remote control via Telegram commands and a mobile-friendly Flask dashboard.",
      "Cron schedules, session continuation, and secret deny-lists for safer runs.",
    ],
    features: [
      "Task queue and worker that dispatches to shell, Claude Code, Codex, and OpenCode agents.",
      "Natural-language Telegram control plus explicit commands for tasks, status, and sessions.",
      "Mobile-friendly Flask dashboard for tasks, schedules, agents, and an audit log.",
      "Cron schedules, live status updates, session continuation, and notifications.",
      "Agent capability checks and security defaults like secret deny-lists and sandboxing.",
    ],
    note: "Built on top of an existing open-source project, with my own features and hardening added. Credit to the original authors.",
  },
  {
    slug: "eventful",
    title: "Eventful",
    tagline: "A production-shaped backend for creating events and selling and scanning tickets.",
    category: "Ticketing platform",
    status: "Backend complete",
    role: "Backend Developer",
    accent: "14, 165, 233",
    tech: ["Node.js", "TypeScript", "Express", "MongoDB", "Redis", "JWT", "Paystack", "Jest"],
    summary:
      "A ticketing API with role-based auth, payments, QR ticket scanning, reminders, and analytics - built with production conventions in mind.",
    incentive:
      "This was my AltSchool capstone, and I treated it as a reason to build something closer to real production: auth with refresh tokens, payments, QR scanning, cron jobs, caching, and tests. The goal was less demo and more 'how would this actually run.'",
    highlights: [
      "AltSchool capstone built around production-style backend conventions.",
      "Role-based auth, Paystack payments, QR ticket generation and scanning.",
      "Documented with Swagger/OpenAPI and covered by automated tests.",
    ],
    features: [
      "JWT auth with creator and attendee roles, refresh tokens, and rate limiting.",
      "Event creation and listing, ticket purchase, and QR generation and scanning.",
      "Paystack payments, scheduled reminders, and analytics.",
      "Domain-driven modules for auth, events, tickets, payments, QR, notifications, and users.",
      "Swagger/OpenAPI docs, a Postman collection, and unit and integration tests.",
    ],
  },
  {
    slug: "blog-api",
    title: "Blog API",
    tagline: "A blog REST API with auth, drafts, pagination, and read tracking.",
    category: "Backend API",
    status: "Complete",
    role: "Backend Developer",
    accent: "132, 204, 22",
    tech: ["Node.js", "Express", "MongoDB", "Mongoose", "JWT", "Jest"],
    summary:
      "A spec-driven blog API: JWT auth, owner-only editing, draft and publish states, search, and reading-time estimates.",
    incentive:
      "Built for an AltSchool exam to a written spec. It was a good exercise in turning requirements into a clean API: ownership rules, publish states, and the small details like reading time and read counts that make an API feel finished.",
    highlights: [
      "Built to a written spec with ownership rules and publish states.",
      "Pagination, search and sort, reading-time estimates, and read counts.",
      "Automated tests covering the core API flows.",
    ],
    features: [
      "Signup and login with JWT and hashed passwords.",
      "Blog CRUD with owner-only edit and delete, plus draft and published states.",
      "Pagination, search and sort, reading-time estimate, and read-count tracking.",
      "Automated tests covering the core flows.",
    ],
  },
  {
    slug: "ai-chatbot",
    title: "AI Chatbot (CLI)",
    tagline: "A minimal terminal chatbot powered by GPT-4o-mini.",
    category: "AI tool",
    status: "Complete",
    role: "Developer",
    accent: "34, 211, 238",
    tech: ["Node.js", "OpenAI SDK", "readline", "dotenv"],
    summary:
      "A small command-line app for chatting with an LLM in the terminal - my first hands-on LLM integration.",
    incentive:
      "I wanted to understand what integrating an LLM actually involves before building anything bigger. Starting with the smallest possible surface - a terminal loop - made the essentials concrete: API keys, message shapes, and error handling.",
    highlights: [
      "Interactive terminal conversation loop backed by GPT-4o-mini.",
      "Environment-based API key loading with clean error handling.",
    ],
    features: [
      "Interactive chat loop in the terminal; type exit to quit.",
      "Sends conversation context to GPT-4o-mini with a system prompt.",
      "Loads the API key from environment variables and reports errors cleanly.",
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { prev: undefined, next: undefined };
  return {
    prev: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
}
