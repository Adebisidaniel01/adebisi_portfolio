import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { ProjectCard } from "@/components/project-card";

const featured = projects.filter((project) => project.featured);
const others = projects.filter((project) => !project.featured);

const socialMarks: Record<string, string> = {
  GitHub: "GH",
  LinkedIn: "IN",
  X: "X",
};

function SocialLinks() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {site.socials.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-border bg-surface-2 text-xs font-medium text-muted transition-colors hover:border-fg/30 hover:text-fg"
        >
          {socialMarks[social.label] ?? social.label.slice(0, 2).toUpperCase()}
        </a>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section id="top" className="border-b border-border">
        <div className="animate-fade-up mx-auto grid max-w-[1240px] items-end gap-10 px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:pb-28">
          <div>
            <span className="text-lg font-medium text-accent">About Me</span>

            <h1 className="mt-4 max-w-4xl text-[27px] font-medium leading-[1.25] tracking-[-0.04em] sm:text-[40px] lg:text-[55px]">
              Hi, I&apos;m {site.name} - a full-stack web developer building products end to end.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-[1.6] text-muted sm:text-lg">
              {site.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 rounded-[34px] bg-fg px-6 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-90"
              >
                Hire me
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M7 17 17 7M7 7h10v10" />
                </svg>
              </a>
              <Link
                href="/#about"
                className="inline-flex items-center gap-2 rounded-[34px] border border-border px-6 py-3 text-sm font-medium text-fg transition-colors hover:border-fg/30"
              >
                Read more
              </Link>
              <span className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-muted">
                <span className="h-2 w-2 rounded-full bg-status ring-4 ring-status/20" />
                Available now
              </span>
            </div>

            <div className="mt-10">
              <SocialLinks />
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[460px] lg:ml-auto lg:mr-0">
            <div className="pointer-events-none absolute -inset-6 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[32px]">
              <Image
                src="/danny.jpeg"
                alt="Portrait of Daniel Adebisi"
                width={1200}
                height={1600}
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-bg/5 to-transparent" aria-hidden="true" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-bg/30 via-transparent to-transparent" aria-hidden="true" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg to-transparent" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <span className="text-lg font-medium text-accent">Selected Projects</span>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {featured.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      <section id="projects" className="border-t border-border bg-surface">
        <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <span className="text-lg font-medium text-accent">More Projects</span>
            <span className="text-sm text-muted">{others.length} more</span>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={featured.length + index} />
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="border-t border-border">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10 lg:py-28">
          <div>
            <span className="text-lg font-medium text-accent">About Me</span>
            <h2 className="mt-4 max-w-xl text-[27px] font-medium leading-[1.2] tracking-[-0.04em] sm:text-[40px]">
              Learning by building, shipping what I finish.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-[1.6] text-muted">
              {site.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8">
              <SocialLinks />
            </div>
          </div>

          <div className="grid content-start gap-4 sm:grid-cols-2">
            {site.skills.map((group) => (
              <div key={group.group} className="rounded-[20px] border border-border bg-surface p-6">
                <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
                  {group.group}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-border bg-surface-2 px-3 py-1 text-xs text-muted"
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

      <section id="experience" className="border-t border-border bg-surface">
        <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <span className="text-lg font-medium text-accent">Professional Experience</span>
          <div className="mt-8 space-y-4">
            {site.experience.map((item) => (
              <article
                key={`${item.role}-${item.company}`}
                className="flex flex-col gap-3 rounded-[19px] border border-border bg-surface-2 p-6 sm:flex-row sm:items-start sm:justify-between"
              >
                <div>
                  <h3 className="text-lg font-medium tracking-[-0.03em]">{item.role}</h3>
                  <p className="mt-1 text-sm text-muted">{item.company}</p>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
                <span className="shrink-0 text-sm text-muted">{item.period}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-border">
        <div className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
          <span className="text-lg font-medium text-accent">Let&apos;s Collaborate</span>
          <h2 className="mt-4 max-w-3xl text-[27px] font-medium leading-[1.2] tracking-[-0.04em] sm:text-[40px] lg:text-[50px]">
            Got a project, collaboration, or idea? Let&apos;s talk.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-[1.6] text-muted">
            I&apos;m open to roles, freelance work, and interesting collaborations. The fastest way to
            reach me is email.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-[34px] bg-fg px-6 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              {site.email}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </a>
            <SocialLinks />
          </div>
        </div>
      </section>
    </>
  );
}
