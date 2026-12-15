export const site = {
  name: "Daniel Adebisi",
  initials: "D.A",
  role: "Full-stack Web Developer",
  location: "Nigeria",
  availability: "Open to new opportunities",
  email: "adebisidaniel017@gmail.com",
  tagline:
    "I build software to solve real problems - from clean interfaces and APIs to systems that handle real users, data, and workflows.",
  intro:
    "I'm a software developer who learns by building. I take ideas from rough sketch to working product: shaping the interface, wiring the backend, and sweating the details until it feels real.",
  about: [
    "Most of what I know came from building and shipping - marketplaces, ticketing backends, community platforms, chatbots, and developer tooling around AI agents. Each project started with a problem I wanted to feel solved.",
    "I care about the parts people actually experience: clear flows, honest states, and interfaces that stay out of the way. Under the hood I'm comfortable across React/TypeScript on the front end and Node.js, Python, and databases on the back.",
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/Adebisidaniel01" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/daniel-adebisi-23663a2a0" },
    { label: "X", href: "https://x.com/adebisidaniel01" },
  ],
  experience: [
    {
      role: "Lead Developer",
      company: "Fasvia",
      period: "Present",
      description:
        "Contributing to a digital attendance platform built around location-based verification - GPS attendance, product development, and implementation across frontend and backend.",
    },
    {
      role: "Developer",
      company: "Nelbion Technologies",
      period: "Present",
      description:
        "Building the company web platform through a GitHub-based workflow, contributing to product implementation within the founding-team development process.",
    },
    {
      role: "Software Engineering",
      company: "AltSchool Africa",
      period: "Training",
      description:
        "Project-based engineering work spanning backend APIs, event ticketing, authentication, payments, and automated testing.",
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
