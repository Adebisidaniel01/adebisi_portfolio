import Link from "next/link";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-[20px] border border-border bg-surface transition-transform duration-300 hover:-translate-y-1"
    >
      <div
        className="relative m-2 h-48 overflow-hidden rounded-[16px] border border-border/70 sm:h-56"
        style={{
          backgroundImage: `radial-gradient(circle at 16% 14%, rgba(${project.accent}, 0.34), transparent 58%), radial-gradient(circle at 92% 92%, rgba(${project.accent}, 0.16), transparent 55%)`,
        }}
      >
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
          <span className="text-xs font-medium text-fg/70">{project.category}</span>
          <span className="text-xs font-medium text-fg/50">{project.status}</span>
        </div>
        <span className="absolute bottom-3 right-5 text-4xl font-medium tracking-tight text-fg/10 transition-colors group-hover:text-fg/20">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-medium tracking-[-0.03em]">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.tagline}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-border bg-surface-2 px-3 py-1 text-xs text-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent">
          Read case study
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
