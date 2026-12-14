import Link from "next/link";
import { site } from "@/data/site";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { label: "Work", href: "/#work" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between gap-4 rounded-b-[25px] px-5 sm:px-8 lg:px-10">
        <Link href="/" className="flex items-center" aria-label={`${site.name} home`}>
          <span className="font-script text-[30px] leading-none text-fg">{site.initials}</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-fg"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-border bg-surface px-3 py-2 text-xs text-muted xl:inline-flex">
            <span className="h-2 w-2 rounded-full bg-status ring-4 ring-status/20" />
            {site.availability}
          </span>
          <ThemeToggle />
          <Link
            href="/#contact"
            className="rounded-[34px] bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
          >
            Let&apos;s talk
          </Link>
        </div>
      </div>
    </header>
  );
}
