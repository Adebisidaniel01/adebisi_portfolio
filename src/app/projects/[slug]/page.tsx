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
  return { title: project.title, description: project.tagline };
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

      <div className="mt-8 rounded-2xl border border-lightest-navy bg-light-navy p-8 sm:p-12">
        <p className="font-mono text-[13px] text-green-bright">{project.category}</p>
        <h1 className="mt-4 text-[42px] font-bold leading-[1.1] text-lightest-slate sm:text-[56px]">{project.title}</h1>
        <p className="mt-5 max-w-[640px] text-[20px] leading-[1.6] text-slate">{project.tagline}</p>
        {project.links && project.links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-4">
            {project.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="intro-contact" style={{ padding: "0.85rem 1.25rem", fontSize: 18 }}>
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <section>
            <p className="font-mono text-[13px] text-green-bright">/ why i built it</p>
            <p className="mt-5 text-[20px] leading-[1.7] text-slate">{project.incentive}</p>
          </section>
          <section className="mt-12">
            <p className="font-mono text-[13px] text-green-bright">/ what it does</p>
            <ul className="mt-5 space-y-3">
              {project.features.map((feature) => (
                <li key={feature} className="relative pl-7 text-[18px] leading-[1.6] text-slate">
                  <span className="absolute left-0 text-green-bright">▹</span>
                  {feature}
                </li>
              ))}
            </ul>
          </section>
          {project.note && (
            <section className="mt-12 rounded-lg border border-lightest-navy bg-light-navy p-6">
              <p className="font-mono text-[13px] text-green-bright">/ note</p>
              <p className="mt-3 text-[18px] leading-[1.7] text-slate">{project.note}</p>
            </section>
          )}
        </div>
        <aside className="h-fit rounded-2xl border border-lightest-navy bg-light-navy p-7 lg:sticky lg:top-24">
          <div className="space-y-7">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-light-slate">Status</p>
              <p className="mt-2 text-[18px] text-lightest-slate">{project.status}</p>
            </div>
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-light-slate">Category</p>
              <p className="mt-2 text-[18px] text-lightest-slate">{project.category}</p>
            </div>
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-light-slate">Stack</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <li key={tech} className="font-mono text-[13px] text-green-bright">{tech}{tech !== project.tech[project.tech.length - 1] ? " ·" : ""}</li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>

      <nav className="mt-16 grid gap-4 border-t border-lightest-navy pt-8 sm:grid-cols-2">
        {prev ? (
          <Link href={`/projects/${prev.slug}`} className="group rounded-lg border border-lightest-navy bg-light-navy p-6 transition-transform hover:-translate-y-1">
            <span className="font-mono text-[12px] text-green-bright">← Previous</span>
            <p className="mt-2 text-[22px] font-bold text-lightest-slate group-hover:text-green-bright">{prev.title}</p>
          </Link>
        ) : <div />}
        {next && (
          <Link href={`/projects/${next.slug}`} className="group rounded-lg border border-lightest-navy bg-light-navy p-6 text-left transition-transform hover:-translate-y-1 sm:text-right">
            <span className="font-mono text-[12px] text-green-bright">Next →</span>
            <p className="mt-2 text-[22px] font-bold text-lightest-slate group-hover:text-green-bright">{next.title}</p>
          </Link>
        )}
      </nav>
    </article>
  );
}
