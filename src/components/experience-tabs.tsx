"use client";

import { useState } from "react";
import { site } from "@/data/site";

export function ExperienceTabs({
  documentLinks = [],
}: {
  documentLinks?: { label: string; href: string }[];
}) {
  const [active, setActive] = useState(0);
  const items = site.experience;
  const current = items[active];

  return (
    <div className="joblist">
      <div className="joblist-tabs" role="tablist" aria-label="Experience">
        {items.map((item, i) => (
          <button
            key={`${item.company}-${item.role}`}
            role="tab"
            aria-selected={active === i}
            aria-controls={`job-panel-${i}`}
            id={`job-tab-${i}`}
            className={`joblist-tab ${active === i ? "active" : ""}`}
            onClick={() => setActive(i)}
          >
            {item.company}
          </button>
        ))}
      </div>
      <div
        className="joblist-content"
        role="tabpanel"
        id={`job-panel-${active}`}
        aria-labelledby={`job-tab-${active}`}
      >
        <div className="joblist-job-title">
          {current.role}{" "}
          <span className="joblist-job-company">@ {current.company}</span>
        </div>
        <div className="joblist-duration">{current.period}</div>
        <ul className="job-description">
          {(current.highlights ?? [current.description]).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {current.company === "AltSchool Africa" && documentLinks.length > 0 && (
          <div className="job-doc-links">
            {documentLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="job-doc-link"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
