import type { Metadata } from "next";
import { PhoneAboveUrl } from "@/components/PhoneAboveUrl";
import { getMailtoHref, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms for using the SimpliSold website, requesting a cash offer, and optional SMS updates.",
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-trust">
        Legal
      </p>
      <h1 className="mt-3 font-display text-4xl text-navy">Terms of Service</h1>
      <p className="mt-3 text-sm text-slate-muted">Last updated: December 27, 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-7 text-slate">
        <p>
          These Terms govern your use of {siteConfig.domain} and any cash-offer
          request you submit to {siteConfig.name}. By using the site, you agree
          to these Terms.
        </p>

        <section>
          <h2 className="text-lg font-semibold text-navy">No obligation offers</h2>
          <p className="mt-2">
            Requesting a cash offer is free and does not obligate you to sell.
            Any purchase happens only if you accept a written offer and a
            purchase agreement is signed. Closing, when it occurs, is handled
            through a licensed title and escrow company.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">Estimates and calculators</h2>
          <p className="mt-2">
            Comparison tables and the net proceeds calculator are illustrative.
            They are not appraisals, loan quotes, or cash offers. Actual listing
            costs, holding costs, and cash offers vary by property.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">SMS terms</h2>
          <p className="mt-2">
            If you opt in, {siteConfig.name} may send text messages about your
            cash offer and property inquiry. Message frequency varies. Message
            and data rates may apply. Reply STOP to opt out. Reply HELP for
            help. Consent to receive texts is not a condition of purchase. You
            can still submit the website form if you leave the SMS box
            unchecked. Carriers are not liable for delayed or undelivered
            messages.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">Acceptable use</h2>
          <p className="mt-2">
            Do not submit false information, interfere with the site, or attempt
            to access systems you are not authorized to use.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">Disclaimer</h2>
          <p className="mt-2">
            The website is provided as-is. We do not guarantee that a cash offer
            will be made on every property, or that a sale will close on a
            specific date. Title issues, liens, occupancy, and estate paperwork
            can change timing.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">Contact</h2>
          <div className="mt-2">
            <PhoneAboveUrl />
            <p className="mt-2">
              Questions:{" "}
              <a href={getMailtoHref()} className="font-semibold text-trust">
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        </section>
      </div>
    </article>
  );
}
