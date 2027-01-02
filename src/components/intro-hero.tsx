"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

export function IntroHero() {
  const [text, setText] = useState("");
  const name = site.firstName || "daniel";

  useEffect(() => {
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setText(name.slice(0, i));
      if (i >= name.length) window.clearInterval(id);
    }, 120);
    return () => window.clearInterval(id);
  }, [name]);

  return (
    <section id="intro">
      <div className="intro-block">
        <div className="intro-eyebrow">
          <span className="status-dot" aria-hidden="true" />
          <span>{site.availability}</span>
          <span className="intro-eyebrow-divider">/</span>
          <span>{site.currently}</span>
        </div>
        <h1 className="intro-title">
          hi, <span className="intro-name">{text}</span> here.
          <span className="intro-cursor">|</span>
        </h1>
        <p className="intro-desc">{site.tagline}</p>
        <div className="intro-cta">
          <a href={`mailto:${site.email}`} className="intro-contact">
            <MailIcon />
            {"Say hi!"}
          </a>
          <a href={site.resumeUrl} target="_blank" rel="noopener noreferrer" className="intro-contact intro-contact-secondary">
            Resume
          </a>
        </div>
        <a href="#about" className="intro-scroll">
          scroll to explore
        </a>
      </div>
    </section>
  );
}
