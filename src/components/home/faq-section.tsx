import { faqs } from "@/content/features";

export function FaqSection() {
  return (
    <section className="section-y" aria-labelledby="faq-heading">
      <div className="container-site grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">FAQ</p>
          <h2
            id="faq-heading"
            className="headline mt-4 text-[length:var(--text-3xl)] text-balance"
          >
            Straight answers.
          </h2>
          <p className="lede mt-5 text-pretty">
            No guaranteed anonymity. No invented automation promises. Just what
            the product does today.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group border border-line bg-white/40 px-5 py-4 open:bg-white/70"
            >
              <summary className="cursor-pointer list-none font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-4">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="mt-0.5 text-hot-pink transition group-open:rotate-45"
                  >
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 text-ink-soft">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
