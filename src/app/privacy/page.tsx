import type { Metadata } from "next";
import { PhoneAboveUrl } from "@/components/PhoneAboveUrl";
import { getMailtoHref, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How SimpliSold collects, uses, and protects information from homeowners who request a cash offer.",
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-trust">
        Legal
      </p>
      <h1 className="mt-3 font-display text-4xl text-navy">Privacy Policy</h1>
      <p className="mt-3 text-sm text-slate-muted">Last updated: December 27, 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-7 text-slate">
        <p>
          This Privacy Policy explains how {siteConfig.name} (“we,” “us”) collects
          and uses information when you visit {siteConfig.domain} or request a
          cash offer. Contact us at{" "}
          <a href={getMailtoHref()} className="font-semibold text-trust">
            {siteConfig.email}
          </a>
          .
        </p>

        <section>
          <h2 className="text-lg font-semibold text-navy">Information we collect</h2>
          <p className="mt-2">
            When you submit a cash-offer request, we collect the property
            address, your name, phone number, optional email address, optional
            follow-up answers such as timeline, condition, and reason, the page
            you submitted from, campaign parameters in the URL, and whether you
            opted in to SMS. We may also collect basic technical data such as
            browser type and pages visited.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">How we use information</h2>
          <p className="mt-2">
            We use this information to review the property, prepare a cash
            offer, contact you about that inquiry, operate the website, and
            meet legal obligations. We do not sell your personal information.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">SMS and mobile information</h2>
          <p className="mt-2">
            If you check the optional SMS consent box, we may send text messages
            about your cash offer and property inquiry. Message frequency
            varies. Message and data rates may apply. Reply STOP to opt out and
            HELP for help. Consent is not a condition of purchase. Mobile
            information and SMS opt-in consent will not be shared with third
            parties or affiliates for marketing or promotional purposes.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">Sharing</h2>
          <p className="mt-2">
            We may share information with service providers who help us operate
            the site, deliver leads to our team, or close a transaction, such as
            a licensed title and escrow company. We may also disclose
            information if required by law.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">Privacy rights</h2>
          <p className="mt-2">
            Depending on where you live, you may request access to, correction
            of, or deletion of personal information we hold, subject to legal
            exceptions. Depending on where you live, you may have additional
            privacy rights under applicable law. Email {siteConfig.email} to
            make a request.
            We will not discriminate against you for exercising these rights.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">Retention and security</h2>
          <p className="mt-2">
            We keep inquiry records as long as needed to respond, complete a
            possible sale, and meet legal requirements. We use reasonable
            administrative and technical safeguards, though no website is
            completely secure.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-navy">Contact</h2>
          <div className="mt-2">
            <PhoneAboveUrl />
            <p className="mt-2">Questions about this policy: {siteConfig.email}.</p>
          </div>
        </section>
      </div>
    </article>
  );
}
