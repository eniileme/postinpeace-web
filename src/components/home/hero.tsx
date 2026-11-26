import { ButtonLink } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="surface-band relative overflow-hidden">
      <div className="container-site pb-10 pt-14 md:pb-14 md:pt-20">
        <div className="max-w-3xl">
          <p className="eyebrow fade-up">Your account. Your boundaries.</p>

          <p className="fade-up fade-up-delay-1 mt-5 font-display text-[clamp(2.85rem,7.5vw,5.5rem)] font-bold leading-[0.92] tracking-[-0.045em] text-ink">
            Post in Peace
          </p>

          <h1 className="fade-up fade-up-delay-2 mt-5 max-w-2xl font-display text-[clamp(1.8rem,3.8vw,2.85rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink">
            Post publicly. On your own terms.
          </h1>

          <p className="fade-up fade-up-delay-3 lede mt-6 max-w-xl text-pretty">
            Create, share and grow without worrying about who&apos;s watching.
            Post in Peace helps you discover, review and block accounts on
            Instagram, so you can focus on what you actually want to share.
          </p>

          <div className="fade-up fade-up-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="/#early-access" size="lg">
              Get early access
            </ButtonLink>
            <ButtonLink href="/#how-it-works" variant="secondary" size="lg">
              See how it works
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
