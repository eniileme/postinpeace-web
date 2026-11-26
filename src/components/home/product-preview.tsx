/**
 * Replaceable product preview placeholder.
 * Swap this component's internals (or the image assets it references)
 * when real extension screenshots are available.
 * Do not invent detailed extension UI here.
 */
export function ProductPreview() {
  return (
    <div
      className="relative isolate overflow-hidden border-y border-line bg-ink text-cream"
      aria-label="Product preview placeholder"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 70% 20%, rgba(255,0,128,0.35), transparent 55%), radial-gradient(ellipse 50% 40% at 15% 80%, rgba(255,77,166,0.18), transparent 50%), linear-gradient(160deg, #1a1016 0%, #2a1520 45%, #120c10 100%)",
        }}
      />

      <div className="container-site relative grid min-h-[22rem] items-end gap-8 py-14 md:min-h-[28rem] md:grid-cols-[1.1fr_0.9fr] md:py-16">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-hot-pink-soft">
            Product preview · placeholder
          </p>
          <p className="mt-4 font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
            Your review list.
            <br />
            Your decisions.
          </p>
          <p className="mt-4 max-w-md text-base text-white/75">
            Extension screenshots will replace this illustrative preview.
            Until then, this area marks where the product visual belongs.
          </p>
        </div>

        <div
          className="relative mx-auto w-full max-w-sm rounded-lg border border-white/15 bg-white/5 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-[2px]"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="h-2.5 w-24 rounded-sm bg-white/25" />
            <div className="h-2.5 w-10 rounded-sm bg-hot-pink/80" />
          </div>
          <div className="mt-4 space-y-3">
            {[0.92, 0.78, 0.84, 0.7].map((width, index) => (
              <div
                key={index}
                className="flex items-center gap-3 rounded-md border border-white/10 bg-white/5 px-3 py-3"
              >
                <div className="size-8 rounded-full bg-white/20" />
                <div className="flex-1 space-y-2">
                  <div
                    className="h-2 rounded-sm bg-white/30"
                    style={{ width: `${width * 100}%` }}
                  />
                  <div className="h-1.5 w-1/2 rounded-sm bg-white/15" />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-[11px] uppercase tracking-[0.12em] text-white/45">
            Replaceable preview · not a product screenshot
          </p>
        </div>
      </div>
    </div>
  );
}
