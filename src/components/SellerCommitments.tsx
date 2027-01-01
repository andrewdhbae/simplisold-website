const commitments = [
  {
    title: "Plain-English Written Offers",
    body: "You receive a written cash offer you can read, question, and compare. We explain how condition and repairs affect the number.",
  },
  {
    title: "Proof of Funds Available",
    body: "When you accept a written offer and a purchase moves forward, we can provide proof of funds for the transaction.",
  },
  {
    title: "Licensed Title & Escrow",
    body: "Accepted sales close through a licensed title and escrow company. You receive funds at closing, with a paper trail you can review.",
  },
  {
    title: "100% Private & Zero Pressure",
    body: "No yard signs, no open houses, no strangers walking through your home, and zero obligation to accept.",
  },
];

export function SellerCommitments() {
  return (
    <section id="commitments" className="bg-ice py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-trust">
          Seller commitments
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl text-navy sm:text-4xl">
          What you can expect from SimpliSold
        </h2>
        <p className="mt-4 max-w-2xl text-slate">
          These are process commitments, not ratings or sales totals. We only
          state what we can stand behind on every inquiry.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {commitments.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-line bg-white p-6 shadow-blue"
            >
              <h3 className="text-lg font-semibold text-navy">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
