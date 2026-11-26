import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-cream-deep">
      <div className="container-site section-y !py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="max-w-md">
            <p className="font-display text-2xl font-bold tracking-tight text-ink">
              Post in Peace
            </p>
            <p className="mt-3 text-ink-soft">
              Post publicly. On your own terms.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-muted">
              Product
            </p>
            <ul className="mt-4 space-y-2">
              {siteConfig.footer.product.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-soft no-underline hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-muted">
              Company
            </p>
            <ul className="mt-4 space-y-2">
              {siteConfig.footer.legal.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-soft no-underline hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 space-y-3 border-t border-line pt-8 text-sm text-muted">
          <p>{siteConfig.footer.disclaimer}</p>
          <p>© 2026 Post in Peace</p>
        </div>
      </div>
    </footer>
  );
}
