import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { projects } from "@/data/projects";
import { documents, education, results, site } from "@/data/site";
import { FadeIn } from "@/components/fade-in";
import { ExperienceTabs } from "@/components/experience-tabs";
import { IntroHero } from "@/components/intro-hero";
import { ProjectCard } from "@/components/project-card";

const hasFile = (href: string) =>
  existsSync(path.join(process.cwd(), "public", href.replace(/^\//, "")));

export default function Home() {
  const availableDocs = Object.values(documents).filter((doc) => hasFile(doc.href));
  const availableResults = results.filter((result) => hasFile(result.href));

  return (
    <>
      <IntroHero />

      <section id="about">
        <FadeIn>
          <div className="section-header">
            <span className="section-index">01.</span>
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
                  <li key={tech}>
                    <FadeIn delay={(i + 1) * 80}>{tech}</FadeIn>
                  </li>
                ))}
              </ul>
              <p>
                {"Outside of work, I'm interested in building useful products, exploring new ideas, and turning rough concepts into real, working software."}
              </p>
              <div className="skills-groups">
                {site.skills.map((group) => (
                  <div key={group.group}>
                    <p className="skill-group-title">{group.group}</p>
                    <ul className="skill-pills">
                      {group.items.map((item) => (
                        <li key={item} className="skill-pill">{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <div className="about-image">
              <Image
                src="/daniel-portrait.jpeg"
                alt={site.name}
                width={565}
                height={1080}
                className="rounded-[10px]"
                priority={false}
              />
              <div className="about-caption">
                <span>{site.name}</span>
                {site.role} · {site.location}
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      <section id="experience">
        <FadeIn>
          <div className="section-header">
            <span className="section-index">02.</span>
            <span className="section-title">/ experience</span>
          </div>
          <ExperienceTabs
            documentLinks={availableDocs.map((doc) => ({ label: doc.shortLabel, href: doc.href }))}
          />
          {availableResults.length > 0 && (
            <div className="results-subsection">
              <h3 className="results-heading">/ results</h3>
              <div className="results-grid">
                {availableResults.map((result) => (
                  <a
                    key={result.href}
                    href={result.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="result-card"
                  >
                    <Image
                      src={result.href}
                      alt={result.label}
                      width={720}
                      height={960}
                      className="result-image"
                    />
                    <span className="result-label">{result.label}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </FadeIn>
      </section>

      <section id="projects">
        <FadeIn>
          <div className="section-header">
            <span className="section-index">03.</span>
            <span className="section-title">/ software</span>
          </div>
          <div className="projects-grid">
            {projects.map((project, i) => (
              <FadeIn key={project.slug} delay={(i + 1) * 70}>
                <ProjectCard project={project} index={i} />
              </FadeIn>
            ))}
          </div>
        </FadeIn>
      </section>

      {availableDocs.length > 0 && (
        <section id="credentials">
          <FadeIn>
            <div className="section-header">
              <span className="section-index">04.</span>
              <span className="section-title">/ education &amp; credentials</span>
            </div>
            <div className="credential-grid">
              {education.map((item) => {
                const isAltschool = item.school === "AltSchool Africa";
                const docs = isAltschool ? availableDocs : [];
                return (
                  <div key={item.school} className="credential-card">
                    <p className="credential-period">{item.period}</p>
                    <h3 className="credential-school">{item.school}</h3>
                    <p className="credential-qualification">{item.qualification}</p>
                    {docs.length > 0 && (
                      <div className="credential-links">
                        {docs.map((doc) => (
                          <a
                            key={doc.href}
                            href={doc.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="doc-link"
                          >
                            {doc.label} ↗
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </FadeIn>
        </section>
      )}

      <section id="contact">
        <FadeIn>
          <div className="contact-panel">
            <p className="contact-eyebrow">05. / get in touch</p>
            <h2 className="contact-title">Let&apos;s build something useful together.</h2>
            <p className="contact-desc">
              {"I'm available for freelance projects and collaborations. Whether you have a clear brief or just a rough idea, I'd love to hear about it."}
            </p>
            <div className="contact-actions">
              <a href={`mailto:${site.email}`} className="intro-contact">
                {site.email}
              </a>
              <a href={site.phoneHref} className="intro-contact intro-contact-secondary">
                {site.phone}
              </a>
              <a href={site.resumeUrl} target="_blank" rel="noopener noreferrer" className="intro-contact intro-contact-secondary">
                Resume
              </a>
            </div>
            <div className="contact-socials">
              {site.socials.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer">
                  {social.label} ↗
                </a>
              ))}
            </div>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
