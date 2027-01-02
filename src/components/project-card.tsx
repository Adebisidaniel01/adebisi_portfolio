import Link from "next/link";
import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";

function FolderIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const github = project.links?.find((l) => l.label.toLowerCase().includes("source"));
  const external = project.links?.find((l) => !l.label.toLowerCase().includes("source"));

  return (
    <article className="projects-card" style={{ "--accent": project.accent } as CSSProperties}>
      <div className="card-banner" aria-hidden="true" />
      <div className="card-body">
        <div className="card-header">
          <span className="folder-icon">
            <FolderIcon />
          </span>
          <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <div className="card-badges">
          <span className="card-badge">{project.category}</span>
          <span className={`card-badge ${project.status === "Live" ? "is-live" : ""}`}>{project.status}</span>
          {project.featured && <span className="card-badge is-live">Featured</span>}
        </div>
        <Link href={`/projects/${project.slug}`} className="card-title-link">
          <div className="card-title">{project.title}</div>
          <div className="card-desc">{project.tagline}</div>
        </Link>
        <div className="card-tech">
          {project.tech.slice(0, 4).map((tech) => (
            <span key={tech} className="card-tech-pill">{tech}</span>
          ))}
          {project.tech.length > 4 && (
            <span className="card-tech-pill">+{project.tech.length - 4}</span>
          )}
        </div>
        <div className="card-footer">
          <Link href={`/projects/${project.slug}`} className="card-case-link">
            Case study →
          </Link>
          <div className="card-links">
            {github && (
              <a href={github.href} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code`}>
                <GitHubIcon />
              </a>
            )}
            {external && (
              <a href={external.href} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live site`}>
                <ExternalIcon />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
