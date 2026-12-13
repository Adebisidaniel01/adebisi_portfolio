import Link from "next/link";
import { site } from "@/data/site";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-fg text-[11px] font-bold text-bg">
            {site.initials}
          </span>
          <span className="hidden text-sm font-medium tracking-tight text-fg sm:inline">{site.name}</span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          <div className="hidden items-center gap-1 sm:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-2 text-sm text-muted transition-colors hover:text-fg"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <ThemeToggle />
          <Link
            href="/#contact"
            className="ml-1 rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-90"
          >
            Get in touch
          </Link>
        </nav>
      </div>
    </header>
  );
}
