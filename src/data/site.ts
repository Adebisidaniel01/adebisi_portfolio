export const site = {
  name: "Daniel Adebisi",
  firstName: "daniel",
  initials: "D.A",
  role: "Full-stack Web Developer",
  location: "Nigeria",
  availability: "Available for freelance work",
  currently: "Director of Operations at SupreCart",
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
    { label: "Instagram", href: "https://www.instagram.com/daniel_adebisi_" },
  ],
  experience: [
    {
      role: "Director of Operations",
      company: "SupreCart",
      period: "Present",
      description:
        "Leading operations for SupreCart, a campus-focused shopping platform for UNILORIN students. Working across seller onboarding, order workflows, product development, and the technical implementation that powers buying and selling on the platform.",
      highlights: [
        "Direct day-to-day operations across seller onboarding, order workflows, and platform activities.",
        "Coordinate between product, technical, and campus teams to keep buying and selling running smoothly.",
        "Contribute to product development and the technical implementation of the platform.",
        "Use feedback from students and sellers to refine processes and platform features.",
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

export const documents = {
  transcript: {
    label: "AltSchool Transcript",
    shortLabel: "View result",
    href: "/AltSchool_Transcript.pdf",
  },
  certificate: {
    label: "AltSchool Certificate",
    shortLabel: "View certificate",
    href: "/AltSchool_Certificate.pdf",
  },
};

export const results = [
  {
    label: "Result 1",
    href: "/results/result-1.jpeg",
  },
  {
    label: "Result 2",
    href: "/results/result-2.jpeg",
  },
  {
    label: "Result 3",
    href: "/results/result-3.jpeg",
  },
];

export const education = [
  {
    school: "AltSchool Africa",
    qualification: "Diploma in Backend Engineering",
    period: "2024 – 2026",
  },
  {
    school: "University of Ilorin",
    qualification: "B.Sc. Computer Science",
    period: "2025 – 2029",
  },
];

export type Site = typeof site;
