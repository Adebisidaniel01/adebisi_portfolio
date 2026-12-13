export const site = {
  name: "Daniel Adebisi",
  initials: "DA",
  role: "Full-stack Web Developer",
  location: "Ilorin, Nigeria",
  availability: "Open to new opportunities",
  email: "you@example.com",
  tagline:
    "I design and build web products end to end — from the interface people touch to the backend that makes it work.",
  intro:
    "I'm a full-stack web developer who learns by building. I like taking an idea from a rough sketch to a working product: shaping the interface, wiring up the backend, and sweating the details until it feels real.",
  about: [
    "Most of what I know came from building things and shipping them — marketplaces, ticketing backends, church platforms, chatbots, and lately developer tooling around AI agents. Each project started with a question I wanted to answer or a problem I wanted to feel solved.",
    "I care about the parts users actually experience — clear flows, honest error states, and interfaces that stay out of the way. Under the hood I'm equally at home with React and TypeScript on the front end and Node, Python, and databases on the back.",
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/your-username" },
    { label: "LinkedIn", href: "https://linkedin.com/in/your-username" },
    { label: "X", href: "https://x.com/your-username" },
  ],
  skills: [
    {
      group: "Frontend",
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "TanStack Router"],
    },
    {
      group: "Backend",
      items: ["Node.js", "Express", "Python", "REST APIs", "MongoDB", "SQLite"],
    },
    {
      group: "AI & Automation",
      items: ["OpenAI API", "Claude Code", "Codex", "Agent orchestration"],
    },
    {
      group: "Tooling & Practice",
      items: ["Git", "Vite", "Supabase", "Vitest / Jest", "Swagger"],
    },
  ],
};

export type Site = typeof site;
