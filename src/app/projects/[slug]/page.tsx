import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAdjacentProjects, getProject, projects } from "@/data/projects";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <article className="mx-auto max-w-[1240px] px-5 pb-24 pt-10 sm:px-8 lg:px-10">
      <Link
        href="/#work"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
        Back to work
      </Link>

      <div
        className="mt-6 rounded-[20px] border border-border p-8 sm:p-12"
        style={{
          backgroundImage: `radial-gradient(circle at 15% 10%, rgba(${project.accent}, 0.24), transparent 55%), radial-gradient(circle at 90% 90%, rgba(${project.accent}, 0.12), transparent 55%)`,
        }}
      >
        <span className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
          {project.category}
        </span>
        <h1 className="mt-3 max-w-2xl text-[27px] font-medium leading-[1.2] tracking-[-0.04em] sm:text-[40px] lg:text-[50px]">
          {project.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-[1.6] text-muted sm:text-lg">
          {project.tagline}
        </p>
      </div>

      <div className="mt-12 grid gap-12 md:grid-cols-[1.6fr_1fr]">
        <div>
          <section>
            <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
              Why I built it
            </h2>
            <p className="mt-3 leading-[1.7] text-fg/90">{project.incentive}</p>
          </section>

          <section className="mt-10">
            <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
              What it does
            </h2>
            <ul className="mt-4 space-y-3">
              {project.features.map((feature) => (
                <li key={feature} className="flex gap-3 leading-[1.7] text-fg/90">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          {project.note && (
            <section className="mt-10 rounded-[20px] border border-border bg-surface p-6">
              <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
                Note
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{project.note}</p>
            </section>
          )}
        </div>

        <aside className="space-y-6 rounded-[19px] border border-border bg-surface p-6 md:sticky md:top-28 md:self-start">
          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-muted">Status</h2>
            <p className="mt-2 text-sm text-fg">{project.status}</p>
          </div>
          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-muted">Category</h2>
            <p className="mt-2 text-sm text-fg">{project.category}</p>
          </div>
          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-muted">Stack</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-border bg-surface-2 px-3 py-1 text-xs text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
          {project.links && project.links.length > 0 && (
            <div>
              <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-muted">Links</h2>
              <ul className="mt-3 space-y-2">
                {project.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-accent hover:underline"
                    >
                      {link.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      <nav className="mt-16 grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
        {prev && (
          <Link
            href={`/projects/${prev.slug}`}
            className="group rounded-[19px] border border-border bg-surface p-5 transition-colors hover:border-accent/50"
          >
            <span className="text-xs text-muted">← Previous</span>
            <p className="mt-1 font-medium group-hover:text-accent">{prev.title}</p>
          </Link>
        )}
        {next && (
          <Link
            href={`/projects/${next.slug}`}
            className="group rounded-[19px] border border-border bg-surface p-5 text-right transition-colors hover:border-accent/50 sm:col-start-2"
          >
            <span className="text-xs text-muted">Next →</span>
            <p className="mt-1 font-medium group-hover:text-accent">{next.title}</p>
          </Link>
        )}
      </nav>
    </article>
  );
}
