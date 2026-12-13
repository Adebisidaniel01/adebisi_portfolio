import Link from "next/link";
import { site } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="text-sm text-muted">
          © {year} {site.name}
        </p>
        <div className="flex items-center gap-5">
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
