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
    <article className="mx-auto max-w-5xl px-6 pb-24 pt-10">
      <Link
        href="/#work"
        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
      >
        <span aria-hidden="true">←</span> Back to work
      </Link>

      <div
        className="mt-6 rounded-3xl border border-border p-8 sm:p-12"
        style={{
          backgroundImage: `radial-gradient(circle at 15% 10%, rgba(${project.accent}, 0.28), transparent 55%), radial-gradient(circle at 90% 90%, rgba(${project.accent}, 0.14), transparent 55%)`,
        }}
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          {project.category}
        </span>
        <h1 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{project.tagline}</p>
      </div>

      <div className="mt-12 grid gap-12 md:grid-cols-[1.6fr_1fr]">
        <div>
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">
              Why I built it
            </h2>
            <p className="mt-3 leading-relaxed text-fg/90">{project.incentive}</p>
          </section>

          <section className="mt-10">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">
              What it does
            </h2>
            <ul className="mt-4 space-y-3">
              {project.features.map((feature) => (
                <li key={feature} className="flex gap-3 leading-relaxed text-fg/90">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          {project.note && (
            <section className="mt-10 rounded-2xl border border-border bg-surface-2 p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">
                Note
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{project.note}</p>
            </section>
          )}
        </div>

        <aside className="space-y-8 md:sticky md:top-24 md:self-start">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Status</h2>
            <p className="mt-2 text-sm text-fg">{project.status}</p>
          </div>
          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Category</h2>
            <p className="mt-2 text-sm text-fg">{project.category}</p>
          </div>
          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Stack</h2>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-border bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
          {project.links && project.links.length > 0 && (
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Links</h2>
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
            className="group rounded-2xl border border-border p-5 transition-colors hover:border-accent/50"
          >
            <span className="font-mono text-xs text-muted">← Previous</span>
            <p className="mt-1 font-medium group-hover:text-accent">{prev.title}</p>
          </Link>
        )}
        {next && (
          <Link
            href={`/projects/${next.slug}`}
            className="group rounded-2xl border border-border p-5 text-right transition-colors hover:border-accent/50 sm:col-start-2"
          >
            <span className="font-mono text-xs text-muted">Next →</span>
            <p className="mt-1 font-medium group-hover:text-accent">{next.title}</p>
          </Link>
        )}
      </nav>
    </article>
  );
}
