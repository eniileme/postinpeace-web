const examples = [
  "Colleagues who don’t need a front-row seat to your creative experiments",
  "Relatives who mean well, but change how freely you post",
  "Acquaintances and former classmates who still surface through suggestions",
  "People connected to your personal world — not your intended audience",
];

export function ProblemSection() {
  return (
    <section className="section-y" aria-labelledby="problem-heading">
      <div className="container-site grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div>
          <p className="eyebrow">The tension</p>
          <h2
            id="problem-heading"
            className="headline mt-4 text-[length:var(--text-3xl)] text-balance"
          >
            You want an audience. Just not that audience.
          </h2>
        </div>

        <div className="space-y-6">
          <p className="lede text-pretty">
            Many people want to create public content, build an audience, or
            express themselves online — but hesitate because their personal
            network is watching.
          </p>
          <p className="text-pretty text-ink-soft">
            Making an Instagram account private defeats the purpose of creating
            public content. Manually blocking hundreds of accounts is tedious.
            Post in Peace makes that process easier, while keeping every
            blocking decision yours.
          </p>

          <ul className="grid gap-3 sm:grid-cols-2">
            {examples.map((example) => (
              <li
                key={example}
                className="border-l-2 border-hot-pink/70 pl-4 text-sm leading-relaxed text-ink-soft"
              >
                {example}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
