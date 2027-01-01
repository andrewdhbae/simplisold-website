import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AsSeenOn } from "@/components/AsSeenOn";
import { BottomCta } from "@/components/BottomCta";
import { Compare } from "@/components/Compare";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { OfferFormula } from "@/components/OfferFormula";
import { PartnerCallout } from "@/components/PartnerCallout";
import { SellerCommitments } from "@/components/SellerCommitments";
import { Situations } from "@/components/Situations";
import { StatsStrip } from "@/components/StatsStrip";
import { TimelineComparison } from "@/components/TimelineComparison";
import { Trust } from "@/components/Trust";
import { WhySell } from "@/components/WhySell";
import { getAllMarketSlugs, getMarketBySlug, markets } from "@/lib/markets";

type MarketPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllMarketSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: MarketPageProps): Promise<Metadata> {
  const { slug } = await params;
  const market = getMarketBySlug(slug);
  if (!market) {
    return { title: "Market not found" };
  }

  return {
    title: market.metaTitle,
    description: market.metaDescription,
    alternates: {
      canonical: `/markets/${market.slug}`,
    },
    openGraph: {
      title: market.metaTitle,
      description: market.metaDescription,
      url: `/markets/${market.slug}`,
    },
  };
}

export default async function MarketPage({ params }: MarketPageProps) {
  const { slug } = await params;
  const market = getMarketBySlug(slug);
  if (!market) notFound();

  const related = markets
    .filter((item) => item.slug !== market.slug)
    .slice(0, 6);

  return (
    <>
      <Hero
        eyebrow="DIRECT CASH HOME BUYERS"
        headline={market.headline}
        subhead={market.subhead}
        marketSlug={market.slug}
      />
      <AsSeenOn />
      <StatsStrip />
      <section className="bg-white py-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-trust">
            Local cash buyers
          </p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl text-navy sm:text-4xl">
            Selling a house in {market.name}
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate">
            {market.intro}
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {market.localNotes.map((note) => (
              <li
                key={note}
                className="rounded-3xl border border-line bg-ice/70 p-5 text-sm leading-6 text-slate"
              >
                {note}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <p className="text-sm font-semibold text-navy">
              Areas we review in and around {market.name}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {market.places.map((place) => (
                <span
                  key={place}
                  className="rounded-full border border-line bg-white px-3 py-1.5 text-sm text-slate"
                >
                  {place}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
      <WhySell />
      <HowItWorks />
      <OfferFormula />
      <Compare />
      <TimelineComparison />
      <Situations />
      <Trust />
      <SellerCommitments />
      <Faq />
      <section className="bg-white py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-2xl text-navy">Other markets we buy in</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/markets/${item.slug}`}
                className="rounded-full border border-line px-3 py-1.5 text-sm font-medium text-navy hover:border-trust hover:text-trust"
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/#hero-form"
              className="rounded-full bg-ice px-3 py-1.5 text-sm font-medium text-trust"
            >
              Get My Free Offer
            </Link>
          </div>
        </div>
      </section>
      <PartnerCallout />
      <BottomCta />
    </>
  );
}
