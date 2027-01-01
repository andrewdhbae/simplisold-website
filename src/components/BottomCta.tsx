export function BottomCta() {
  return (
    <section className="bg-[linear-gradient(135deg,#1E3A8A_0%,#1E40AF_48%,#2563EB_100%)] py-10 text-white sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
            Selling made simple.
          </p>
          <h2 className="mt-3 font-display text-[1.7rem] leading-tight sm:text-4xl">
            Get a fair cash offer on your house
          </h2>
          <p className="mt-4 text-blue-50">
            Request your written offer in under 60 seconds. Close in as little
            as 14 days—or pick the date that works best for you.
          </p>
        </div>

        <div className="mt-8">
          <a
            href="#hero-form"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 py-3.5 text-base font-semibold text-navy transition hover:bg-ice"
          >
            Get My Free Offer
          </a>
          <p className="mt-3 text-sm leading-6 text-blue-50">
            Written cash offer in 24 hours · Zero commissions · 100% private
          </p>
        </div>
      </div>
    </section>
  );
}
