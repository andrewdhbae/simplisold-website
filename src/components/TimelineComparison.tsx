import Image from "next/image";

const listingSteps = [
  { label: "Find an agent", duration: "10 days" },
  { label: "Repairs and prep", duration: "14+ days" },
  { label: "Stage the house", duration: "5 days" },
  { label: "On the MLS", duration: "45 days" },
  { label: "Buyer closing", duration: "30–45 days" },
];

const cashSteps = [
  { label: "Share the property", duration: "Under 60 seconds" },
  { label: "Written cash offer", duration: "24 hours" },
  { label: "Close on your date", duration: "As little as 14 days" },
];

export function TimelineComparison() {
  return (
    <section id="timeline" className="bg-ice py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-trust">
          Timeline comparison
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl text-navy sm:text-4xl">
          A direct cash sale can close in as little as 14 days
        </h2>
        <p className="mt-4 max-w-2xl text-slate">
          A traditional listing often takes 90–115+ days once you add agent
          search, repairs, staging, time on the MLS, and a financed buyer’s
          closing. These ranges are typical examples, not a promise for every
          house.
        </p>

        <div className="mt-10 overflow-hidden rounded-3xl border border-line bg-white shadow-blue">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative min-h-64 lg:min-h-full">
              <Image
                src="/images/closing-keys.jpg"
                alt="House keys handed over at closing"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>

            <div className="grid gap-0 md:grid-cols-2">
              <article className="border-b border-line p-6 md:border-b-0 md:border-r">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-trust">
                  SimpliSold Direct Cash Sale
                </p>
                <h3 className="mt-2 font-display text-2xl text-navy">
                  As Little as 14 Days
                </h3>
                <ol className="mt-5 space-y-3">
                  {cashSteps.map((step, index) => (
                    <li key={step.label} className="flex gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-trust text-xs font-semibold text-white">
                        {index + 1}
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-navy">
                          {step.label}
                        </span>
                        <span className="text-sm text-slate">{step.duration}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </article>

              <article className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-trust">
                  Traditional Agent Listing
                </p>
                <h3 className="mt-2 font-display text-2xl text-navy">
                  Often 90–115+ Days
                </h3>
                <ol className="mt-5 space-y-3">
                  {listingSteps.map((step, index) => (
                    <li key={step.label} className="flex gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ice text-xs font-semibold text-navy">
                        {index + 1}
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-navy">
                          {step.label}
                        </span>
                        <span className="text-sm text-slate">{step.duration}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
