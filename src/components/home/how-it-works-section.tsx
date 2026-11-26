import { howItWorksSteps } from "@/content/features";

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="section-y"
      aria-labelledby="how-it-works-heading"
    >
      <div className="container-site">
        <div className="max-w-2xl">
          <p className="eyebrow">How it works</p>
          <h2
            id="how-it-works-heading"
            className="headline mt-4 text-[length:var(--text-3xl)] text-balance"
          >
            Three steps. You stay in control.
          </h2>
          <p className="lede mt-5 text-pretty">
            Post in Peace helps with discovery and bulk actions. Blocking
            decisions always remain yours.
          </p>
        </div>

        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {howItWorksSteps.map((step) => (
            <li key={step.step} className="relative">
              <div className="font-display text-6xl font-bold leading-none text-hot-pink/25">
                {step.step}
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink">
                {step.title}
              </h3>
              <p className="mt-3 text-ink-soft">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
