import { EarlyAccessForm } from "@/components/early-access/early-access-form";

export function FinalCtaSection() {
  return (
    <section
      id="early-access"
      className="section-y border-t border-line surface-band"
      aria-labelledby="final-cta-heading"
    >
      <div className="container-site max-w-3xl text-center">
        <p className="eyebrow">Early access</p>
        <h2
          id="final-cta-heading"
          className="headline mt-4 text-[length:var(--text-3xl)] text-balance"
        >
          Less worrying. More creating.
        </h2>
        <p className="lede mx-auto mt-5 max-w-xl text-pretty">
          Register your interest and we&apos;ll let you know when Post in Peace
          opens early access.
        </p>
        <EarlyAccessForm source="final-cta" className="mx-auto mt-8 max-w-xl" />
      </div>
    </section>
  );
}
