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
  accent: string;
  tech: string[];
  summary: string;
  incentive: string;
  features: string[];
  featured?: boolean;
  note?: string;
  links?: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: "suprecart",
    title: "SupreCart",
    tagline: "A browser-local marketplace with a buyer storefront and a seller studio.",
    category: "Marketplace",
    status: "Functional prototype",
    accent: "99, 102, 241",
    tech: ["TanStack Start", "React 19", "TypeScript", "Tailwind CSS", "Radix UI", "Vitest"],
    summary:
      "An end-to-end online marketplace that runs entirely in the browser — seeded catalog, cart and checkout, seller tools, and a hybrid recommender.",
    incentive:
      "I wanted to build a believable marketplace — the parts users actually feel, like browsing, cart, checkout, and seller tools — without waiting on real infrastructure. Keeping it browser-local let me move fast on product detail while keeping the data layer swappable for a real backend later.",
    features: [
      "Buyer storefront with a seeded catalog, product pages, cart, checkout, and account flows.",
      "Hybrid product recommendations combining content-based and item-based collaborative filtering.",
      "Seller studio for listings, orders, payouts, and store settings, plus a standalone seller portal.",
      "Buyer–seller messaging with read receipts and support and info pages.",
      "Local auth with PBKDF2-hashed passwords and hardened security headers.",
      "Unit tests covering recommendations, orders, and security behavior.",
    ],
    featured: true,
  },
  {
    slug: "eventful",
    title: "Eventful",
    tagline: "A production-shaped backend for creating events and selling and scanning tickets.",
    category: "Ticketing platform",
    status: "Backend complete · work in progress",
    accent: "16, 185, 129",
    tech: ["Node.js", "TypeScript", "Express", "MongoDB", "Redis", "JWT", "Paystack", "Jest"],
    summary:
      "A ticketing API with role-based auth, payments, QR ticket scanning, reminders, and analytics — built with production conventions in mind.",
    incentive:
      "This was my AltSchool capstone, and I treated it as a reason to build something closer to real production: auth with refresh tokens, payments, QR scanning, cron jobs, caching, and tests. The goal was less demo and more 'how would this actually run.'",
    features: [
      "JWT auth with CREATOR and EVENTEE roles, refresh tokens, and rate limiting.",
      "Event creation and listing, ticket purchase, and QR generation and scanning.",
      "Paystack payments, scheduled reminders, and analytics.",
      "Domain-driven modules for auth, events, tickets, payments, QR, notifications, and users.",
      "Swagger/OpenAPI docs, a Postman collection, and unit and integration tests.",
    ],
    featured: true,
  },
  {
    slug: "agent-orchestrator",
    title: "Local Agent Orchestrator",
    tagline: "A self-hosted control center to run and manage AI coding agents from your phone.",
    category: "AI tooling",
    status: "Complete",
    accent: "168, 85, 247",
    tech: ["Python", "Flask", "SQLite", "Telegram Bot API", "croniter", "Ruff", "mypy"],
    summary:
      "A local control center that queues tasks for AI coding agents and lets you drive them from Telegram or a mobile web dashboard.",
    incentive:
      "I work across several coding agents and wanted to run them on my own machine without a cloud account, then check on them from my phone. So I built the missing control layer: a queue, a worker, and a remote dashboard.",
    features: [
      "Task queue and worker that dispatches to shell, Python, Claude Code, Codex, and OpenCode agents.",
      "Natural-language Telegram control plus explicit commands for tasks, status, and sessions.",
      "Mobile-friendly Flask dashboard for tasks, schedules, agents, and an audit log.",
      "Cron schedules, live status updates, session continuation, and notifications.",
      "Agent capability checks and security defaults like secret deny-lists and sandboxing.",
    ],
    note: "Built on top of an existing open-source project, with my own features and hardening added on top. Credit to the original authors.",
    featured: true,
  },
  {
    slug: "secondecwa-church",
    title: "Second ECWA Church",
    tagline: "A complete church website for sermons, events, giving, and community.",
    category: "Organization site",
    status: "Full-stack build",
    accent: "245, 158, 11",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "shadcn/ui", "TanStack Query"],
    summary:
      "A multi-page church site with sermons, events, ministries, online giving, galleries, and a Supabase-backed admin area.",
    incentive:
      "A church community needed a real online home — not just an about page, but a place for sermons, events, giving, prayer requests, and volunteers. I built the full experience, including the backend functions and admin tools, so staff could keep it updated without touching code.",
    features: [
      "Pages for home, about, sermons, events, ministries, videos, gallery, giving, contact, and admin.",
      "Donation widget, newsletter signup, and YouTube live integration.",
      "Supabase edge functions for contact, event registration, prayer requests, volunteers, and uploads.",
      "Admin dashboard for content and photo management.",
      "Responsive, accessible layout built on shadcn and Radix components.",
    ],
    featured: true,
  },
  {
    slug: "restaurant-chatbot",
    title: "Restaurant Chatbot",
    tagline: "A rule-based chatbot for placing and managing a restaurant order over chat.",
    category: "Conversational app",
    status: "Functional demo",
    accent: "239, 68, 68",
    tech: ["Node.js", "Express", "express-session", "Vanilla JS"],
    summary:
      "A small web chat app that walks a customer through a menu and manages their order session end to end.",
    incentive:
      "I wanted to explore conversational ordering: how far could a simple, predictable flow take a user without a real payment backend? The bot handles the full order lifecycle in chat, with payments left as a clear next step.",
    features: [
      "Numeric menu ordering: add items, view the current order, and cancel.",
      "Session-based cart that persists across messages.",
      "Order history and a simple checkout flow.",
      "Minimal browser chat UI talking to an Express backend.",
    ],
  },
  {
    slug: "suprecart-download",
    title: "SupreCart Download Page",
    tagline: "A lightweight landing page for students to download the SupreCart app.",
    category: "Landing page",
    status: "Complete",
    accent: "59, 130, 246",
    tech: ["HTML", "CSS", "JavaScript", "Cloudflare Pages"],
    summary:
      "A fast, dependency-free landing page that distributes the SupreCart app and turns shop links into app deep links.",
    incentive:
      "SupreCart needed a simple front door: a page that tells students what the app is, links to the stores and community, and makes shared shop links open straight in the app. I kept it dependency-free so it loads instantly anywhere.",
    features: [
      "Shows app version, size, and Play Store, App Store, and community links.",
      "Deep links that open the app via a custom scheme or Android intent.",
      "A single config object for updating app details.",
    ],
  },
  {
    slug: "ai-chatbot",
    title: "AI Chatbot (CLI)",
    tagline: "A minimal terminal chatbot powered by GPT-4o-mini.",
    category: "AI tool",
    status: "Complete demo",
    accent: "34, 211, 238",
    tech: ["Node.js", "OpenAI SDK", "readline", "dotenv"],
    summary:
      "A small command-line app for chatting with an LLM in the terminal — my first hands-on LLM integration.",
    incentive:
      "I wanted to understand what integrating an LLM actually involves before building anything bigger. Starting with the smallest possible surface — a terminal loop — made the essentials concrete: API keys, message shapes, and error handling.",
    features: [
      "Interactive chat loop in the terminal; type exit to quit.",
      "Sends conversation context to GPT-4o-mini with a system prompt.",
      "Loads the API key from environment variables and reports errors cleanly.",
    ],
  },
  {
    slug: "corecart",
    title: "Corecart",
    tagline: "A front-end storefront concept for tech gadgets and electronics.",
    category: "Front-end concept",
    status: "Work in progress",
    accent: "244, 114, 182",
    tech: ["React", "React Router", "Redux Toolkit", "Tailwind CSS", "Headless UI"],
    summary:
      "An early e-commerce UI exploration: hero, categories, featured products, and testimonials in a component-driven layout.",
    incentive:
      "An earlier attempt at e-commerce, focused on building a modern, reusable storefront UI. It taught me a lot about layout and component structure — and where a mockup needs real state to go further.",
    features: [
      "Home page with hero and search, categories, top sellers, new arrivals, and testimonials.",
      "Shared header and footer, category dropdown, About and Contact pages.",
      "Component-driven structure built for reuse.",
    ],
  },
  {
    slug: "blog-api",
    title: "Blog API",
    tagline: "A blog REST API with auth, drafts, pagination, and read tracking.",
    category: "Backend API",
    status: "Work in progress",
    accent: "132, 204, 22",
    tech: ["Node.js", "Express", "MongoDB", "Mongoose", "JWT", "Jest"],
    summary:
      "A spec-driven blog API: JWT auth, owner-only editing, draft and publish states, search, and reading-time estimates.",
    incentive:
      "Built for an AltSchool exam to a written spec. It was a good exercise in turning requirements into a clean API: ownership rules, publish states, and the small details like reading time and read counts that make an API feel finished.",
    features: [
      "Signup and login with JWT and hashed passwords.",
      "Blog CRUD with owner-only edit and delete, plus draft and published states.",
      "Pagination, search and sort, reading-time estimate, and read-count tracking.",
      "Automated tests covering the core flows.",
    ],
  },
  {
    slug: "personal-website",
    title: "Personal Website v1",
    tagline: "Where I started: a hand-built site to introduce myself as a developer.",
    category: "Personal site",
    status: "Complete",
    accent: "148, 163, 184",
    tech: ["HTML", "CSS", "JavaScript"],
    summary:
      "A multi-page personal site — home, about, and contact — built from scratch in plain HTML, CSS, and JS.",
    incentive:
      "My first real shot at presenting myself online. Building it by hand, without a framework, taught me fundamentals I still rely on: layout, responsive design, and the discipline of shipping.",
    features: [
      "Home page with an intro and headshot, plus About and Contact pages.",
      "Responsive shared styling and a mobile nav.",
      "A small contact form with browser-side feedback.",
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
