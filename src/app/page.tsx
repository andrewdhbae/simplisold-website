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
import { siteConfig } from "@/config/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  email: siteConfig.email,
  telephone: siteConfig.phoneDisplay,
  description: siteConfig.description,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <AsSeenOn />
      <StatsStrip />
      <WhySell />
      <HowItWorks />
      <OfferFormula />
      <Compare />
      <TimelineComparison />
      <Situations />
      <Trust />
      <SellerCommitments />
      <Faq />
      <PartnerCallout />
      <BottomCta />
    </>
  );
}
