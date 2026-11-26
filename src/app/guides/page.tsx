import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { getPublished, guides } from "@/content";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Guides",
  description:
    "Practical guides on Instagram privacy, boundaries and posting publicly on your own terms.",
  path: "/guides",
});

export default function GuidesIndexPage() {
  const published = getPublished(guides);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
        ])}
      />
      <div className="section-y">
        <div className="container-site max-w-3xl">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Guides" },
            ]}
          />

          <p className="eyebrow">Guides</p>
          <h1 className="headline mt-4 text-[length:var(--text-3xl)] text-balance">
            Clear guidance for freer posting.
          </h1>
          <p className="lede mt-5 text-pretty">
            Editorial guides on Instagram boundaries, discoverability and
            starting a public account with more creative confidence.
          </p>

          {published.length > 0 ? (
            <ul className="mt-12 space-y-6">
              {published.map((guide) => (
                <li key={guide.slug} className="border-t border-line pt-6">
                  {guide.eyebrow ? (
                    <p className="text-sm font-semibold text-hot-pink-deep">
                      {guide.eyebrow}
                    </p>
                  ) : null}
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight">
                    <Link
                      href={`/guides/${guide.slug}`}
                      className="text-ink no-underline hover:text-hot-pink-deep"
                    >
                      {guide.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-ink-soft">{guide.description}</p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-12 border border-line bg-white/50 px-6 py-8">
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
                Guides are on the way
              </h2>
              <p className="mt-3 text-ink-soft">
                We&apos;re preparing practical articles on blocking, contact
                sync, coworker discoverability and starting a public account
                with stronger boundaries. Published guides will appear here.
              </p>
              <p className="mt-4">
                <Link
                  href="/#early-access"
                  className="font-semibold text-hot-pink-deep no-underline hover:text-hot-pink"
                >
                  Get early access updates →
                </Link>
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
