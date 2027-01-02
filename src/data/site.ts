export const site = {
  name: "Daniel Adebisi",
  firstName: "daniel",
  initials: "D.A",
  role: "Full-stack Web Developer",
  location: "Nigeria",
  availability: "Available for freelance work",
  currently: "Co-building SupreCart",
  email: "adebisidaniel017@gmail.com",
  phone: "+234 708 778 5522",
  phoneHref: "tel:+2347087785522",
  resumeUrl: "/Adebisi_Resume.pdf",
  tagline:
    "Full-stack web developer based in Nigeria. I build software to solve real problems - from clean interfaces and APIs to systems that handle real users, data, and workflows.",
  about: [
    "I'm a full-stack web developer based in Nigeria, focused on building clean, reliable products from concept to launch. I enjoy turning real problems into practical digital experiences that feel clear, useful, and well-crafted.",
    "My work spans frontend and backend development, from polished user interfaces to the APIs and systems behind them. I'm currently available for freelance projects and collaborations.",
  ],
  techStack: [
    "TypeScript",
    "JavaScript (ES6+)",
    "React.js",
    "Next.js",
    "Node.js",
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/Adebisidaniel01" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/daniel-adebisi-23663a2a0" },
    { label: "X", href: "https://x.com/adebisidaniel01" },
  ],
  experience: [
    {
      role: "Co-Founder & Developer",
      company: "SupreCart",
      period: "Present",
      description:
        "Co-building SupreCart, a campus-focused shopping platform for UNILORIN students. Working across product development, platform features, seller onboarding, and the technical implementation that powers buying and selling on the platform.",
      highlights: [
        "Co-founded the startup and lead its technical side as CTO.",
        "Build and deploy backend services in Node.js and MongoDB, structured to scale and stay easy to maintain.",
        "Design and maintain RESTful APIs with a focus on reliability and clean architecture.",
        "Work with the team on requirements and code reviews through Git and GitHub workflows.",
      ],
    },
    {
      role: "Developer",
      company: "Nelbion Technologies",
      period: "Present",
      description:
        "Building the company web platform through a GitHub-based workflow, contributing to product implementation within the founding-team development process.",
      highlights: [
        "Build and ship features for the company web platform through a GitHub-based workflow.",
        "Contribute to product implementation alongside the founding team.",
      ],
    },
    {
      role: "Software Engineering",
      company: "AltSchool Africa",
      period: "Training",
      description:
        "Project-based engineering work spanning backend APIs, event ticketing, authentication, payments, and automated testing.",
      highlights: [
        "Built backend APIs, authentication, payments, and ticketing systems.",
        "Practiced testing, documentation, and production-style backend architecture.",
      ],
    },
  ],
  skills: [
    {
      group: "Frontend",
      items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
    },
    {
      group: "Backend",
      items: ["Node.js", "Express", "MongoDB", "Redis", "REST APIs", "Supabase"],
    },
    {
      group: "Cloud & Tools",
      items: ["Vercel", "Render", "AWS", "Git", "Postman", "Vitest / Jest"],
    },
    {
      group: "AI & Automation",
      items: ["OpenAI API", "Claude Code", "Codex", "Agent orchestration"],
    },
  ],
};

export type Site = typeof site;
