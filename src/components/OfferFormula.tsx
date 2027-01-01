const parts = [
  {
    label: "ARV",
    title: "After-repair value",
    body: "We start with what the house could reasonably sell for after repairs, based on location, condition, and recent comparable sales.",
  },
  {
    label: "Repairs",
    title: "Estimated repairs",
    body: "We subtract the cost of work a retail buyer would expect, including deferred maintenance, safety items, and unfinished projects.",
  },
  {
    label: "Costs",
    title: "Holding and closing costs",
    body: "We subtract the carrying costs, resale costs, and closing costs required to buy, hold, and resell the property.",
  },
  {
    label: "Offer",
    title: "Your written cash offer",
    body: "The remainder is the written cash offer. You can accept it, compare it with a listing, or decline. There is no fee to receive it.",
  },
];

export function OfferFormula() {
  return (
    <section id="offer-math" className="bg-white py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-trust">
          Transparent pricing
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl text-navy sm:text-4xl">
          How we calculate your offer
        </h2>
        <p className="mt-4 max-w-2xl text-slate">
          A cash offer is a tradeoff: speed and an as-is sale in exchange for a
          price that is usually below a fully prepared listing. We keep the math
          visible so you can compare it with other options.
        </p>

        <div className="mt-8 rounded-3xl border border-line bg-ice px-5 py-6 sm:px-8">
          <p className="text-center font-display text-xl leading-8 text-navy sm:text-2xl">
            ARV − Estimated Repairs − Holding & Closing Costs = Your Written
            Cash Offer
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {parts.map((part, index) => (
            <article
              key={part.title}
              className="rounded-3xl border border-line bg-ice-soft p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-trust">
                {index < 3 ? `Step ${index + 1}` : "Result"} · {part.label}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-navy">{part.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate">{part.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
