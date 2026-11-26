import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { features, howItWorksSteps } from "@/content/features";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Features",
  description:
    "Discover, review and block Instagram accounts with Post in Peace — built for creators who want public reach with personal boundaries.",
  path: "/features",
});

export default function FeaturesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Features", path: "/features" },
        ])}
      />
      <div className="section-y">
        <div className="container-site">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Features" },
            ]}
          />

          <div className="max-w-2xl">
            <p className="eyebrow">Features</p>
            <h1 className="headline mt-4 text-[length:var(--text-3xl)] text-balance">
              Everything you need to set clearer Instagram boundaries.
            </h1>
            <p className="lede mt-5 text-pretty">
              Post in Peace focuses on discovery, review and controlled bulk
              actions — so you can post publicly without inviting your whole
              personal network into the process.
            </p>
          </div>

          <ol className="mt-14 grid gap-8 md:grid-cols-2">
            {features.map((feature, index) => (
              <li
                key={feature.id}
                className="border-t border-line pt-6"
              >
                <p className="text-sm font-semibold text-hot-pink-deep">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink">
                  {feature.title}
                </h2>
                <p className="mt-3 text-ink-soft">{feature.description}</p>
                <p className="mt-4 text-sm font-medium text-ink">
                  {feature.benefit}
                </p>
              </li>
            ))}
          </ol>

          <section className="mt-20 max-w-3xl" aria-labelledby="control-heading">
            <h2
              id="control-heading"
              className="font-display text-3xl font-bold tracking-tight text-ink"
            >
              How the flow works
            </h2>
            <ol className="mt-8 space-y-6">
              {howItWorksSteps.map((step) => (
                <li key={step.step} className="flex gap-4">
                  <span className="font-display text-2xl font-bold text-hot-pink">
                    {step.step}
                  </span>
                  <div>
                    <h3 className="font-semibold text-ink">{step.title}</h3>
                    <p className="mt-1 text-ink-soft">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center">
            <ButtonLink href="/#early-access" size="lg">
              Get early access
            </ButtonLink>
            <Link
              href="/guides"
              className="font-semibold text-hot-pink-deep no-underline hover:text-hot-pink"
            >
              Browse guides →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
