import Link from "next/link";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-black/5"
    >
      <div
        className="relative h-40 border-b border-border"
        style={{
          backgroundImage: `radial-gradient(circle at 18% 12%, rgba(${project.accent}, 0.32), transparent 58%), radial-gradient(circle at 92% 92%, rgba(${project.accent}, 0.16), transparent 55%)`,
        }}
      >
        <div className="absolute inset-0 flex items-end justify-between p-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            {project.category}
          </span>
          <span className="font-mono text-3xl font-semibold text-fg/10 transition-colors group-hover:text-fg/20">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{project.tagline}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-border bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-1.5 text-sm font-medium text-accent">
          Read case study
          <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
            →
          </span>
        </div>
      </div>
    </Link>
  );
}
