import Image from "next/image";

const pillars = [
  {
    title: "Local market pricing",
    body: "We price each property on its location, condition, and local market — not a one-size-fits-all number.",
  },
  {
    title: "A real, transparent cash offer in 24 hours",
    body: "Tell us about the property and we send a written cash offer within one business day. No appraisal contingency, no financing delay, and no pressure to accept.",
  },
  {
    title: "Close in as little as 14 days",
    body: "When title is clear, we can work toward closing in as little as 14 days. Need more time to move or wait on probate? You pick the closing date.",
  },
];

export function WhySell() {
  return (
    <section className="bg-white py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-trust">
              Why sellers choose us
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl text-navy sm:text-4xl">
              Why homeowners sell to SimpliSold
            </h2>
            <p className="mt-4 max-w-2xl text-slate">
              SimpliSold has closed 320+ properties since 2007. A cash sale is
              a tradeoff: speed, certainty, and an as-is purchase in exchange
              for a price that is usually below a fully prepared listing. We
              keep that math visible, and you’ll talk to a real local person,
              not a call center.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line shadow-blue">
            <Image
              src="/images/why-sell-home.jpg"
              alt="Single-story stucco ranch home with a tile roof and desert landscaping"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {pillars.map((pillar, index) => (
            <article
              key={pillar.title}
              className="rounded-3xl border border-line bg-ice p-6"
            >
              <span className="font-display text-3xl text-trust">
                0{index + 1}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-navy">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate">{pillar.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
