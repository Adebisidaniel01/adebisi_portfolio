import Image from "next/image";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { FadeIn } from "@/components/fade-in";
import { ExperienceTabs } from "@/components/experience-tabs";
import { IntroHero } from "@/components/intro-hero";

function FolderIcon() {
  return (
    <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <title>GitHub</title>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-[22px] w-[22px]">
      <title>External Link</title>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
      <polyline points="15 3 21 3 21 9"></polyline>
      <line x1="10" y1="14" x2="21" y2="3"></line>
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <IntroHero />

      <section id="about">
        <FadeIn>
          <div className="section-header">
            <span className="section-title">/ about me</span>
          </div>
          <div className="about-content">
            <div className="about-description">
              {site.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p>{"Here are some technologies I have been working with:"}</p>
              <ul className="tech-stack">
                {site.techStack.map((tech, i) => (
                  <FadeIn key={tech} delay={(i + 1) * 100}>
                    <li>{tech}</li>
                  </FadeIn>
                ))}
              </ul>
              <p>
                {"Outside of work, I'm interested in building useful products, exploring new ideas, and turning rough concepts into real, working software."}
              </p>
            </div>
            <div className="about-image">
              <Image
                src="/danny.jpeg"
                alt={site.name}
                width={600}
                height={800}
                className="rounded-[10px]"
                priority={false}
              />
            </div>
          </div>
        </FadeIn>
      </section>

      <section id="experience">
        <FadeIn>
          <div className="section-header">
            <span className="section-title">/ experience</span>
          </div>
          <ExperienceTabs />
        </FadeIn>
      </section>

      <section id="projects">
        <FadeIn>
          <div className="section-header">
            <span className="section-title">/ software</span>
          </div>
          <ul className="projects-grid">
            {projects.map((project, i) => {
              const github = project.links?.find((l) => l.label.toLowerCase().includes("source"));
              const external = project.links?.find((l) => !l.label.toLowerCase().includes("source"));
              const primary = external?.href || github?.href || `/projects/${project.slug}`;
              const isExternal = Boolean(external || github);
              return (
                <FadeIn key={project.slug} delay={(i + 1) * 80}>
                  <li className="projects-card">
                    <div className="card-header">
                      <div className="folder-icon">
                        <FolderIcon />
                      </div>
                      <div className="card-links">
                        {github && (
                          <a href={github.href} target="_blank" rel="noopener noreferrer" aria-label="GitHub Link">
                            <GitHubIcon />
                          </a>
                        )}
                        {external && (
                          <a href={external.href} target="_blank" rel="noopener noreferrer" aria-label="External Link" className="open-icon">
                            <ExternalIcon />
                          </a>
                        )}
                      </div>
                    </div>
                    <a
                      href={primary}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="card-title-link"
                    >
                      <div className="card-title">{project.title}</div>
                      <div className="card-desc">{project.tagline}</div>
                    </a>
                    <div className="card-tech">{project.tech.join(", ")}</div>
                  </li>
                </FadeIn>
              );
            })}
          </ul>
        </FadeIn>
      </section>
    </>
  );
}
