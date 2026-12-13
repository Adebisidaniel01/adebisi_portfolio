import Link from "next/link";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { ProjectCard } from "@/components/project-card";

const featured = projects.filter((project) => project.featured);
const others = projects.filter((project) => !project.featured);

export default function Home() {
  return (
    <>
      <section id="top" className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--accent) 28%, transparent), transparent 70%)",
          }}
        />
        <div className="mx-auto max-w-5xl px-6 pb-16 pt-20 sm:pt-28">
          <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {site.availability}
          </span>

          <h1 className="animate-fade-up mt-6 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            Hi, I&apos;m Daniel — I build web products{" "}
            <span className="text-accent">end to end.</span>
          </h1>

          <p className="animate-fade-up mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            {site.tagline}
          </p>

          <div className="animate-fade-up mt-8 flex flex-wrap gap-3">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              View my work
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-fg/30"
            >
              Get in touch
            </Link>
          </div>

          <dl className="mt-14 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-6 border-t border-border pt-8 sm:grid-cols-4">
            {[
              { value: `${projects.length}`, label: "Projects built" },
              { value: "Full-stack", label: "Front & back" },
              { value: "AI", label: "Agent tooling" },
              { value: site.location.split(",")[0], label: site.location.split(",")[1]?.trim() ?? "" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="text-2xl font-semibold tracking-tight">{stat.value}</dt>
                <dd className="mt-1 text-xs text-muted">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-5xl px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Selected work</h2>
            <p className="mt-2 max-w-xl text-sm text-muted">
              A few things I&apos;ve designed and built — with the reasoning behind each one. Click any
              project for the full case study.
            </p>
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            {featured.length} featured
          </span>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {featured.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-xl font-semibold tracking-tight">More projects</h2>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
              {others.length} more
            </span>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={featured.length + index} />
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="border-t border-border bg-surface-2">
        <div className="mx-auto grid max-w-5xl gap-12 px-6 py-20 md:grid-cols-[1fr_1.15fr]">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">About</span>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Learning by building, shipping what I finish.
            </h2>
            <div className="mt-5 space-y-4 text-muted">
              {site.about.map((paragraph) => (
                <p key={paragraph} className="leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {site.skills.map((group) => (
              <div
                key={group.group}
                className="rounded-2xl border border-border bg-surface p-5"
              >
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                  {group.group}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-border bg-surface-2 px-2.5 py-1 text-xs text-fg"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-border">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            Contact
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Let&apos;s build something.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            I&apos;m open to roles, freelance work, and interesting collaborations. The fastest way to
            reach me is email.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              {site.email}
              <span aria-hidden="true">→</span>
            </a>
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-border px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-fg/30"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
