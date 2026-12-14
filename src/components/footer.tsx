import Link from "next/link";
import { site } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-5 px-5 py-10 sm:flex-row sm:items-center sm:px-8 lg:px-10">
        <p className="text-sm text-muted">
          © {year} {site.name} · {site.location}
        </p>
        <div className="flex flex-wrap items-center gap-5">
          {site.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted transition-colors hover:text-fg"
            >
              {social.label}
            </a>
          ))}
          <Link href="/#top" className="text-sm text-muted transition-colors hover:text-fg">
            Back to top
          </Link>
        </div>
      </div>
    </footer>
  );
}
