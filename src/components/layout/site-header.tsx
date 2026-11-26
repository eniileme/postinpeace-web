import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-cream/85 backdrop-blur-md">
      <div className="container-site flex h-[var(--header-height)] items-center justify-between gap-4">
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-tight text-ink no-underline sm:text-xl"
        >
          Post in Peace
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 md:flex"
        >
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-soft no-underline transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <nav
            aria-label="Mobile"
            className="flex items-center gap-4 md:hidden"
          >
            <Link
              href="/features"
              className="text-sm font-medium text-ink-soft no-underline"
            >
              Features
            </Link>
            <Link
              href="/guides"
              className="text-sm font-medium text-ink-soft no-underline"
            >
              Guides
            </Link>
          </nav>
          <ButtonLink href="/#early-access" size="sm">
            Early access
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
