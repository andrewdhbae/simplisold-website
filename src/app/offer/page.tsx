import type { Metadata } from "next";
import { Hero } from "@/components/Hero";

export const metadata: Metadata = {
  title: "Get My Free Offer",
  description:
    "Request a fair written cash offer from SimpliSold. Selling made simple.",
  robots: {
    index: false,
    follow: false,
  },
};

const steps = [
  {
    title: "Share the property address",
    body: "Tell us where the house is. No photoshoot, cleanup, or listing appointment.",
  },
  {
    title: "Get a written cash offer",
    body: "We review the property and send a plain-English offer you can accept or decline.",
  },
  {
    title: "Pick your closing date",
    body: "If you move forward, close in as little as 14 days or choose a later date.",
  },
];

export default function OfferPage() {
  return (
    <>
      <Hero
        eyebrow="DIRECT CASH HOME BUYERS"
        headline="Get a fair cash offer on your house"
        subhead="Selling made simple. Share the address and we will send a written cash offer you can accept or decline."
      />
      <section className="bg-ice py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-trust">
            How it works
          </p>
          <h2 className="mt-3 font-display text-3xl text-navy">
            Three clear steps
          </h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-3xl bg-white p-5 shadow-blue">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-trust text-sm font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
