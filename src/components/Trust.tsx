import {
  getBbbConfig,
  getGoogleReviewsConfig,
  shouldShowTrustPlaceholders,
} from "@/config/site";
import { isSafeHttpUrl } from "@/lib/urls";

export function Trust() {
  const google = getGoogleReviewsConfig();
  const bbb = getBbbConfig();
  const showPlaceholders = shouldShowTrustPlaceholders();

  const googleReady =
    google.enabled && google.profileUrl && isSafeHttpUrl(google.profileUrl);
  const bbbReady = bbb.enabled && bbb.profileUrl && isSafeHttpUrl(bbb.profileUrl);

  if (!googleReady && !bbbReady && !showPlaceholders) {
    return null;
  }

  return (
    <section className="bg-white py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-trust">
          Trust and reputation
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl text-navy sm:text-4xl">
          Reviews and accreditation
        </h2>
        <p className="mt-4 max-w-2xl text-slate">
          We only display Google reviews or a BBB seal after those profiles are
          connected. Until then, this section stays ready to connect and does
          not invent ratings or accreditation.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {googleReady ? (
            <article className="rounded-3xl border border-line bg-ice p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-trust">
                Google reviews
              </p>
              <h3 className="mt-2 text-xl font-semibold text-navy">
                Google Business Profile
              </h3>
              {google.rating && google.reviewCount ? (
                <p className="mt-3 text-sm text-slate">
                  {google.rating} average from {google.reviewCount} Google
                  reviews.
                </p>
              ) : (
                <p className="mt-3 text-sm text-slate">
                  Read verified seller feedback on our Google Business Profile.
                </p>
              )}
              <a
                href={google.profileUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex rounded-full bg-trust px-4 py-2 text-sm font-semibold text-white hover:bg-trust-bright"
              >
                View Google reviews
              </a>
            </article>
          ) : showPlaceholders ? (
            <article className="rounded-3xl border border-dashed border-trust/40 bg-ice p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-trust">
                Google reviews
              </p>
              <h3 className="mt-2 text-xl font-semibold text-navy">
                Ready to connect
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate">
                Connect the Google Business Profile in environment variables to
                show live reviews. This placeholder is hidden on the live site
                until that connection is configured.
              </p>
            </article>
          ) : null}

          {bbbReady ? (
            <article className="rounded-3xl border border-line bg-ice p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-trust">
                Better Business Bureau
              </p>
              <h3 className="mt-2 text-xl font-semibold text-navy">
                {bbb.accredited ? "BBB Accredited Business" : "BBB business profile"}
              </h3>
              <p className="mt-3 text-sm text-slate">
                {bbb.accredited
                  ? "View the current BBB accreditation record for SimpliSold."
                  : "View the SimpliSold profile on BBB."}
              </p>
              <a
                href={bbb.profileUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex rounded-full bg-trust px-4 py-2 text-sm font-semibold text-white hover:bg-trust-bright"
              >
                View BBB profile
              </a>
            </article>
          ) : showPlaceholders ? (
            <article className="rounded-3xl border border-dashed border-trust/40 bg-ice p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-trust">
                BBB seal
              </p>
              <h3 className="mt-2 text-xl font-semibold text-navy">
                Ready to connect
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate">
                Add the BBB profile URL after accreditation is confirmed. The
                live site will not show a BBB seal or accreditation claim until
                that configuration is in place.
              </p>
            </article>
          ) : null}
        </div>
      </div>
    </section>
  );
}
