import Link from "next/link";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-fg/15 hover:shadow-[0_20px_50px_-24px_rgba(0,0,0,0.25)]"
    >
      <div
        className="relative h-52 overflow-hidden border-b border-border/70 sm:h-56"
        style={{
          backgroundColor: "var(--surface-2)",
          backgroundImage: `radial-gradient(ellipse 80% 70% at 20% 10%, rgba(${project.accent}, 0.28), transparent 60%), radial-gradient(ellipse 50% 50% at 85% 90%, rgba(${project.accent}, 0.14), transparent 60%)`,
        }}
      >
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
          <span className="rounded-full border border-border/70 bg-bg/70 px-3 py-1 text-[11px] font-medium tracking-wide text-muted backdrop-blur-sm">
            {project.category}
          </span>
          <span className="font-mono text-[11px] text-muted/80">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <div className="absolute bottom-5 left-5 right-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted/90">
            {project.status}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-[1.35rem] font-semibold leading-tight tracking-[-0.02em] text-fg">
          {project.title}
        </h3>
        <p className="mt-2.5 text-[14px] leading-relaxed text-muted">{project.tagline}</p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-surface-2 px-2.5 py-1 text-[11px] font-medium text-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium text-fg">
          View project
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
