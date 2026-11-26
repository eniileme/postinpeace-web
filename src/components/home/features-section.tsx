import Link from "next/link";
import { features } from "@/content/features";

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="section-y border-y border-line bg-cream-deep/60"
      aria-labelledby="features-heading"
    >
      <div className="container-site">
        <div className="max-w-2xl">
          <p className="eyebrow">Features</p>
          <h2
            id="features-heading"
            className="headline mt-4 text-[length:var(--text-3xl)] text-balance"
          >
            Practical tools for clearer boundaries.
          </h2>
          <p className="lede mt-5 text-pretty">
            Five capabilities designed to help you review who can find and
            interact with you — without turning privacy into a full-time job.
          </p>
        </div>

        <ol className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => (
            <li key={feature.id} className="border-t border-line pt-6">
              <p className="text-sm font-semibold text-hot-pink-deep">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink">
                {feature.title}
              </h3>
              <p className="mt-3 text-ink-soft">{feature.description}</p>
              <p className="mt-4 text-sm font-medium text-ink">{feature.benefit}</p>
            </li>
          ))}
        </ol>

        <p className="mt-10">
          <Link
            href="/features"
            className="font-semibold text-hot-pink-deep no-underline hover:text-hot-pink"
          >
            Explore features in detail →
          </Link>
        </p>
      </div>
    </section>
  );
}
