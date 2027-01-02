import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { getAdjacentProjects, getProject, projects } from "@/data/projects";
import { site } from "@/data/site";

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
    description: project.summary,
    openGraph: { title: project.title, description: project.summary },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const { prev, next } = getAdjacentProjects(slug);

  return (
    <article style={{ maxWidth: 1000, margin: "0 auto", padding: "120px 0 80px" }}>
      <Link href="/#projects" className="inline-flex items-center gap-2 font-mono text-[14px] text-green-bright hover:underline">
        <span>←</span> Back to projects
      </Link>

      <header className="case-hero mt-8" style={{ "--accent": project.accent } as CSSProperties}>
        <div className="case-hero-top">
          <div className="case-badges">
            <span className="card-badge">{project.category}</span>
            <span className={`card-badge ${project.status === "Live" ? "is-live" : ""}`}>{project.status}</span>
            {project.featured && <span className="card-badge is-live">Featured</span>}
          </div>
          <span className="font-mono text-[13px] text-light-slate">{project.role}</span>
        </div>
        <h1 className="case-title">{project.title}</h1>
        <p className="case-tagline text-slate">{project.tagline}</p>
        {project.links && project.links.length > 0 && (
          <div className="case-actions">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="intro-contact"
                style={{ padding: "0.85rem 1.25rem", fontSize: 17 }}
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        )}
      </header>

      <div className="mt-14 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <section>
            <p className="case-section-label">01 / overview</p>
            <p className="case-lead text-slate">{project.summary}</p>
          </section>

          <section className="mt-14">
            <p className="case-section-label">02 / at a glance</p>
            <div className="case-highlights">
              {project.highlights.map((item, i) => (
                <div key={item} className="case-highlight">
                  <span className="case-highlight-index">{String(i + 1).padStart(2, "0")}</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-14">
            <p className="case-section-label">03 / why i built it</p>
            <p className="case-lead text-slate">{project.incentive}</p>
          </section>

          <section className="mt-14">
            <p className="case-section-label">04 / what it does</p>
            <div className="case-feature-list">
              {project.features.map((feature, i) => (
                <div key={feature} className="case-feature">
                  <span className="case-feature-num">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-slate">{feature}</p>
                </div>
              ))}
            </div>
          </section>

          {project.note && (
            <section className="mt-14 rounded-lg border border-lightest-navy bg-light-navy p-6">
              <p className="case-section-label">/ note</p>
              <p className="mt-3 text-[18px] leading-[1.7] text-slate">{project.note}</p>
            </section>
          )}
        </div>

        <aside className="case-sidebar lg:sticky lg:top-28">
          <div className="case-meta-item">
            <p className="case-meta-label">Role</p>
            <p className="case-meta-value">{project.role}</p>
          </div>
          <div className="case-meta-item">
            <p className="case-meta-label">Status</p>
            <p className="case-meta-value">{project.status}</p>
          </div>
          <div className="case-meta-item">
            <p className="case-meta-label">Category</p>
            <p className="case-meta-value">{project.category}</p>
          </div>
          <div className="case-meta-item">
            <p className="case-meta-label">Stack</p>
            <ul className="case-stack">
              {project.tech.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
          <div className="case-meta-item">
            <p className="case-meta-label">Interested in working together?</p>
            <a href={`mailto:${site.email}`} className="mt-3 inline-flex font-mono text-[14px] text-green-bright hover:underline">
              Say hi ↗
            </a>
          </div>
        </aside>
      </div>

      <nav className="mt-16 grid gap-4 border-t border-lightest-navy pt-8 sm:grid-cols-2" aria-label="More projects">
        {prev ? (
          <Link href={`/projects/${prev.slug}`} className="case-nav-card">
            <span className="font-mono text-[12px] text-green-bright">← Previous</span>
            <p className="case-nav-title">{prev.title}</p>
            <p className="mt-1 text-[15px] text-slate">{prev.category}</p>
          </Link>
        ) : <div />}
        {next && (
          <Link href={`/projects/${next.slug}`} className="case-nav-card sm:text-right">
            <span className="font-mono text-[12px] text-green-bright">Next →</span>
            <p className="case-nav-title">{next.title}</p>
            <p className="mt-1 text-[15px] text-slate">{next.category}</p>
          </Link>
        )}
      </nav>
    </article>
  );
}
