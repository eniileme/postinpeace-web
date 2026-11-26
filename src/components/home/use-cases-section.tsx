import { useCaseHighlights } from "@/content/features";

export function UseCasesSection() {
  return (
    <section
      className="section-y border-y border-line bg-ink text-cream"
      aria-labelledby="use-cases-heading"
    >
      <div className="container-site">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-hot-pink-soft">
            Who it&apos;s for
          </p>
          <h2
            id="use-cases-heading"
            className="mt-4 font-display text-[length:var(--text-3xl)] font-bold tracking-tight text-balance text-white"
          >
            Built for people who want to create freely.
          </h2>
        </div>

        <ul className="mt-12 grid gap-8 sm:grid-cols-2">
          {useCaseHighlights.map((item) => (
            <li
              key={item.title}
              className="border-t border-white/15 pt-6"
            >
              <h3 className="font-display text-xl font-bold tracking-tight text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-white/70">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
