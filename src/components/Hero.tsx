import { HeroTrust } from "@/components/HeroTrust";
import { LeadForm } from "@/components/LeadForm";

const badges = [
  "No Repairs Needed",
  "Zero Agent Commissions",
  "Close in as Little as 14 Days",
  "Pick Your Closing Date",
];

type HeroProps = {
  headline?: string;
  subhead?: string;
  marketSlug?: string;
  eyebrow?: string;
};

export function Hero({
  headline = "Sell Your House Fast — Get a Fair Cash Offer in 24 Hours",
  subhead = "Selling made simple. SimpliSold buys houses strictly as-is. Skip repairs, showings, and agent commissions. Tell us about the property and we will send a fair written cash offer you can accept or decline.",
  marketSlug,
  eyebrow = "DIRECT CASH HOME BUYERS",
}: HeroProps) {
  return (
    <section className="relative bg-[linear-gradient(135deg,#1E3A8A_0%,#1E40AF_48%,#2563EB_100%)] text-white">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
        <div className="absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-5 px-4 py-5 sm:gap-8 sm:px-6 sm:py-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-start lg:gap-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#93C5FD] sm:text-sm sm:tracking-[0.18em]">
            {eyebrow}
          </p>
          <p className="mt-2 text-sm font-medium text-white sm:text-base">
            Selling made simple.
          </p>
          <h1 className="mt-2 max-w-xl font-display text-[1.85rem] leading-[1.12] tracking-tight sm:mt-3 sm:text-5xl sm:leading-[1.08] lg:text-[3.15rem]">
            {headline}
          </h1>
          <p className="mt-3 max-w-xl text-[0.95rem] leading-6 text-blue-50 sm:mt-4 sm:text-lg sm:leading-7">
            {subhead}
          </p>
          <ul className="mt-4 grid gap-2 sm:mt-6 sm:grid-cols-2 sm:gap-3">
            {badges.map((badge) => (
              <li
                key={badge}
                className="flex min-h-11 items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-sm font-medium text-white"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[11px] text-trust">
                  ✓
                </span>
                {badge}
              </li>
            ))}
          </ul>
          <HeroTrust />
        </div>

        <div id="hero-form" className="scroll-mt-24">
          <LeadForm marketSlug={marketSlug} />
        </div>
      </div>
    </section>
  );
}
