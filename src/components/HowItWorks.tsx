const steps = [
  {
    title: "Tell us about your property",
    body: "Share the address, your contact details, and the home’s condition. No photoshoot, no cleanup, and no listing appointment.",
  },
  {
    title: "Review your fair, no-obligation cash offer within 24 hours",
    body: "We review the house and send a written offer. Ask questions, compare it with a listing, or walk away. There is no fee to receive the offer.",
  },
  {
    title: "Pick your closing date and get paid",
    body: "If you accept, we open escrow with a licensed title and escrow company. Close in as little as 14 days, or pick a later date that fits your move.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-ice py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-trust">
          How it works
        </p>
        <h2 className="mt-3 font-display text-3xl text-navy sm:text-4xl">
          How a cash sale works
        </h2>
        <p className="mt-4 max-w-2xl text-slate">
          Three clear steps from the first address to cash in hand. No listing,
          no open houses, and no repair punch list.
        </p>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-3xl bg-white p-6 shadow-blue">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-trust text-sm font-bold text-white">
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-navy">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
